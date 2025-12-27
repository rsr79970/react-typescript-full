// api/productsApi.ts
import type { Product } from "../types/types";

export async function fetchProducts(limit: number = 6): Promise<Product[]> {
  const res = await fetch(`https://fakestoreapi.com/products?limit=${limit}`);
  if (!res.ok) throw new Error("Ошибка при получении продуктов");
  return res.json();
}
// api/productsApi.ts

// import axios from "axios";
// import type { Product } from "../types/types";

// const API_URL = "https://fakestoreapi.com/products?limit=6";

// export const getProducts = async (limit: number = 6): Promise<Product[]> => {
//   const res = await axios.get(`${API_URL}?limit=${limit}`);
//   return res.data;
// };