import axios from "axios";

const apiURL = "http://localhost:8000";

export interface LoginPayload {
  email: string;
  password: string;
}

export interface SignupPayload {
  name: string;
  email: string;
  password: string;
  phone?: string;
  address?: string;
}

export interface AuthResponse {
  token?: string;
  user?: any;
  error?: string | boolean;
  success?: boolean;
}

export const loginUser = async (payload: LoginPayload): Promise<AuthResponse> => {
  try {
    const res = await axios.post(`${apiURL}/api/signin`, payload);
    return res.data;
  } catch (error) {
    console.log(error);
    return { error: error.response?.data?.error || "Login failed" };
  }
};

export const signupUser = async (payload: SignupPayload): Promise<AuthResponse> => {
  try {
    const res = await axios.post(`${apiURL}/api/signup`, payload);
    return res.data;
  } catch (error) {
    console.log(error);
    return { error: error.response?.data?.error || "Signup failed" };
  }
};

export const BearerToken = () => {
  const jwt = localStorage.getItem("jwt");
  if (jwt) {
    const jwtData = JSON.parse(jwt);
    return jwtData.token;
  }
  return null;
};

export const isAuthenticate = () => {
  return localStorage.getItem("jwt") ? true : false;
};

export const isAdmin = () => {
  const jwt = localStorage.getItem("jwt");
  if (jwt) {
    const jwtData = JSON.parse(jwt);
    return jwtData.user?.role === 1;
  }
  return false;
};

export const logoutUser = () => {
  localStorage.removeItem("jwt");
  window.location.href = "/";
};
