import { PackageOpen } from 'lucide-react'
import { Link } from 'react-router-dom'

import Spinner from '@/components/ui/Spinner'
import { useOrders } from '@/hooks/useOrders'
import { money } from '@/lib/format'
import type { Order, OrderStatus } from '@/types/order'

const statusLabel: Record<OrderStatus, string> = {
  1: 'Draft',
  2: 'Pending',
  3: 'Completed',
  4: 'Cancelled',
}

const orderTotal = (o: Order) =>
  o.orderItems.reduce((sum, i) => sum + i.price * i.quantity, 0)

export default function OrderList() {
  const { data: orders, isLoading, isError } = useOrders()

  if (isLoading) return <Spinner />
  if (isError)
    return <p className="text-stone-500">Could not load orders.</p>

  if (!orders || orders.length === 0) {
    return (
      <div className="py-16 text-center space-y-4">
        <PackageOpen className="mx-auto text-stone-300" size={48} />
        <h1 className="font-serif text-2xl">No orders yet</h1>
        <Link
          to="/products"
          className="inline-block rounded-full bg-ink text-paper px-6 py-3 text-sm"
        >
          Start shopping
        </Link>
      </div>
    )
  }

  return (
    <div>
      <h1 className="font-serif text-2xl md:text-3xl mb-6">Orders</h1>

      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="text-left text-stone-500">
            <tr className="border-b border-stone-100">
              <th className="py-3">Order</th>
              <th>Name</th>
              <th>Email</th>
              <th>Status</th>
              <th className="text-right">Total</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((o) => (
              <tr key={o.id} className="border-b border-stone-100">
                <td className="py-4 font-medium">{o.orderName}</td>
                <td>
                  {o.shippingAddress.firstName} {o.shippingAddress.lastName}
                </td>
                <td className="text-stone-500">
                  {o.shippingAddress.emailAddress}
                </td>
                <td>{statusLabel[o.status]}</td>
                <td className="text-right">{money(orderTotal(o))}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
