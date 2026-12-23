import axios from "axios";

const api = axios.create({
  // baseURL: "https://api.byteboxcodes.com/api",
  // baseURL: "https://bytebox-backend-r5c0.onrender.com/api",
  baseURL: "http://localhost:8080/api",
  timeout: 25000,
  withCredentials: true,
  headers: {
    "Content-Type": "application/json",
  },
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem("token");
      const authRoutes = ["/login", "/signup", "/reset-password", "/verify"];
      if (!authRoutes.includes(window.location.pathname)) {
        window.location.href = "/login";
      }
    }
    return Promise.reject(error);
  },
);

export default api;
