import { Menu, Search, ShoppingBag, X } from 'lucide-react'
import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'

import { useBasket } from '@/hooks/useBasket'

const links = [
  { to: '/products', label: 'Shop' },
  { to: '/about', label: 'About us' },
  { to: '/blog', label: 'Blog' },
  { to: '/contact', label: 'Contact us' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const { data: basket } = useBasket()
  const count = basket?.items.length ?? 0

  return (
    <header className="border-b border-stone-100 bg-paper">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
        <Link to="/" className="font-serif text-xl tracking-wide">
          eCommerce
        </Link>

        <nav className="hidden md:flex items-center gap-8 text-sm">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              className={({ isActive }) =>
                isActive
                  ? 'pb-1 border-b border-ink'
                  : 'text-stone-500 hover:text-ink'
              }
            >
              {l.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-5">
          <button type="button" aria-label="Search">
            <Search size={20} />
          </button>
          <Link to="/cart" className="flex items-center gap-2 text-sm">
            <ShoppingBag size={20} />
            <span className="hidden sm:inline">Cart ({count})</span>
          </Link>
          <button
            type="button"
            className="md:hidden"
            aria-label="Menu"
            onClick={() => setOpen(true)}
          >
            <Menu size={22} />
          </button>
        </div>
      </div>

      {open && (
        <div className="fixed inset-0 z-50 bg-paper md:hidden">
          <div className="flex items-center justify-between px-6 py-5 border-b border-stone-100">
            <Link to="/" onClick={() => setOpen(false)} className="font-serif text-xl">
              eCommerce
            </Link>
            <button type="button" onClick={() => setOpen(false)} aria-label="Close">
              <X size={22} />
            </button>
          </div>
          <nav className="flex flex-col gap-4 p-6 text-lg">
            {links.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  isActive ? 'text-ink' : 'text-stone-500'
                }
              >
                {l.label}
              </NavLink>
            ))}
          </nav>
        </div>
      )}
    </header>
  )
}
