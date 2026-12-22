import { useMemo } from 'react'
import { NavLink, useSearchParams } from 'react-router-dom'

import { useProducts } from '@/hooks/useProducts'

export default function Sidebar() {
  const { data } = useProducts()
  const [params] = useSearchParams()
  const active = params.get('category')

  const categories = useMemo(() => {
    if (!data) return []
    const set = new Set<string>()
    data.forEach((p) => p.category.forEach((c) => set.add(c)))
    return Array.from(set).sort()
  }, [data])

  if (categories.length === 0) return null

  return (
    <aside className="font-serif text-2xl md:text-3xl leading-tight space-y-5">
      <NavLink
        to="/products"
        className={
          !active
            ? 'block text-ink'
            : 'block text-stone-300 hover:text-stone-500'
        }
      >
        All
      </NavLink>
      {categories.map((c) => {
        const isActive = active === c
        return (
          <NavLink
            key={c}
            to={`/products?category=${encodeURIComponent(c)}`}
            className={
              isActive
                ? 'block text-ink'
                : 'block text-stone-300 hover:text-stone-500'
            }
          >
            {c}
          </NavLink>
        )
      })}
    </aside>
  )
}
