import axios from "axios";

const API_PORT = 8000;

const api = axios.create({
  timeout: 0,
  headers: {
    Accept: "application/json",
  },
});

api.interceptors.request.use((config) => {
  if (typeof window !== "undefined") {
    config.baseURL = `${window.location.protocol}//${window.location.hostname}:${API_PORT}/api`;
  }

  return config;
});

export default api;
