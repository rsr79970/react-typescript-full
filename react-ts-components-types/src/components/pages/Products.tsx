import { useEffect, useState } from "react";
import type { FetchState, Product } from "../../types/types";
import '../../styles/Products.css'


const Products = () => {
  const [state, setState] = useState<FetchState<Product[]>>({
    loading: true,
    error: null,
    data: null,
  });

  useEffect(() => {
    fetch("https://fakestoreapi.com/products?limit=6")
      .then((res) => res.json())
      .then((data: Product[]) => {
        setState({ loading: false, error: null, data });
      })
      .catch((err) => {
        console.error(err);
        setState({
          loading: false,
          error: "Ошибка при загрузке товаров",
          data: null,
        });
      });
  }, []);

  if (state.loading) return <p className="loading">Загрузка...</p>;
  if (state.error) return <p className="error">{state.error}</p>;

  return (
    <section className="products">
      <h2>🔥 Популярные товары</h2>

      <div className="product-grid">
        {state.data?.map((item) => (
          <div className="product-card" key={item.id}>
            <img src={item.image} alt={item.title} />
            <h3>{item.title}</h3>
            <p className="price">${item.price}</p>
            <button>Добавить в корзину</button>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Products;