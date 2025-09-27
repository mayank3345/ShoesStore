import axios from "axios";

const API = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:5050",
});

// Register new user
export const register = async (data) => {
  return await API.post("/auth/register", data);
};

// Login user
export const login = async (data) => {
  return await API.post("/auth/login", data);
};

// Get profile (protected route)
export const getProfile = async (token) => {
  return await API.get("/users/profile", {
    headers: { Authorization: `Bearer ${token}` },
  });
};
