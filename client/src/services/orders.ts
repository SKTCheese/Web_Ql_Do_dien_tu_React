import axios from "axios";
import { BearerToken } from "./auth";

const apiURL = "http://localhost:8000";

export interface OrderPayload {
  products: any[];
  paymentMethod: string;
  totalAmount: number;
  address?: string;
  phone?: string;
}

export interface Order {
  _id?: string;
  userId?: string;
  products?: any[];
  totalAmount?: number;
  status?: string;
  createdAt?: string;
}

export const createOrder = async (payload: OrderPayload) => {
  try {
    const token = BearerToken();
    const res = await axios.post(`${apiURL}/api/order/create-order`, payload, {
      headers: { token: `Bearer ${token}` },
    });
    return res.data;
  } catch (error) {
    console.log(error);
    return { error: error.response?.data?.error || "Failed to create order" };
  }
};

export const getUserOrders = async () => {
  try {
    const token = BearerToken();
    const res = await axios.get(`${apiURL}/api/order/get-user-orders`, {
      headers: { token: `Bearer ${token}` },
    });
    return res.data;
  } catch (error) {
    console.log(error);
    return { error: error.response?.data?.error || "Failed to fetch orders" };
  }
};

export const getAllOrders = async () => {
  try {
    const token = BearerToken();
    const res = await axios.get(`${apiURL}/api/order/get-all-orders`, {
      headers: { token: `Bearer ${token}` },
    });
    return res.data;
  } catch (error) {
    console.log(error);
    return { error: error.response?.data?.error || "Failed to fetch orders" };
  }
};

export const updateOrderStatus = async (orderId: string, status: string) => {
  try {
    const token = BearerToken();
    const res = await axios.post(
      `${apiURL}/api/order/update-order-status`,
      { orderId, status },
      {
        headers: { token: `Bearer ${token}` },
      }
    );
    return res.data;
  } catch (error) {
    console.log(error);
    return { error: error.response?.data?.error || "Failed to update order" };
  }
};

export const deleteOrder = async (orderId: string) => {
  try {
    const token = BearerToken();
    const res = await axios.post(
      `${apiURL}/api/order/delete-order`,
      { orderId },
      {
        headers: { token: `Bearer ${token}` },
      }
    );
    return res.data;
  } catch (error) {
    console.log(error);
    return { error: error.response?.data?.error || "Failed to delete order" };
  }
};
