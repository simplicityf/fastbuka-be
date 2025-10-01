import { Order, OrderStatus } from '@/types';

export interface CreateOrderRequest {
  mealId: string;
  quantity: number;
  description?: string;
}

export interface UpdateOrderStatusRequest {
  status: OrderStatus;
  description?: string;
}

export interface OrderWithDetails extends Order {
  customer: {
    id: string;
    name: string;
    email: string;
    phone: string;
    location: string;
    price?: string;
  };
  vendor: {
    id: string;
    name: string;
    restaurantName: string;
    email: string;
    phone: string;
  };
  meal: {
    id: string;
    name: string;
    price: number;
    imageUrl: string;
    description?: string;
  };
}