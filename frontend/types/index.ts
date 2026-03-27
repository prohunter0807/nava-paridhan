export interface Product {
  _id: string;
  name: string;
  description: string;
  price: number;
  originalPrice?: number;
  discountPercentage?: number;
  category: string;
  subcategory?: string;
  brand?: string;
  images: Array<{
    url: string;
    alt?: string;
    _id?: string;
  }>;
  sizes: string[];
  colors: string[];
  stock: number;
  featured?: boolean;
  trending?: boolean;
  newArrival?: boolean;
  tags?: string[];
  rating?: number;
  numReviews?: number;
  createdAt?: string;
  updatedAt?: string;
}

export interface CartItem {
  _id?: string;
  product: Product;
  quantity: number;
  size: string;
  color: string;
  price: number;
}

export interface Cart {
  _id?: string;
  user?: string;
  items: CartItem[];
  totalPrice: number;
}

export interface User {
  _id: string;
  name: string;
  email: string;
  phone?: string;
  role: 'customer' | 'admin';
  token?: string;
}

export interface ShippingAddress {
  fullName: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
}

export interface Order {
  _id: string;
  orderNumber: string;
  user: string | User;
  items: Array<{
    product: string | Product;
    name: string;
    quantity: number;
    size: string;
    color: string;
    price: number;
    image: string;
  }>;
  shippingAddress: ShippingAddress;
  paymentMethod: string;
  paymentStatus: string;
  orderStatus: string;
  subtotal: number;
  shippingCharges: number;
  tax: number;
  totalAmount: number;
  createdAt: string;
  deliveredAt?: string;
}
