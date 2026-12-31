"use server";

import { z } from "zod";
import { createOrder, getProducts, getCoupons, getStoreSettings } from "@/lib/data/store-data";
import { createAdminClient } from "@/lib/supabase/admin";
import { createClient as createServerSupabase } from "@/lib/supabase/server";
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
    const adminClient = createAdminClient();

    // Check if customer is signed in so order links to their account
    let authUserId: string | null = null;
    try {
      const serverSupabase = await createServerSupabase();
      const {
        data: { user },
      } = await serverSupabase.auth.getUser();
      if (user?.id) authUserId = user.id;
    } catch {
      // Guest checkout
    }

    // 1. Fetch live product data from database to prevent client tampering
    let allProducts: any[] = [];
    if (adminClient) {
      const { data, error } = await adminClient
        .from("products")
        .select(`*, variants:product_variants(*)`)
        .eq("is_published", true);
      if (error) {
        return {
          success: false,
          error: "Could not verify product prices: " + error.message,
        };
      }
      allProducts = data || [];
    } else {
      allProducts = await getProducts();
    }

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

      let unitPrice = Number(product.sale_price ?? product.base_price);
      let variantTitle: string | null = null;
      let sku = product.sku;

      if (cartItem.variantId && product.variants) {
        const variant = product.variants.find(
          (v: any) => v.id === cartItem.variantId
        );
        if (variant) {
          unitPrice += Number(variant.price_adjustment || 0);
          variantTitle = variant.title;
          if (variant.sku) sku = variant.sku;
        }
      }

      const itemTotal = unitPrice * cartItem.quantity;
      calculatedSubtotal += itemTotal;

      orderItems.push({
        id: "item-" + Math.random().toString(36).substring(2, 9),
        order_id: "",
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
    let appliedCouponTimesUsed = 0;

    if (validated.couponCode && validated.couponCode.trim()) {
      let coupons: any[] = [];
      if (adminClient) {
        const { data } = await adminClient.from("coupons").select("*");
        coupons = data || [];
      } else {
        coupons = await getCoupons();
      }

      const c = coupons.find(
        (cp) =>
          cp.code.toUpperCase() === validated.couponCode!.trim().toUpperCase()
      );

      if (
        c &&
        c.is_active &&
        (!c.expiry_date || new Date(c.expiry_date) > new Date()) &&
        (!c.usage_limit || c.times_used < c.usage_limit)
      ) {
        if (calculatedSubtotal >= Number(c.min_order_amount)) {
          appliedCouponId = c.id;
          appliedCouponTimesUsed = Number(c.times_used || 0);
          if (c.discount_type === "percentage") {
            calculatedDiscount =
              (calculatedSubtotal * Number(c.discount_value)) / 100;
            if (
              c.max_discount_amount &&
              calculatedDiscount > Number(c.max_discount_amount)
            ) {
              calculatedDiscount = Number(c.max_discount_amount);
            }
          } else {
            calculatedDiscount = Number(c.discount_value);
          }
        }
      }
    }

    // 3. Shipping Fee calculation from live store settings (default Rs. 3,000 threshold)
    let freeThreshold = 3000;
    let standardFee = 250;
    if (adminClient) {
      const { data: settingsRow } = await adminClient
        .from("store_settings")
        .select("shipping_fee, free_shipping_threshold")
        .limit(1)
        .maybeSingle();
      if (settingsRow) {
        freeThreshold = Number(settingsRow.free_shipping_threshold ?? 3000);
        standardFee = Number(settingsRow.shipping_fee ?? 250);
      }
    } else {
      const settings = await getStoreSettings();
      freeThreshold = Number(settings.free_shipping_threshold ?? 3000);
      standardFee = Number(settings.shipping_fee ?? 250);
    }

    const calculatedShippingFee =
      calculatedSubtotal >= freeThreshold ? 0 : standardFee;

    const calculatedTotal = Math.max(
      0,
      calculatedSubtotal - calculatedDiscount + calculatedShippingFee
    );

    const orderNumber = `AK-${new Date().getFullYear()}-${Math.floor(
      1000 + Math.random() * 9000
    )}`;

    // 4. Persist order directly to Supabase via Admin client (bypasses guest SELECT-after-INSERT RLS)
    if (adminClient) {
      const { data: dbOrder, error: orderErr } = await adminClient
        .from("orders")
        .insert({
          order_number: orderNumber,
          user_id: authUserId,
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
          order_status: "Pending",
          payment_status: "Unpaid",
          payment_method: validated.paymentMethod,
        })
        .select()
        .single();

      if (orderErr || !dbOrder) {
        return {
          success: false,
          error:
            "Failed to save order to database: " +
            (orderErr?.message || "Unknown error"),
        };
      }

      // Insert order items
      const itemsPayload = orderItems.map((it) => ({
        order_id: dbOrder.id,
        product_id: it.product_id,
        variant_id: it.variant_id,
        product_title: it.product_title,
        variant_title: it.variant_title,
        product_sku: it.product_sku,
        unit_price: it.unit_price,
        quantity: it.quantity,
        total_price: it.total_price,
      }));

      const { error: itemsErr } = await adminClient
        .from("order_items")
        .insert(itemsPayload);

      if (itemsErr) {
        console.error("order_items insert error:", itemsErr.message);
      }

      // Deduct inventory in Supabase products & variants
      for (const item of orderItems) {
        const prod = allProducts.find((p) => p.id === item.product_id);
        if (prod) {
          const prevQty = Number(prod.stock_quantity || 0);
          const newQty = Math.max(0, prevQty - item.quantity);
          await adminClient
            .from("products")
            .update({ stock_quantity: newQty })
            .eq("id", prod.id);

          // Record audit trail in inventory_movements
          await adminClient.from("inventory_movements").insert({
            product_id: prod.id,
            variant_id: item.variant_id,
            movement_type: "order_deduction",
            quantity_change: -item.quantity,
            previous_quantity: prevQty,
            new_quantity: newQty,
            order_id: dbOrder.id,
            notes: `Order #${orderNumber}`,
          });

          if (item.variant_id && prod.variants) {
            const variant = prod.variants.find(
              (v: any) => v.id === item.variant_id
            );
            if (variant) {
              await adminClient
                .from("product_variants")
                .update({
                  stock_quantity: Math.max(
                    0,
                    Number(variant.stock_quantity || 0) - item.quantity
                  ),
                })
                .eq("id", variant.id);
            }
          }
        }
      }

      // Increment coupon usage count if applied
      if (appliedCouponId) {
        await adminClient
          .from("coupons")
          .update({ times_used: appliedCouponTimesUsed + 1 })
          .eq("id", appliedCouponId);
      }

      return {
        success: true,
        orderNumber: dbOrder.order_number,
        orderId: dbOrder.id,
        totalAmount: Number(dbOrder.total_amount),
      };
    }

    // Fallback when Supabase is not configured (local mock mode)
    const orderPayload: Partial<Order> = {
      order_number: orderNumber,
      user_id: authUserId,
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
