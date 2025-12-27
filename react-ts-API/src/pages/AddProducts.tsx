import { useState } from "react";
import type { Product } from "../types/types";
import { createProduct } from "../api/addproductsApi";

const AddProduct = () => {
  const [form, setForm] = useState<Product>({
    title: "",
    price: 0,
    description: "",
    category: "",
    image: "",
  });

  const [loading, setLoading] = useState<boolean>(false);
  const [message, setMessage] = useState<string | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: name === "price" ? Number(value) : value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage(null);

    try {
      const newProduct = await createProduct(form);
      setMessage(`✅ Продукт создан! ID: ${newProduct.id}`);
      setForm({ title: "", price: 0, description: "", category: "", image: "" });
    } catch (err) {
      setMessage("❌ Ошибка при создании продукта");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: 400, margin: "2rem auto" }}>
      <h2>🛒 Добавить продукт</h2>
      <form onSubmit={handleSubmit}>
        <input name="title" value={form.title} onChange={handleChange} placeholder="Название" required />
        <input name="price" type="number" value={form.price} onChange={handleChange} placeholder="Цена" required />
        <input name="category" value={form.category} onChange={handleChange} placeholder="Категория" required />
        <input name="image" value={form.image} onChange={handleChange} placeholder="URL картинки" />
        <textarea name="description" value={form.description} onChange={handleChange} placeholder="Описание" />
        <button type="submit" disabled={loading}>
          {loading ? "Отправка..." : "Создать"}
        </button>
      </form>
      {message && <p>{message}</p>}
    </div>
  );
};

export default AddProduct;