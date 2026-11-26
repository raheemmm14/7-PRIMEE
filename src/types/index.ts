export type CategorySlug =
  | 'cases'
  | 'screen-protectors'
  | 'chargers-cables'
  | 'audio'
  | 'mounts';

export type PhoneBrand =
  | 'Apple'
  | 'Samsung'
  | 'OnePlus'
  | 'Google'
  | 'Universal';

export interface PhoneModelOption {
  id: string;
  name: string;
  brand: PhoneBrand;
  slug: string;
}

export interface CategoryInfo {
  slug: CategorySlug;
  label: string;
  shortLabel: string;
  description: string;
  icon: string;
}

export interface ProductVariant {
  id: string;
  product_id: string;
  sku: string;
  phone_model: string;
  color?: string;
  color_hex?: string;
  wattage?: string;
  price: number;
  compare_at_price?: number;
  stock: number;
  image_url?: string;
}

export interface Product {
  id: string;
  name: string;
  slug: string;
  description: string;
  category: CategorySlug;
  brand: string;
  price: number;
  compare_at_price?: number;
  discount_percent?: number;
  images: string[];
  specs: string[];
  compatible_models: string[];
  variants: ProductVariant[];
  is_bestseller?: boolean;
  is_featured?: boolean;
  rating?: number;
  review_count?: number;
  created_at?: string;
}

export interface CartItem {
  id: string; // Composite key: `${productId}:${variantId}`
  productId: string;
  variantId: string;
  slug: string;
  name: string;
  image: string;
  category: CategorySlug;
  phoneModel: string;
  color?: string;
  wattage?: string;
  price: number;
  compareAtPrice?: number;
  quantity: number;
  maxStock: number;
}

export type PaymentMethod = 'upi' | 'card' | 'cod';

export type PaymentStatus = 'pending' | 'paid' | 'failed' | 'cod_pending';

export type PaymentGateway = 'simulated' | 'razorpay' | 'stripe';

export type OrderStatus = 'Pending' | 'Shipped' | 'Delivered' | 'Cancelled';

export interface ShippingAddress {
  fullName: string;
  email: string;
  phone: string;
  addressLine1: string;
  addressLine2?: string;
  city: string;
  state: string;
  postalCode: string;
}

export interface OrderItem {
  productId: string;
  variantId: string;
  sku?: string;
  name: string;
  image?: string;
  phoneModel: string;
  color?: string;
  wattage?: string;
  quantity: number;
  unitPrice: number;
  lineTotal: number;
}

export interface Order {
  id: string;
  orderNumber: string;
  customer: ShippingAddress;
  items: OrderItem[];
  subtotal: number;
  shippingFee: number;
  discount: number;
  total: number;
  paymentMethod: PaymentMethod;
  paymentStatus: PaymentStatus;
  paymentGateway: PaymentGateway;
  gatewayReferenceId?: string;
  status: OrderStatus;
  createdAt: string;
  updatedAt?: string;
}
