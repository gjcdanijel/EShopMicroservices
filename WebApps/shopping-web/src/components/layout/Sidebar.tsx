import { NavLink, useSearchParams } from 'react-router-dom'

const categories = [
  'Home Appliances',
  'Cleaning',
  'Kitchen Appliances',
  'Coffee & Tea',
  'Personal Care',
  'Accessories',
]

export default function Sidebar() {
  const [params] = useSearchParams()
  const active = params.get('category')

  return (
    <aside className="font-serif text-2xl md:text-3xl leading-tight space-y-5">
      {categories.map((c) => {
        const isActive = active === c
        return (
          <NavLink
            key={c}
            to={`/products?category=${encodeURIComponent(c)}`}
            className={
              isActive ? 'block text-ink' : 'block text-stone-300 hover:text-stone-500'
            }
          >
            {c}
          </NavLink>
        )
      })}
    </aside>
  )
}
