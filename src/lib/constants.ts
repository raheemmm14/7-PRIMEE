import type {
  CategoryInfo,
  OrderStatus,
  PaymentMethod,
  PhoneBrand,
  PhoneModelOption,
} from '@/types';

export const STORE_CONFIG = {
  name: '7 PRIMEE',
  tagline: 'Precision Gear for Every Smartphone',
  currency: 'INR',
  currencySymbol: '₹',
  freeShippingThreshold: 999,
  flatShippingFee: 79,
  codFee: 0,
  cartStorageKey: '7primee-cart-storage',
  deviceStorageKey: '7primee-device-storage',
} as const;

export const PHONE_BRANDS: readonly PhoneBrand[] = [
  'Apple',
  'Samsung',
  'OnePlus',
  'Google',
  'Universal',
];

export const PHONE_MODELS: readonly PhoneModelOption[] = [
  { id: 'iphone-16-pro', name: 'iPhone 16 Pro', brand: 'Apple', slug: 'iphone-16-pro' },
  { id: 'iphone-16', name: 'iPhone 16', brand: 'Apple', slug: 'iphone-16' },
  { id: 'iphone-15-pro', name: 'iPhone 15 Pro', brand: 'Apple', slug: 'iphone-15-pro' },
  { id: 'iphone-15', name: 'iPhone 15', brand: 'Apple', slug: 'iphone-15' },
  {
    id: 'galaxy-s24-ultra',
    name: 'Galaxy S24 Ultra',
    brand: 'Samsung',
    slug: 'galaxy-s24-ultra',
  },
  { id: 'galaxy-s24', name: 'Galaxy S24', brand: 'Samsung', slug: 'galaxy-s24' },
  { id: 'oneplus-12', name: 'OnePlus 12', brand: 'OnePlus', slug: 'oneplus-12' },
  { id: 'oneplus-12r', name: 'OnePlus 12R', brand: 'OnePlus', slug: 'oneplus-12r' },
  { id: 'pixel-9-pro', name: 'Pixel 9 Pro', brand: 'Google', slug: 'pixel-9-pro' },
  { id: 'universal', name: 'Universal', brand: 'Universal', slug: 'universal' },
];

export const QUICK_PICK_PHONE_MODELS: readonly string[] = [
  'iPhone 16 Pro',
  'iPhone 15 Pro',
  'Galaxy S24 Ultra',
  'OnePlus 12',
  'Pixel 9 Pro',
  'Universal',
];

export const CATEGORIES: readonly CategoryInfo[] = [
  {
    slug: 'cases',
    label: 'Cases & Covers',
    shortLabel: 'Cases',
    description: 'MagSafe, aramid fiber, liquid silicone, and drop-tested armor.',
    icon: 'Smartphone',
  },
  {
    slug: 'chargers-cables',
    label: 'Chargers & Cables',
    shortLabel: 'Chargers',
    description: 'GaN fast wall adapters, Qi2 wireless pads, and braided USB-C cables.',
    icon: 'Zap',
  },
  {
    slug: 'audio',
    label: 'Audio & Earbuds',
    shortLabel: 'Audio',
    description: 'ANC wireless earbuds, USB-C DAC dongles, and studio neckbands.',
    icon: 'Headphones',
  },
  {
    slug: 'screen-protectors',
    label: 'Screen Protectors',
    shortLabel: 'Glass',
    description: '9H sapphire tempered glass, privacy filters, and camera lens rings.',
    icon: 'ShieldCheck',
  },
  {
    slug: 'mounts',
    label: 'Mounts & Stands',
    shortLabel: 'Mounts',
    description: 'MagSafe car vent mounts and foldable aluminum desk stands.',
    icon: 'Car',
  },
];

export const PRICE_RANGES = [
  { id: 'under-500', label: 'Under ₹500', min: 0, max: 499 },
  { id: '500-1499', label: '₹500 – ₹1,499', min: 500, max: 1499 },
  { id: '1500-2999', label: '₹1,500 – ₹2,999', min: 1500, max: 2999 },
  { id: '3000-plus', label: '₹3,000+', min: 3000, max: Number.MAX_SAFE_INTEGER },
] as const;

export const PAYMENT_METHODS: readonly {
  id: PaymentMethod;
  label: string;
  description: string;
  badge?: string;
}[] = [
  {
    id: 'upi',
    label: 'UPI (GPay, PhonePe, Paytm)',
    description: 'Instant simulated UPI verification with zero convenience fee.',
    badge: 'Instant',
  },
  {
    id: 'card',
    label: 'Credit / Debit Card',
    description: 'Visa, Mastercard, and RuPay simulated checkout flow.',
    badge: 'Secure',
  },
  {
    id: 'cod',
    label: 'Cash on Delivery (COD)',
    description: 'Pay by cash or UPI QR at your doorstep when delivered.',
    badge: 'No Extra Fee',
  },
];

export const ORDER_STATUSES: readonly OrderStatus[] = [
  'Pending',
  'Shipped',
  'Delivered',
  'Cancelled',
];
