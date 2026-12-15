/**
 * Core domain types for JR Mobile e-commerce storefront.
 */

export type ModelSeries =
  | 'iPhone 17'
  | 'iPhone 16'
  | 'iPhone 15'
  | 'iPhone 14'
  | 'iPhone 13'
  | 'Older models';

export type StorageOption = '64GB' | '128GB' | '256GB' | '512GB' | '1TB';

export interface ProductColor {
  name: string;
  hex: string;
}

export interface ProductSpecs {
  name: string;
  brand: string;
  camera: string;
  storage: string;
  color: string;
  battery: string;
  processor: string;
  display: string;
  ram: string;
  availability: 'In Stock' | 'Out of Stock';
}

export interface Review {
  id: string;
  productId: string;
  authorName: string;
  rating: number;
  title: string;
  comment: string;
  createdAt: string;
  verifiedPurchase: boolean;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  series: ModelSeries;
  brand: 'Apple';
  basePriceETB: number;
  storageOptions: StorageOption[];
  storagePriceDelta: Partial<Record<StorageOption, number>>;
  colors: ProductColor[];
  inStock: boolean;
  isNewArrival?: boolean;
  isBestSeller?: boolean;
  releaseOrder: number;
  rating: number;
  reviewCount: number;
  shortDescription: string;
  description: string;
  images: string[];
  specs: ProductSpecs;
}

export interface CartItem {
  key: string; // productId + storage + color
  productId: string;
  name: string;
  series: ModelSeries;
  image: string;
  unitPriceETB: number;
  storage: StorageOption;
  color: ProductColor;
  quantity: number;
}

export type PaymentMethod =
  | 'telebirr'
  | 'cbe'
  | 'bank_transfer'
  | 'cash_on_delivery';

export interface DeliveryInfo {
  fullName: string;
  phone: string;
  city: string;
  address: string;
}

export type OrderStatus =
  | 'Confirmed'
  | 'Preparing Shipment'
  | 'Out for Delivery'
  | 'Delivered';

export interface Order {
  id: string;
  orderNumber: string;
  userId: string | null;
  customerEmail: string;
  delivery: DeliveryInfo;
  items: CartItem[];
  subtotalETB: number;
  discountCode: string | null;
  discountAmountETB: number;
  deliveryFeeETB: number;
  totalETB: number;
  paymentMethod: PaymentMethod;
  paymentProofName?: string;
  paymentProofPreview?: string;
  status: OrderStatus;
  createdAt: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  address: string;
  password: string; // Stored locally for client-side account verification
  createdAt: string;
}

export type PageRoute =
  | 'home'
  | 'shop'
  | 'product'
  | 'cart'
  | 'checkout'
  | 'confirmation'
  | 'login'
  | 'register'
  | 'account'
  | 'about'
  | 'contact';

export interface ShopFilterState {
  searchQuery: string;
  series: ModelSeries | 'All';
  maxPriceETB: number;
  storage: StorageOption | 'All';
  color: string;
  availability: 'All' | 'In Stock' | 'Out of Stock';
  sortBy: 'newest' | 'price-asc' | 'price-desc';
}
