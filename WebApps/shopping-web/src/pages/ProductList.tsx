import { useMemo } from 'react'
import { Link, useSearchParams } from 'react-router-dom'

import Sidebar from '@/components/layout/Sidebar'
import ProductCard from '@/components/product/ProductCard'
import Spinner from '@/components/ui/Spinner'
import { useProducts } from '@/hooks/useProducts'

export default function ProductList() {
  const { data, isLoading, isError } = useProducts()
  const [params] = useSearchParams()
  const category = params.get('category')

  const filtered = useMemo(() => {
    if (!data) return []
    if (!category) return data
    return data.filter((p) => p.category.includes(category))
  }, [data, category])

  return (
    <div className="grid md:grid-cols-[220px_1fr] gap-10">
      <div>
        <nav className="text-xs text-stone-500 mb-6 flex gap-1">
          <Link to="/" className="hover:text-ink">
            Home
          </Link>
          <span>/</span>
          <span className="text-ink">{category ?? 'All products'}</span>
        </nav>
        <Sidebar />
      </div>

      <div>
        {isLoading && <Spinner />}
        {isError && <p className="text-stone-500">Could not load products.</p>}
        {data && filtered.length === 0 && (
          <p className="text-stone-500">No products in this category.</p>
        )}
        {filtered.length > 0 && (
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
