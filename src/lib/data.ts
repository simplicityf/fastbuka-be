import { Food, Order } from '@/types';

export const mockFoods: Food[] = [
  {
    id: 1,
    name: "Jollof Rice",
    description: "Delicious Nigerian jollof rice with chicken",
    price: 15.99,
    imageUrl: "/food.jpg",
    categories: ["NIGERIA_DISH", "LOCAL"],
    status: "IN_STOCK",
  },
  {
    id: 2,
    name: "Egusi Soup",
    description: "Hearty Egusi soup served with Pounded Yam",
    price: 18.50,
    imageUrl: "/food1.jpg",
    categories: ["NIGERIA_DISH", "SOUP"],
    status: "IN_STOCK",
  },
  {
    id: 3,
    name: "Chicken Burger",
    description: "Classic grilled chicken burger with fries",
    price: 10.00,
    imageUrl: "/food2.jpg",
    categories: ["FAST_FOOD", "WESTERN"],
    status: "OUT_OF_STOCK",
  },
];

export const mockOrders: Order[] = [
  { id: 'ORD001', food: 'Jollof Rice', quantity: 2, price: 31.98, status: 'Pending', date: '2023-10-25' },
  { id: 'ORD002', food: 'Egusi Soup', quantity: 1, price: 18.50, status: 'Delivered', date: '2023-10-24' },
  { id: 'ORD003', food: 'Chicken Burger', quantity: 3, price: 30.00, status: 'Cancelled', date: '2023-10-23' },
];
