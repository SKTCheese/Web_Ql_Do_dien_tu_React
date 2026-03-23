import axios from "axios";
import { BearerToken } from "./auth";

const apiURL = "http://localhost:8000";

export interface CartItem {
  productId: string;
  quantity: number;
}

export const addToCart = (productId: string) => {
  try {
    let cart = JSON.parse(localStorage.getItem("cart") || "[]");
    if (!Array.isArray(cart)) cart = [];

    const existingItem = cart.find((item: CartItem) => item.productId === productId);
    if (existingItem) {
      existingItem.quantity += 1;
    } else {
      cart.push({ productId, quantity: 1 });
    }

    localStorage.setItem("cart", JSON.stringify(cart));
    return { success: true, cart };
  } catch (error) {
    console.log(error);
    return { success: "", error: "Failed to add to cart" };
  }
};

export const removeFromCart = (productId: string) => {
  try {
    let cart = JSON.parse(localStorage.getItem("cart") || "[]");
    cart = cart.filter((item: CartItem) => item.productId !== productId);
    localStorage.setItem("cart", JSON.stringify(cart));
    return { success: true, cart };
  } catch (error) {
    console.log(error);
    return { success: "", error: "Failed to remove from cart" };
  }
};

export const getCart = () => {
  try {
    const cart = JSON.parse(localStorage.getItem("cart") || "[]");
    return cart;
  } catch (error) {
    return [];
  }
};

export const clearCart = () => {
  localStorage.removeItem("cart");
  return { success: true };
};
