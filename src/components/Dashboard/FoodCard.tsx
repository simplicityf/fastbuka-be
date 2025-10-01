'use client';
import { useState } from "react";
import Image from "next/image";
import Button from "../UI/Button";
import Modal from "../UI/Modal";
import Toast from "../UI/Toast";
import { Food } from "@/types";
import Input from "../UI/Input";
import { ordersService } from '@/lib/api/order';
import { mealsService } from '@/lib/api/meal';
import EditMealModal from './EditMealModal';
import { useAuth } from '@/contexts/AuthContext';

interface FoodCardProps {
  food: Food & { vendorId?: string };
  onMealUpdated?: () => void;
  showActions?: boolean;
}

export default function FoodCard({ food, onMealUpdated, showActions = false }: FoodCardProps) {
  const [isQuantityModalOpen, setIsQuantityModalOpen] = useState(false);
  const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [isActionsDropdownOpen, setIsActionsDropdownOpen] = useState(false);
  const [quantity, setQuantity] = useState<number>(1);
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState("");
  const [toastVariant, setToastVariant] = useState<"success" | "error" | "info">("success");
  const [isLoading, setIsLoading] = useState(false);


  const { user } = useAuth();
  const isCustomer = user?.role === 'CUSTOMER';
  const isVendor = user?.role === 'VENDOR';
  const isMyMeal = isVendor && food.vendorId === user?.id;

  const handlePlaceOrderClick = () => {
    setQuantity(1);
    setIsQuantityModalOpen(true);
  };

  const handleQuantitySubmit = () => {
    if (quantity < 1) return;
    setIsQuantityModalOpen(false);
    setIsPaymentModalOpen(true);
  };

  const handlePaymentSubmit = async () => {
    setIsLoading(true);
    try {
      await ordersService.createOrder({
        mealId: food.id.toString(),
        quantity: quantity
      });

      setIsPaymentModalOpen(false);
      setToastMessage(`Order for ${quantity} x ${food.name} placed successfully! 🎉`);
      setToastVariant("success");
      setShowToast(true);
      setTimeout(() => setShowToast(false), 3000);
    } catch (error) {
      setToastMessage(error instanceof Error ? error.message : 'Failed to place order');
      setToastVariant("error");
      setShowToast(true);
      setTimeout(() => setShowToast(false), 3000);
    } finally {
      setIsLoading(false);
    }
  };

  const handleDeleteMeal = async () => {
    setIsLoading(true);
    try {
      await mealsService.deleteMeal(food.id.toString());
      setToastMessage(`Meal "${food.name}" deleted successfully!`);
      setToastVariant("success");
      setShowToast(true);
      onMealUpdated?.();
      setIsDeleteModalOpen(false);
      setTimeout(() => setShowToast(false), 3000);
    } catch (error) {
      setToastMessage(error instanceof Error ? error.message : 'Failed to delete meal');
      setToastVariant("error");
      setShowToast(true);
      setTimeout(() => setShowToast(false), 3000);
    } finally {
      setIsLoading(false);
    }
  };

  const handleQuantityChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = parseInt(e.target.value);
    setQuantity(Math.max(1, value || 1));
  };

  const isInStock = food.status === "IN_STOCK";

  return (
    <>
      {/* Food Card */}
      <div className="border rounded-2xl shadow-md overflow-hidden bg-white flex flex-col hover:shadow-lg transition-shadow duration-300 relative">

        {/* Actions Dropdown for Vendor */}
        {showActions && isMyMeal && (
          <div className="absolute top-2 right-2 z-10">
            <button
              onClick={() => setIsActionsDropdownOpen(!isActionsDropdownOpen)}
              className="bg-white rounded-full p-2 shadow-md hover:bg-gray-50"
            >
              <span className="text-gray-600">⚙️</span>
            </button>

            {isActionsDropdownOpen && (
              <div className="absolute right-0 mt-1 w-32 bg-white rounded-lg shadow-lg border border-gray-200 py-1 z-20">
                <button
                  onClick={() => {
                    setIsEditModalOpen(true);
                    setIsActionsDropdownOpen(false);
                  }}
                  className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 flex items-center"
                >
                  <span className="mr-2">✏️</span>
                  Edit
                </button>
                <button
                  onClick={() => {
                    setIsDeleteModalOpen(true);
                    setIsActionsDropdownOpen(false);
                  }}
                  className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 flex items-center"
                >
                  <span className="mr-2">🗑️</span>
                  Delete
                </button>
              </div>
            )}
          </div>
        )}


        <Image
          src={food.imageUrl}
          alt={food.name}
          width={300}
          height={200}
          className="w-full h-48 object-cover"
          onError={(e) => {
            (e.target as HTMLImageElement).src = "/food3.jpg";
          }}
        />
        <div className="p-4 flex-grow">
          <h3 className="text-lg font-bold text-gray-900">{food.name}</h3>
          <p className="text-sm text-gray-500 mb-2 line-clamp-2">
            {food.description}
          </p>
          <p className="text-xl font-extrabold text-[#4CAF50]">
            ${food.price.toFixed(2)}
          </p>
          <span
            className={`inline-block mt-2 text-xs px-3 py-1 rounded-full font-medium ${isInStock
                ? "bg-green-100 text-green-800"
                : "bg-red-100 text-red-800"
              }`}
          >
            {food.status.replace("_", " ")}
          </span>
        </div>

        {/* Show order button only for customers */}
        {isCustomer && (
          <div className="p-4 border-t">
            <Button
              variant="secondary"
              onClick={handlePlaceOrderClick}
              disabled={!isInStock}
              className="w-full bg-[#4CAF50]"
            >
              Place Order
            </Button>
          </div>
        )}
      </div>

      {/* Quantity Modal (Customer only) */}
      {isCustomer && (
        <Modal
          isOpen={isQuantityModalOpen}
          onClose={() => setIsQuantityModalOpen(false)}
          title="Select Quantity"
        >
          <Input
            type="number"
            id="quantity"
            min="1"
            value={quantity}
            onChange={handleQuantityChange}
            label="Quantity"
            name="quantity"
            className="w-full border p-2 rounded text-black focus:ring-[#4CAF50] focus:border-[#4CAF50]"
          />
          <p className="mt-2 text-sm text-gray-500">
            Total:{" "}
            <span className="font-bold text-[#4CAF50]">
              ${(food.price * quantity).toFixed(2)}
            </span>
          </p>
          <div className="mt-4 flex justify-end space-x-2">
            <Button
              variant="secondary"
              onClick={() => setIsQuantityModalOpen(false)}
            >
              Cancel
            </Button>
            <Button onClick={handleQuantitySubmit} disabled={quantity < 1}>
              Proceed to Payment
            </Button>
          </div>
        </Modal>
      )}

      {/* Payment Modal (Customer only) */}
      {isCustomer && (
        <Modal
          isOpen={isPaymentModalOpen}
          onClose={() => setIsPaymentModalOpen(false)}
          title="Complete Payment"
        >
          <p className="mb-4 text-bold text-black">
            Total Amount:{" "}
            <span className="font-extrabold text-2xl text-[#4CAF50] focus:ring-[#4CAF50] focus:border-[#4CAF50]">
              ${(food.price * quantity).toFixed(2)}
            </span>
          </p>
          <div className="space-y-3">
            <p className="text-sm text-gray-500 italic text-center focus:ring-[#4CAF50] focus:border-[#4CAF50]">
              Fill your card details
            </p>
            <Input
              placeholder="Card Number"
              className="w-full border p-2 rounded text-black focus:ring-[#4CAF50] focus:border-[#4CAF50]"
              label={""}
              name={""}
            />
            <div className="flex space-x-2">
              <Input
                placeholder="MM/YY"
                className="w-1/2 border p-2 rounded text-black focus:ring-[#4CAF50] focus:border-[#4CAF50]"
                label={""}
                name={""}
              />
              <Input
                placeholder="CVC"
                className="w-1/2 border p-2 rounded text-black focus:ring-[#4CAF50] focus:border-[#4CAF50]"
                label={""}
                name={""}
              />
            </div>
          </div>
          <div className="mt-6 flex justify-end">
            <Button onClick={handlePaymentSubmit} disabled={isLoading}>
              {isLoading ? 'Processing...' : 'Pay Now'}
            </Button>
          </div>
        </Modal>
      )}

      {/* Edit Meal Modal (only owner can see) */}
      {isMyMeal && (
        <EditMealModal
          isOpen={isEditModalOpen}
          onClose={() => setIsEditModalOpen(false)}
          meal={food}
          onMealUpdated={onMealUpdated || (() => { })}
        />
      )}

      {/* Delete Confirmation Modal (only owner can see) */}
      {isMyMeal && (
        <Modal
          isOpen={isDeleteModalOpen}
          onClose={() => setIsDeleteModalOpen(false)}
          title="Confirm Delete"
        >
          <p className="text-gray-600">
            Are you sure you want to delete <strong>{food.name}</strong>?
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
            <Button variant="danger" onClick={handleDeleteMeal} disabled={isLoading}>
              {isLoading ? 'Deleting...' : 'Delete'}
            </Button>
          </div>
        </Modal>
      )}


      {/* Success Toast */}
      {showToast && <Toast message={toastMessage} variant={toastVariant} />}
    </>
  );
}