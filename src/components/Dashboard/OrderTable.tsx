'use client';
import React, { useState, useEffect, useRef } from "react"; // Import useEffect and useRef
import { OrderWithDetails } from '@/lib/types/order';
import Button from "../UI/Button";
import Modal from "../UI/Modal";
import { ordersService } from '@/lib/api/order';
import { useAuth } from '@/contexts/AuthContext';
import { OrderStatus } from "@/types";
import Toast from "../UI/Toast";

function useInterval(callback: () => void, delay: number | null) {
  const savedCallback = useRef(callback);

  // Remember the latest callback.
  useEffect(() => {
    savedCallback.current = callback;
  }, [callback]);

  // Set up the interval.
  useEffect(() => {
    function tick() {
      savedCallback.current();
    }
    if (delay !== null) {
      const id = setInterval(tick, delay);
      return () => clearInterval(id);
    }
  }, [delay]);
}

interface OrderTableProps {
  orders: OrderWithDetails[];
  onOrderUpdated: () => void;
}

export default function OrderTable({ orders, onOrderUpdated }: OrderTableProps) {
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [isViewModalOpen, setIsViewModalOpen] = useState(false);
  const [isUpdateModalOpen, setIsUpdateModalOpen] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState<OrderWithDetails | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const { user } = useAuth();
  const isCustomer = user?.role === 'CUSTOMER';
  const isVendor = user?.role === 'VENDOR';

  // auto-refresh logic using the custom hook
  useInterval(() => {
    console.log('Auto-refreshing orders...'); 
    onOrderUpdated(); 
  }, 10000); 

  const handleDeleteClick = (order: OrderWithDetails) => {
    setSelectedOrder(order);
    setIsDeleteModalOpen(true);
  };

  const handleConfirmDelete = async () => {
    if (!selectedOrder) return;
    
    setIsLoading(true);
    try {
      await ordersService.deleteOrder(selectedOrder.id);
      onOrderUpdated();
      setIsDeleteModalOpen(false);
      setSelectedOrder(null);
    } catch (error) {
      console.error('Failed to delete order:', error);
      alert('Failed to delete order');
    } finally {
      setIsLoading(false);
    }
  };

  const handleViewClick = (order: OrderWithDetails) => {
    setSelectedOrder(order);
    setIsViewModalOpen(true);
  };

  const handleUpdateClick = (order: OrderWithDetails) => {
    setSelectedOrder(order);
    setIsUpdateModalOpen(true);
  };

const getStatusColor = (status: OrderStatus) => {
  switch (status) {
    case "DELIVERED":
      return "bg-green-100 text-green-800";
    case "ORDERED":
      return "bg-yellow-100 text-yellow-800";
    case "PROCESSING":
      return "bg-blue-100 text-blue-800";
    default:
      return "bg-gray-100 text-gray-800";
  }
};

const getAvailableStatuses = (currentStatus: OrderStatus): OrderStatus[] => {
  if (isCustomer) {
    // Customer can only mark as DELIVERED
    return currentStatus === "DELIVERED"
      ? ["DELIVERED"]
      : [currentStatus, "DELIVERED"];
  }

  if (isVendor) {
    // Vendor can update to PROCESSING or DELIVERED
    return Array.from(new Set([currentStatus, "PROCESSING", "DELIVERED"]));
  }

  return [currentStatus];
};
  
  return (
    <div className="bg-white shadow-lg rounded-lg overflow-hidden">
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-[#f9f9f9]">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Order ID
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Item
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Qty
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Price
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Total
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Status
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Date
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {orders.map((order) => (
              <tr key={order.id} className="hover:bg-gray-50">
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                  {order.id.slice(0, 8)}...
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  {order.meal.name}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  {order.quantity}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 font-semibold">
                  ${ order.meal.price ? order.meal.price.toFixed(2) : "0.00" }
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 font-semibold">
                  ${ order.totalPrice ? order.totalPrice.toFixed(2) : "0.00" }
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span
                    className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${getStatusColor(
                      order.status
                    )}`}
                  >
                    {order.status}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  {order.createdAt ? new Date(order.createdAt).toLocaleString() : ""}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium space-x-2">
                  <button
                    onClick={() => handleViewClick(order)}
                    className="text-blue-600 hover:text-blue-900"
                    title="View"
                  >
                    👁️
                  </button>
                  
                  
                    <button
                      onClick={() => handleUpdateClick(order)}
                      className="text-black hover:text-green-700"
                      title="Update Status"
                    >
                      ✏️
                    </button>
                  
                  {/* Show delete button for vendors or if order is cancellable */}
                  {(isVendor || order.status === 'ORDERED') && (
                    <button
                      onClick={() => handleDeleteClick(order)}
                      className="text-red-600 hover:text-red-900"
                      title="Delete"
                    >
                      🗑️
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {orders.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-500 text-lg">No orders found.</p>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      <Modal
        isOpen={isDeleteModalOpen}
        onClose={() => setIsDeleteModalOpen(false)}
        title="Confirm Deletion"
      >
        <p className="text-gray-600">
          Are you sure you want to delete order <strong>{selectedOrder?.id}</strong>?
        </p>
        <p className="text-sm text-red-500 mt-2">
          This action cannot be undone.
        </p>
        <div className="mt-6 flex justify-end space-x-3">
          <Button
            variant="secondary"
            onClick={() => setIsDeleteModalOpen(false)}
            disabled={isLoading}
          >
            Cancel
          </Button>
          <Button variant="danger" onClick={handleConfirmDelete} disabled={isLoading}>
            {isLoading ? 'Deleting...' : 'Delete'}
          </Button>
        </div>
      </Modal>

      {/* View Order Modal */}
      <Modal
        isOpen={isViewModalOpen}
        onClose={() => setIsViewModalOpen(false)}
        title={`Order Details: ${selectedOrder?.id}`}
      >
        {selectedOrder && (
          <div className="space-y-4">
            <div className="bg-[#f9f9f9] p-4 rounded-lg">
              <h4 className="text-xl font-bold text-[#4CAF50]">
                {selectedOrder.meal.name}
              </h4>
              <p className="text-sm text-gray-600 mt-2">
                {selectedOrder.meal.description}
              </p>
              <div className="grid grid-cols-2 gap-4 mt-3">
                <div>
                  <p className="text-sm font-medium">Quantity</p>
                  <p className="text-lg font-semibold">{selectedOrder.quantity}</p>
                </div>
                <div>
                  <p className="text-sm font-medium">Unit Price</p>
                  <p className="text-lg font-semibold">${selectedOrder.meal.price}</p>
                </div>
              </div>
              <p className="text-lg font-bold mt-3">
                Total: <span className="text-red-600">${selectedOrder.totalPrice || selectedOrder.totalPrice}</span>
              </p>
              <span
                className={`mt-2 inline-block px-3 py-1 text-sm font-semibold rounded-full ${getStatusColor(
                  selectedOrder.status
                )}`}
              >
                Status: {selectedOrder.status}
              </span>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-blue-50 p-3 rounded-lg">
                <h5 className="font-semibold text-blue-800">Customer Info</h5>
                <p className="text-sm">{selectedOrder.customer.name}</p>
                <p className="text-xs text-gray-600">{selectedOrder.customer.email}</p>
                <p className="text-xs text-gray-600">{selectedOrder.customer.phone}</p>
              </div>
              
              <div className="bg-green-50 p-3 rounded-lg">
                <h5 className="font-semibold text-green-800">Vendor Info</h5>
                <p className="text-sm">{selectedOrder.vendor.restaurantName}</p>
                <p className="text-xs text-gray-600">{selectedOrder.vendor.email}</p>
                <p className="text-xs text-gray-600">{selectedOrder.vendor.phone}</p>
              </div>
            </div>
          </div>
        )}
      </Modal>

      {/* Update Order Modal */}
      <Modal
        isOpen={isUpdateModalOpen}
        onClose={() => setIsUpdateModalOpen(false)}
        title={`Update Order Status: ${selectedOrder?.id}`}
      >
        {selectedOrder && (
          <UpdateOrderForm
            order={selectedOrder}
            onSave={() => {
              setIsUpdateModalOpen(false);
              onOrderUpdated();
            }}
            availableStatuses={getAvailableStatuses(selectedOrder.status)}
          />
        )}
      </Modal>
    </div>
  );
}

const UpdateOrderForm: React.FC<{ 
  order: OrderWithDetails; 
  onSave: () => void;
  availableStatuses: OrderStatus[];
}> = ({ order, onSave, availableStatuses }) => {
  const [status, setStatus] = useState<OrderStatus>(order.status);
  const [isLoading, setIsLoading] = useState(false);
  const [toast, setToast] = useState<{ message: string; variant: 'success' | 'error' | 'info' } | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    try {
      await ordersService.updateOrderStatus(order.id, { status });
      onSave();
      setToast({ message: 'Order status changed successfull', variant: 'success' });
    } catch (error) {
      console.error('Failed to update order:', error);
      setToast({ message: 'Failed to update order status', variant: 'error' });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label htmlFor="status" className="block text-sm font-medium text-gray-700">
          Order Status
        </label>
        <select
          id="status"
          name="status"
          value={status}
          onChange={(e) => setStatus(e.target.value as OrderStatus)}
          required
          className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2 focus:ring-[#4CAF50] focus:border-[#4CAF50]"
        >
          {availableStatuses.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
        <p className="text-xs text-gray-500 mt-1">
          {availableStatuses.length === 1 ? 'No other status options available' : 'Select new status'}
        </p>
      </div>
      
      <div className="mt-6 flex justify-end space-x-3">
        <Button variant="secondary" type="button" onClick={onSave}>
          Cancel
        </Button>
        <Button type="submit" disabled={isLoading || status === order.status}>
          {isLoading ? 'Updating...' : 'Update Status'}
        </Button>
      </div>

      {toast && (
        <Toast
          message={toast.message}
          variant={toast.variant}
          duration={3000}
        />
      )}
      
    </form>
  );
};