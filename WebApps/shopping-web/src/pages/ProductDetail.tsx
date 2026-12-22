import { ChevronLeft, ShoppingBag } from 'lucide-react'
import { Link, useNavigate, useParams } from 'react-router-dom'

import ProductSpecs from '@/components/product/ProductSpecs'
import Spinner from '@/components/ui/Spinner'
import { useAddToCart } from '@/hooks/useAddToCart'
import { useProduct } from '@/hooks/useProducts'
import { money } from '@/lib/format'

export default function ProductDetail() {
  const { id } = useParams()
  const { data: product, isLoading, isError } = useProduct(id)
  const addToCart = useAddToCart()
  const navigate = useNavigate()

  if (isLoading) return <Spinner />
  if (isError || !product)
    return (
      <div className="py-16 text-center space-y-3">
        <h1 className="font-serif text-2xl">Product not found</h1>
        <Link to="/products" className="inline-block text-sm underline">
          Back to products
        </Link>
      </div>
    )

  const thumbs = Array.from({ length: 3 })
  const image = `/images/products/${product.imageFile}`

  return (
    <div className="grid lg:grid-cols-[1fr_1.4fr_180px] gap-8">
      <div className="space-y-4">
        <Link
          to="/products"
          className="inline-flex items-center gap-1 text-xs text-stone-500 hover:text-ink"
        >
          <ChevronLeft size={14} />
          {product.category[0] ?? 'Products'}
        </Link>

        <div>
          <p className="text-sm text-stone-500">The Classic Collection</p>
          <h1 className="font-serif text-3xl md:text-4xl mt-1">
            {product.name}
          </h1>
          <p className="mt-2 text-lg">{money(product.price)}</p>
        </div>

        <p className="text-sm text-stone-700 leading-relaxed">
          {product.description}
        </p>

        <div className="pt-4 border-t border-stone-100">
          <ProductSpecs />
        </div>

        <button
          type="button"
          onClick={async () => {
            await addToCart(product)
            navigate('/cart')
          }}
          className="mt-6 w-full inline-flex items-center justify-center gap-2 rounded-full bg-ink text-paper py-3 hover:opacity-90"
        >
          <ShoppingBag size={16} />
          Add to cart
        </button>
      </div>

      <div className="rounded-card bg-stone-100 aspect-square flex items-center justify-center p-10">
        <img
          src={image}
          alt={product.name}
          className="max-h-full max-w-full object-contain"
          onError={(e) => {
            e.currentTarget.style.visibility = 'hidden'
          }}
        />
      </div>

      <div className="hidden lg:flex flex-col gap-4">
        {thumbs.map((_, i) => (
          <div
            key={i}
            className="rounded-card bg-stone-100 aspect-square flex items-center justify-center p-4"
          >
            <img
              src={image}
              alt=""
              className="max-h-full max-w-full object-contain"
              onError={(e) => {
                e.currentTarget.style.visibility = 'hidden'
              }}
            />
          </div>
        ))}
      </div>
    </div>
  )
}
