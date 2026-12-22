import { ShoppingBag } from 'lucide-react'
import { Link } from 'react-router-dom'

import { useAddToCart } from '@/hooks/useAddToCart'
import { money } from '@/lib/format'
import type { Product } from '@/types/product'

type Props = {
  product: Product
}

export default function ProductCard({ product }: Props) {
  const addToCart = useAddToCart()

  return (
    <div className="group">
      <Link
        to={`/products/${product.id}`}
        className="block aspect-square rounded-card bg-stone-100 overflow-hidden"
      >
        <img
          src={`/images/products/${product.imageFile}`}
          alt={product.name}
          className="h-full w-full object-contain p-6 group-hover:scale-105 transition-transform"
          onError={(e) => {
            e.currentTarget.style.visibility = 'hidden'
          }}
        />
      </Link>
      <div className="mt-4 flex items-start justify-between">
        <div>
          <Link to={`/products/${product.id}`} className="block font-medium">
            {product.name}
          </Link>
          <span className="text-sm text-stone-500">{money(product.price)}</span>
        </div>
        <button
          type="button"
          onClick={() => addToCart(product)}
          className="h-9 w-9 rounded-full bg-ink text-paper flex items-center justify-center hover:opacity-90"
          aria-label={`Add ${product.name} to cart`}
        >
          <ShoppingBag size={16} />
        </button>
      </div>
    </div>
  )
}
