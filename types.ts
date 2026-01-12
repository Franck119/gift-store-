
export interface Review {
  id: string;
  author: string;
  rating: number;
  comment: string;
  date: number;
}

export interface Product {
  id: string;
  name: string;
  price: number;
  category: string;
  images: string[];
  description: string;
  rating: number;
  dispatchTime: number;
  contents: string[];
  reviews?: Review[];
  isPack?: boolean;
}

export interface Modifier {
  id: string;
  name: string;
  price: number;
  type: 'extra' | 'remove';
}

export interface Order {
  id: string;
  customerName: string;
  status: 'pending' | 'packing' | 'ready' | 'shipped';
  createdAt: number;
  items: any[];
  totalAmount: number;
  deliveryOption: string;
  deliveryAddress?: string;
  phoneNumber?: string;
  whatsappNumber?: string;
  eventDate?: string;
  eventTime?: string;
  giftNote?: string;
  paymentMethod: string;
  isPaid: boolean;
}

export interface AtelierSettings {
  contactNumber: string;
  expressDispatch: boolean;
  activePromotions: any[];
}
