export interface User {
  id: number;
  email: string;
  role: 'ADMIN' | 'OPERATOR';
}

export interface Category {
  id: number;
  name: string;
}

export interface Product {
  id: number;
  name: string;
  sku: string;
  stock: number;
  minStock: number;
  price: number;
  categoryId: number;
  category?: Category;
}

export interface OrderItem {
  id: number;
  productId: number;
  quantity: number;
  priceAtOrder: number;
  product?: Product;
}

export interface Order {
  id: number;
  operatorId: number;
  status: 'PENDING' | 'DISPATCHED' | 'CANCELLED';
  createdAt: string;
  operator?: User;
  items: OrderItem[];
}