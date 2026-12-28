import axios from "axios";

const API = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || "http://127.0.0.1:8000",
  headers: {
    "Content-Type": "application/json",
  },
  timeout: 15000,
});

export const checkHealth = async () => {
  const response = await API.get("/health");
  return response.data;
};

export const predictHeartDisease = async (data) => {
  const response = await API.post("/predict", data);
  return response.data;
};

export default API;