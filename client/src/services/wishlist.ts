import axios from "axios";
import { BearerToken } from "./auth";

const apiURL = "http://localhost:8000";

export const addToWishlist = async (productId: string) => {
  try {
    const token = BearerToken();
    const res = await axios.post(
      `${apiURL}/api/wishlist/add-to-wishlist`,
      { productId },
      {
        headers: { token: `Bearer ${token}` },
      }
    );
    return res.data;
  } catch (error) {
    console.log(error);
    return { error: error.response?.data?.error || "Failed to add to wishlist" };
  }
};

export const removeFromWishlist = async (productId: string) => {
  try {
    const token = BearerToken();
    const res = await axios.post(
      `${apiURL}/api/wishlist/remove-from-wishlist`,
      { productId },
      {
        headers: { token: `Bearer ${token}` },
      }
    );
    return res.data;
  } catch (error) {
    console.log(error);
    return { error: error.response?.data?.error || "Failed to remove from wishlist" };
  }
};

export const getWishlist = async () => {
  try {
    const token = BearerToken();
    const res = await axios.get(`${apiURL}/api/wishlist/get-wishlist`, {
      headers: { token: `Bearer ${token}` },
    });
    return res.data;
  } catch (error) {
    console.log(error);
    return { error: error.response?.data?.error || "Failed to fetch wishlist" };
  }
};

// Local storage fallback
export const isInLocalWishlist = (productId: string) => {
  try {
    const wishlist = JSON.parse(localStorage.getItem("wishList") || "[]");
    return wishlist.includes(productId);
  } catch {
    return false;
  }
};

export const addToLocalWishlist = (productId: string) => {
  try {
    let wishlist = JSON.parse(localStorage.getItem("wishList") || "[]");
    if (!wishlist.includes(productId)) {
      wishlist.push(productId);
      localStorage.setItem("wishList", JSON.stringify(wishlist));
    }
    return { success: true, wishlist };
  } catch (error) {
    return { success: "", error };
  }
};

export const removeFromLocalWishlist = (productId: string) => {
  try {
    let wishlist = JSON.parse(localStorage.getItem("wishList") || "[]");
    wishlist = wishlist.filter((id: string) => id !== productId);
    localStorage.setItem("wishList", JSON.stringify(wishlist));
    return { success: true, wishlist };
  } catch (error) {
    return { success: "", error };
  }
};
