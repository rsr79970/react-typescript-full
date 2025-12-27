import axios from "axios";
import type { Product } from "../types/types";

const API_URL2 = "https://fakestoreapi.com/products";

// POST — создание нового продукта
export const createProduct = async (product: Product): Promise<Product> => {
  const response = await axios.post(API_URL2, product, {
    headers: { "Content-Type": "application/json" },
  });
  return response.data;
};