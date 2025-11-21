import axios from "axios";

export const axiosInstance = axios.create({
  baseURL: "https://mindmend-backend-wmwt.onrender.com/api", // Fixed: Use production URL
  // baseURL: "http://localhost:3001/api", // Keep this commented for local development
  withCredentials: true,
});

// Request interceptor to add Authorization header
axiosInstance.interceptors.request.use(
  (config) => {
    // Get token from localStorage
    const token = localStorage.getItem("jwt_token");
