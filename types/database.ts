export type UserRole = "super_admin" | "admin" | "staff" | "customer";

export interface Profile {
  id: string;
  email: string;
  full_name?: string | null;
  phone?: string | null;
  avatar_url?: string | null;
  role: UserRole;
  created_at: string;
  updated_at: string;
}

export interface AdminRole {
  id: string;
  user_id: string;
  role: UserRole;
  granted_by?: string | null;
  permissions?: string[];
  created_at: string;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  description?: string | null;
  image_url?: string | null;
  display_order: number;
  is_active: boolean;
  created_at?: string;
  updated_at?: string;
  product_count?: number;
}

export interface ProductImage {
  id: string;
  product_id: string;
  image_url: string;
  alt_text?: string | null;
  sort_order: number;
  is_primary: boolean;
  created_at?: string;
}

export interface ProductVariant {
  id: string;
  product_id: string;
  title: string;
  variant_type: "size" | "volume" | "bead_count" | "tassel" | string;
  variant_value: string;
  sku?: string | null;
  price_adjustment: number;
  stock_quantity: number;
  is_active: boolean;
  created_at?: string;
  updated_at?: string;
}

export interface Product {
  id: string;
  title: string;
  slug: string;
  subtitle?: string | null;
  description?: string | null;
  specifications?: Record<string, string>;
  delivery_info?: string | null;
  category_id?: string | null;
  category?: Category | null;
  base_price: number;
  sale_price?: number | null;
  sku?: string | null;
  stock_quantity: number;
  low_stock_threshold: number;
  is_featured: boolean;
  is_bestseller: boolean;
  is_published: boolean;
  views_count: number;
  images?: ProductImage[];
  variants?: ProductVariant[];
  reviews?: Review[];
  avg_rating?: number;
  reviews_count?: number;
  created_at: string;
  updated_at: string;
}

export interface Review {
  id: string;
  product_id: string;
  user_id?: string | null;
  author_name: string;
  rating: number; // 1 to 5
  title?: string | null;
  comment: string;
  is_verified_purchase: boolean;
  is_approved: boolean;
  created_at: string;
}

export type OrderStatus =
  | "Pending"
  | "Confirmed"
  | "Processing"
  | "Shipped"
  | "Delivered"
  | "Cancelled"
  | "Returned";

export type PaymentStatus = "Unpaid" | "Paid" | "Refunded";
export type PaymentMethod = "cod" | "bank_transfer";

export interface OrderItem {
  id: string;
  order_id: string;
  product_id?: string | null;
  variant_id?: string | null;
  product_title: string;
  variant_title?: string | null;
  product_sku?: string | null;
  unit_price: number;
  quantity: number;
  total_price: number;
  created_at?: string;
}

export interface Order {
  id: string;
  order_number: string;
  user_id?: string | null;
  customer_name: string;
  customer_phone: string;
  customer_email?: string | null;
  shipping_address: string;
  city: string;
  postal_code?: string | null;
  order_notes?: string | null;
  subtotal: number;
  discount_amount: number;
  shipping_fee: number;
  total_amount: number;
  coupon_id?: string | null;
  order_status: OrderStatus;
  payment_status: PaymentStatus;
  payment_method: PaymentMethod;
  tracking_number?: string | null;
  courier_name?: string | null;
  admin_notes?: string | null;
  created_at: string;
  updated_at: string;
  items?: OrderItem[];
}

export interface Coupon {
  id: string;
  code: string;
  discount_type: "percentage" | "fixed";
  discount_value: number;
  min_order_amount: number;
  max_discount_amount?: number | null;
  usage_limit?: number | null;
  times_used: number;
  start_date: string;
  expiry_date?: string | null;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface Address {
  id: string;
  user_id: string;
  title: string;
  full_name: string;
  phone: string;
  address_line1: string;
  address_line2?: string | null;
  city: string;
  province?: string | null;
  postal_code?: string | null;
  country: string;
  is_default: boolean;
  created_at: string;
  updated_at: string;
}

export interface StoreSettings {
  id?: string;
  store_name: string;
  tagline: string;
  logo_url?: string | null;
  contact_email: string;
  contact_phone: string;
  whatsapp_number: string;
  store_address: string;
  shipping_fee: number;
  free_shipping_threshold: number;
  announcement_text: string;
  announcement_enabled: boolean;
  instagram_url?: string | null;
  facebook_url?: string | null;
  bank_name: string;
  bank_account_title: string;
  bank_account_number: string;
  bank_iban: string;
  return_policy: string;
  privacy_policy: string;
  terms_conditions: string;
  created_at?: string;
  updated_at?: string;
}

export interface InventoryMovement {
  id: string;
  product_id: string;
  variant_id?: string | null;
  movement_type:
    | "initial_stock"
    | "restock"
    | "order_deduction"
    | "order_cancellation_return"
    | "manual_adjustment"
    | "damage_loss";
  quantity_change: number;
  previous_quantity: number;
  new_quantity: number;
  order_id?: string | null;
  notes?: string | null;
  created_by?: string | null;
  created_at: string;
  product?: Product;
}

