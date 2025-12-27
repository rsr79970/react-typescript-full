// 🔹 Общий тип для API-ответа
export interface ApiResponse<T> {
  status: number;           // HTTP статус (200, 404, 500 и т.д.)
  message?: string;         // Сообщение сервера (если есть)
  data: T;                  // Основные данные
}

// 🔹 Тип для продукта
export interface Product {
  id: number;
  title: string;
  price: number;
  description?: string;
  category?: string;
  image: string;
  rating?: {
    rate: number;
    count: number;
  };
}

// 🔹 Тип для пользователя
export interface User {
  id: number;
  name: string;
  email: string;
  avatar?: string;
  role?: "user" | "admin";
  token?: string; // если используешь JWT авторизацию
}

// 🔹 Тип для корзины
export interface CartItem {
  productId: number;
  title: string;
  price: number;
  quantity: number;
  image: string;
}

export interface Cart {
  items: CartItem[];
  totalPrice: number;
  totalCount: number;
}

// 🔹 Тип для ошибок сервера
export interface ApiError {
  status: number;
  message: string;
  details?: string;
}

// 🔹 Тип для состояния загрузки
export interface FetchState<T> {
  loading: boolean;
  error: string | null;
  data: T | null;
}