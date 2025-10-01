export type UserRole = "CUSTOMER" | "VENDOR";
export type Gender = "MALE" | "FEMALE" | "OTHER";
export type FoodCategory = "NIGERIA_DISH" | "LOCAL" | "SOUP" | "FAST_FOOD" | "SWALLOW" | "INTERCONTINENTAL_DISH" | "PASTRIES" | "WESTERN";
export type FoodStatus = "IN_STOCK" | "OUT_OF_STOCK";
export type OrderStatus = "Pending" | "Delivered" | "Cancelled" | "Processing";

export interface CustomerSignupData {
  email: string;
  password: string;
  name: string;
  username: string;
  role: "CUSTOMER";
  gender: Gender;
  phone: string;
  location: string;
}

export interface VendorSignupData {
  email: string;
  password: string;
  name: string;
  role: "VENDOR";
  gender: Gender;
  phone: string;
  location: string;
  restaurantName: string;
  businessId: string;
  companyPhone: string;
}

export interface Food {
  id: number;
  name: string;
  description: string;
  price: number;
  imageUrl: string;
  categories: FoodCategory[];
  status: FoodStatus;
}

export interface Order {
  id: string;
  food: string;
  quantity: number;
  price: number;
  status: OrderStatus;
  date: string;
  totalPrice?: number;
  createdAt?: Date;
}

export interface User {
  username: string;
  role: UserRole;
  email: string;
}