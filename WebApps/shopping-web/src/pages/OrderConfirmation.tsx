import { CheckCircle2 } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function OrderConfirmation() {
  return (
    <div className="py-20 text-center space-y-6 max-w-lg mx-auto">
      <CheckCircle2 className="mx-auto text-ink" size={56} />
      <div className="space-y-2">
        <h1 className="font-serif text-3xl">Thank you for your order</h1>
        <p className="text-stone-500">
          We received your order and started processing it. You can track its
          status on the orders page.
        </p>
      </div>
      <div className="flex gap-3 justify-center">
        <Link
          to="/orders"
          className="rounded-full bg-ink text-paper px-6 py-3 text-sm"
        >
          View orders
        </Link>
        <Link
          to="/products"
          className="rounded-full border border-stone-300 px-6 py-3 text-sm"
        >
          Continue shopping
        </Link>
      </div>
    </div>
  )
}
