import { Link } from 'react-router-dom'

import { money } from '@/lib/format'
import type { ShoppingCart } from '@/types/basket'

type Props = {
  cart: ShoppingCart
}

export default function CartSummary({ cart }: Props) {
  return (
    <aside className="rounded-card bg-stone-100 p-6 space-y-5 md:sticky md:top-6">
      <h2 className="font-serif text-xl">Summary</h2>

      <div className="flex justify-between text-sm">
        <span className="text-stone-500">Items</span>
        <span>{cart.items.length}</span>
      </div>
      <div className="flex justify-between text-sm">
        <span className="text-stone-500">Subtotal</span>
        <span>{money(cart.totalPrice)}</span>
      </div>

      <div className="border-t border-stone-300 pt-4 flex justify-between font-medium">
        <span>Total</span>
        <span>{money(cart.totalPrice)}</span>
      </div>

      <Link
        to="/checkout"
        className="block text-center rounded-full bg-ink text-paper py-3 hover:opacity-90"
      >
        Checkout
      </Link>
      <Link to="/products" className="block text-center text-sm text-stone-500">
        Continue shopping
      </Link>
    </aside>
  )
}
