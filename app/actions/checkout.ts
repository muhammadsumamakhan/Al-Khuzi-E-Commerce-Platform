"use server";

import { z } from "zod";
import { createOrder, getProducts, getCoupons } from "@/lib/data/store-data";
import { Order, OrderItem } from "@/types/database";

const checkoutSchema = z.object({
  fullName: z.string().min(2, "Full name must be at least 2 characters"),
  phoneNumber: z.string().min(10, "Please provide a valid phone number"),
  email: z.string().email("Invalid email").optional().or(z.literal("")),
  addressLine1: z.string().min(5, "Complete street address is required"),
  city: z.string().min(2, "City is required"),
  postalCode: z.string().optional(),
  notes: z.string().optional(),
  paymentMethod: z.enum(["cod", "bank_transfer"]),
  couponCode: z.string().optional(),
  items: z
    .array(
      z.object({
        productId: z.string(),
        variantId: z.string().nullable().optional(),
        quantity: z.number().int().positive(),
      })
    )
    .min(1, "Your cart is empty"),
});

export type CheckoutInput = z.infer<typeof checkoutSchema>;

export async function processCheckout(input: CheckoutInput) {
  try {
    const validated = checkoutSchema.parse(input);

    // 1. Fetch live product data from database/store to prevent client tampering
    const allProducts = await getProducts();
    const orderItems: OrderItem[] = [];
    let calculatedSubtotal = 0;

    for (const cartItem of validated.items) {
      const product = allProducts.find((p) => p.id === cartItem.productId);
      if (!product) {
        return {
          success: false,
          error: `Product with ID ${cartItem.productId} was not found.`,
        };
      }

      // Check stock
      if (product.stock_quantity < cartItem.quantity) {
        return {
          success: false,
          error: `Insufficient stock for "${product.title}". Only ${product.stock_quantity} available.`,
        };
      }

      let unitPrice = product.sale_price ?? product.base_price;
      let variantTitle: string | null = null;
      let sku = product.sku;

      if (cartItem.variantId && product.variants) {
        const variant = product.variants.find((v) => v.id === cartItem.variantId);
        if (variant) {
          unitPrice += variant.price_adjustment;
          variantTitle = variant.title;
          if (variant.sku) sku = variant.sku;
        }
      }

      const itemTotal = unitPrice * cartItem.quantity;
      calculatedSubtotal += itemTotal;

      orderItems.push({
        id: "item-" + Math.random().toString(36).substring(2, 9),
        order_id: "", // filled after order creation
        product_id: product.id,
        variant_id: cartItem.variantId || null,
        product_title: product.title,
        variant_title: variantTitle,
        product_sku: sku,
        unit_price: unitPrice,
        quantity: cartItem.quantity,
        total_price: itemTotal,
      });
    }

    // 2. Validate Coupon server-side
    let calculatedDiscount = 0;
    let appliedCouponId: string | null = null;

    if (validated.couponCode && validated.couponCode.trim()) {
      const coupons = await getCoupons();
      const c = coupons.find(
        (cp) => cp.code.toUpperCase() === validated.couponCode!.trim().toUpperCase()
      );

      if (c && c.is_active && (!c.expiry_date || new Date(c.expiry_date) > new Date())) {
        if (calculatedSubtotal >= c.min_order_amount) {
          appliedCouponId = c.id;
          if (c.discount_type === "percentage") {
            calculatedDiscount = (calculatedSubtotal * c.discount_value) / 100;
            if (c.max_discount_amount && calculatedDiscount > c.max_discount_amount) {
              calculatedDiscount = c.max_discount_amount;
            }
          } else {
            calculatedDiscount = c.discount_value;
          }
        }
      }
    }

    // 3. Shipping Fee calculation
    const FREE_SHIPPING_THRESHOLD = 3500;
    const STANDARD_SHIPPING_FEE = 250;
    const calculatedShippingFee =
      calculatedSubtotal >= FREE_SHIPPING_THRESHOLD ? 0 : STANDARD_SHIPPING_FEE;

    const calculatedTotal = Math.max(
      0,
      calculatedSubtotal - calculatedDiscount + calculatedShippingFee
    );

    // 4. Create Order securely
    const orderPayload: Partial<Order> = {
      customer_name: validated.fullName,
      customer_phone: validated.phoneNumber,
      customer_email: validated.email || null,
      shipping_address: validated.addressLine1,
      city: validated.city,
      postal_code: validated.postalCode || null,
      order_notes: validated.notes || null,
      subtotal: calculatedSubtotal,
      discount_amount: calculatedDiscount,
      shipping_fee: calculatedShippingFee,
      total_amount: calculatedTotal,
      coupon_id: appliedCouponId,
      payment_method: validated.paymentMethod,
      order_status: "Pending",
      payment_status: "Unpaid",
      items: orderItems,
    };

    const created = await createOrder(orderPayload);

    return {
      success: true,
      orderNumber: created.order_number,
      orderId: created.id,
      totalAmount: created.total_amount,
    };
  } catch (error: any) {
    if (error instanceof z.ZodError) {
      return {
        success: false,
        error: error.errors[0]?.message || "Validation failed.",
      };
    }
    return {
      success: false,
      error: error?.message || "An unexpected error occurred while placing order.",
    };
  }
}

