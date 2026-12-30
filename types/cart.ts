import { Product, ProductVariant } from "./database";

export interface CartItem {
  id: string; // unique key combining product_id + variant_id
  productId: string;
  variantId?: string | null;
  product: Product;
  variant?: ProductVariant | null;
  quantity: number;
  unitPrice: number;
}

export interface CartState {
  items: CartItem[];
  appliedCoupon: {
    code: string;
    discountType: "percentage" | "fixed";
    discountValue: number;
    minOrderAmount: number;
  } | null;
  shippingFee: number;
  freeShippingThreshold: number;
  isOpen: boolean;
}

export interface CheckoutFormData {
  fullName: string;
  phoneNumber: string;
  email?: string;
  addressLine1: string;
  addressLine2?: string;
  city: string;
  postalCode?: string;
  notes?: string;
  paymentMethod: "cod" | "bank_transfer";
  couponCode?: string;
}

