// types/types.ts
export interface Product {
  id?: number; // id сервер создаёт сам
  title: string;
  price: number;
  description: string;
  category: string;
  image: string;
}

export interface Users {
  id: number;
  name: string;
  email: string;
}