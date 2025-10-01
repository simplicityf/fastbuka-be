'use client';
import { useState, useEffect } from 'react';
import OrderTable from "@/components/Dashboard/OrderTable";
import { ordersService } from '@/lib/api/order';
import { OrderWithDetails } from '@/lib/types/order';

export default function DashboardOrdersPage() {
  const [orders, setOrders] = useState<OrderWithDetails[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const fetchOrders = async () => {
    try {
      const ordersData = await ordersService.getMyOrders();
      setOrders(ordersData);
    } catch (error) {
      console.error('Failed to fetch orders:', error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const handleOrderUpdated = () => {
    fetchOrders(); // Refresh orders list
  };

  if (isLoading) {
    return (
      <div className="flex justify-center items-center min-h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#4CAF50]"></div>
      </div>
    );
  }

  return (
    <div>
      <h2 className="text-xl font-semibold text-gray-800 mb-6">Your Recent Orders 🧾</h2>
      <OrderTable 
        orders={orders} 
        onOrderUpdated={handleOrderUpdated}
      />
    </div>
  );
}