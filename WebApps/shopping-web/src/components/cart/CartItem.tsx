import { Trash2 } from 'lucide-react'

import { money } from '@/lib/format'
import type { ShoppingCartItem } from '@/types/basket'

type Props = {
  item: ShoppingCartItem
  onRemove: (productId: string) => void
}

export default function CartItem({ item, onRemove }: Props) {
  return (
    <div className="grid grid-cols-[1fr_auto_auto_auto] md:grid-cols-[1fr_120px_120px_40px] items-center gap-4 py-4 border-b border-stone-100">
      <div>
        <p className="font-medium">{item.productName}</p>
        <p className="text-xs text-stone-500">Color: {item.color}</p>
      </div>
      <span className="text-sm text-stone-500">Qty {item.quantity}</span>
      <span className="text-right">{money(item.price * item.quantity)}</span>
      <button
        type="button"
        onClick={() => onRemove(item.productId)}
        className="text-stone-500 hover:text-ink"
        aria-label="Remove item"
      >
        <Trash2 size={18} />
      </button>
    </div>
  )
}
