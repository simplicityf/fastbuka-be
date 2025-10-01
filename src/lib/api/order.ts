import { CreateOrderRequest, UpdateOrderStatusRequest, OrderWithDetails } from '@/lib/types/order';
import { apiService } from './auth';

class OrdersService {
  async createOrder(orderData: CreateOrderRequest): Promise<OrderWithDetails> {
    return apiService.request<OrderWithDetails>('/orders', {
      method: 'POST',
      body: JSON.stringify(orderData),
    });
  }

  async getMyOrders(): Promise<OrderWithDetails[]> {
    return apiService.request<OrderWithDetails[]>('/orders');
  }

  async updateOrderStatus(orderId: string, statusData: UpdateOrderStatusRequest): Promise<OrderWithDetails> {
    return apiService.request<OrderWithDetails>(`/orders/${orderId}/status`, {
      method: 'PATCH',
      body: JSON.stringify(statusData),
    });
  }

  async deleteOrder(orderId: string): Promise<void> {
    return apiService.request<void>(`/orders/${orderId}`, {
      method: 'DELETE',
    });
  }

  async getOrderById(orderId: string): Promise<OrderWithDetails> {
    return apiService.request<OrderWithDetails>(`/orders/${orderId}`);
  }
}

export const ordersService = new OrdersService();