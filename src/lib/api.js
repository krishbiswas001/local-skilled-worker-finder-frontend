import axios from "axios";
import { getToken } from "@/lib/auth";

const api = axios.create();

// Send the saved token on every request
api.interceptors.request.use((config) => {
  const token = getToken();
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export default api;
