import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

// Custom hook so we can just call useAuth() anywhere
export const useAuth = () => {
  return useContext(AuthContext);
};
