import axios from "axios";
import { BearerToken } from "./auth";

const apiURL = "http://localhost:8000";

export interface Product {
  _id: string;
  pName: string;
  pPrice: number;
  pImages: string[];
  pDescription?: string;
  pRatingsReviews?: any[];
  pCategory?: string;
  pStatus?: boolean;
  pOffer?: number;
}

export interface ProductsResponse {
  Products?: Product[];
  error?: string | boolean;
}

export const getAllProducts = async (): Promise<ProductsResponse> => {
  try {
    const res = await axios.get(`${apiURL}/api/product/all-product`);
    return res.data;
  } catch (error) {
    console.log(error);
    return { error: error.response?.data?.error || "Failed to fetch products" };
  }
};

export const getProductById = async (id: string): Promise<any> => {
  try {
    const res = await axios.get(`${apiURL}/api/product/single-product/${id}`);
    return res.data;
  } catch (error) {
    console.log(error);
    return { error: error.response?.data?.error || "Failed to fetch product" };
  }
};

export const getProductsByCategory = async (catId: string): Promise<ProductsResponse> => {
  try {
    const res = await axios.get(`${apiURL}/api/product/category/${catId}`);
    return res.data;
  } catch (error) {
    console.log(error);
    return { error: error.response?.data?.error || "Failed to fetch products" };
  }
};

export const searchProducts = async (searchTerm: string): Promise<ProductsResponse> => {
  try {
    const res = await axios.get(`${apiURL}/api/product/search/${searchTerm}`);
    return res.data;
  } catch (error) {
    console.log(error);
    return { error: error.response?.data?.error || "Search failed" };
  }
};
