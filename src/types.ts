export type CategoryId = 'amigurumis' | 'decoracao' | 'flores';

export type AvailabilityStatus = 'disponivel' | 'por_encomenda' | 'esgotado';

export interface ColorOption {
  id: string;
  name: string;
  hex: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  category: CategoryId;
  subcategory: string;
  price: number | null;
  availability: AvailabilityStatus;
  productionDays: string;
  shortDescription: string;
  description: string;
  materials: string;
  dimensions: string;
  images: string[];
  colors: ColorOption[];
  customizable: boolean;
  customizationHint?: string;
  isPopular: boolean;
  isNew: boolean;
  createdAt: string;
}

export interface CartItem {
  key: string;
  productId: string;
  quantity: number;
  selectedColor: ColorOption;
  customNote?: string;
}

export type ShippingMethodId = 'standard' | 'express' | 'atelier';

export type PaymentMethodId = 'mbway' | 'multibanco' | 'card' | 'transfer';

export type OrderStatus = 'Pendente' | 'Em Produção Artesanal' | 'Enviada' | 'Entregue';

export interface OrderCustomer {
  fullName: string;
  email: string;
  phone: string;
  address: string;
  postalCode: string;
  city: string;
  country: string;
  notes?: string;
}

export interface OrderItemSnapshot {
  productId: string;
  name: string;
  price: number | null;
  quantity: number;
  colorName: string;
  colorHex: string;
  customNote?: string;
  image: string;
}

export interface Order {
  id: string;
  createdAt: string;
  customer: OrderCustomer;
  shippingMethod: ShippingMethodId;
  paymentMethod: PaymentMethodId;
  items: OrderItemSnapshot[];
  subtotal: number;
  shippingCost: number;
  total: number;
  status: OrderStatus;
  paymentReference?: string;
}

export interface CustomRequest {
  id: string;
  createdAt: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  category: CategoryId;
  size: 'Pequeno' | 'Médio' | 'Grande';
  selectedColors: string[];
  occasion: string;
  details: string;
  desiredDate?: string;
  status: 'Recebido' | 'Em Orçamentação' | 'Aprovado';
}

export interface Testimonial {
  id: string;
  authorName: string;
  location: string;
  productName: string;
  comment: string;
  createdAt: string;
  approved: boolean;
}

export interface StoreSettings {
  brandName: string;
  email: string;
  instagramHandle: string;
  instagramUrl: string;
  atelierLocation: string;
  freeShippingThreshold: number;
  standardShippingCost: number;
  expressShippingCost: number;
}

export type PageRoute =
  | 'home'
  | 'shop'
  | 'product'
  | 'checkout'
  | 'about'
  | 'custom'
  | 'contact'
  | 'orders'
  | 'favorites';
