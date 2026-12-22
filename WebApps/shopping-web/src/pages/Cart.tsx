import { ShoppingBag } from 'lucide-react'
import { Link } from 'react-router-dom'

import CartItem from '@/components/cart/CartItem'
import CartSummary from '@/components/cart/CartSummary'
import Spinner from '@/components/ui/Spinner'
import { useBasket, useStoreBasket } from '@/hooks/useBasket'
import { removeItem } from '@/lib/basket'

export default function Cart() {
  const { data: cart, isLoading } = useBasket()
  const store = useStoreBasket()

  if (isLoading) return <Spinner />

  if (!cart) return null

  if (cart.items.length === 0) {
    return (
      <div className="py-16 text-center space-y-4">
        <ShoppingBag className="mx-auto text-stone-300" size={48} />
        <h1 className="font-serif text-2xl">Your cart is empty</h1>
        <Link
          to="/products"
          className="inline-block rounded-full bg-ink text-paper px-6 py-3 text-sm"
        >
          Browse products
        </Link>
      </div>
    )
  }

  const handleRemove = (productId: string) => {
    store.mutate({ cart: removeItem(cart, productId) })
  }

  return (
    <div className="grid md:grid-cols-[1fr_320px] gap-10">
      <div>
        <h1 className="font-serif text-2xl md:text-3xl mb-6">Cart</h1>
        <div className="border-t border-stone-100">
          {cart.items.map((item) => (
            <CartItem
              key={item.productId + item.color}
              item={item}
              onRemove={handleRemove}
            />
          ))}
        </div>
      </div>
      <CartSummary cart={cart} />
    </div>
  )
}
