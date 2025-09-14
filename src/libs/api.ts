import axios from "axios";

const api = axios.create({
  baseURL:
    process.env.NEXT_PUBLIC_API_BASE_URL ||
    "https://wtsacademy.dedicateddevelopers.us/api",
});


api.interceptors.request.use((config) => {
  if (typeof window !== "undefined") {
    const token = localStorage.getItem("token");
    if (token) {
      config.headers["x-access-token"] = token;
    }
  }
  return config;
});

export default api;




import { databases, DATABASE_ID, PRODUCT_COLLECTION_ID } from "./appwrite";
import { Models } from "appwrite";

export async function getProducts(): Promise<Models.Document[]> {
  try {
    const res = await databases.listDocuments(DATABASE_ID, PRODUCT_COLLECTION_ID);
    return res.documents;
  } catch (error) {
    console.error("Failed to fetch products:", error);
    return [];
  }
}

