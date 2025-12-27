import { useEffect, useState } from "react"
import type { Product } from "../types/types"
import { fetchProducts } from "../api/productsApi"


const Products = () => {
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState<boolean>(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchData = async () => {
      try {
        const data = await fetchProducts(6)
        setProducts(data)
      } catch (err: any) {
        setError(err.message);
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [])

  if (loading) return <p>Загрузка...</p>
  if (error) return <p style={{ color: "red" }}>Ошибка: {error}</p>

  return (
    <div>
      <h2>🛒 Продукты</h2>
      <ul>
        {products.map((p) => (
          <li key={p.id}>
            <img src={p.image} alt={p.title} width={50} />
            {p.title} — ${p.price}
          </li>
        ))}
      </ul>
    </div>
  )
}
export default Products