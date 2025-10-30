import {
  NEXT_PUBLIC_API_HEADER_X_RAPIDAPI_HOST,
  NEXT_PUBLIC_API_HEADER_X_RAPIDAPI_KEY,
  NEXT_PUBLIC_API_INSTAGRAM,
} from "@/config";
import axios from "axios";

// Create a custom Axios instance with the base URL
const apiClient = axios.create({
  baseURL: NEXT_PUBLIC_API_INSTAGRAM,
  headers: {
    "Content-Type": "application/json",
    "x-rapidapi-key": NEXT_PUBLIC_API_HEADER_X_RAPIDAPI_KEY,
    "x-rapidapi-host": NEXT_PUBLIC_API_HEADER_X_RAPIDAPI_HOST,
  },
  withCredentials: true,
});

export default apiClient;
