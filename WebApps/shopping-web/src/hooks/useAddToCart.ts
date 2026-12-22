import { useQueryClient } from '@tanstack/react-query'

import { basketApi } from '@/api/basket'
import { addItem } from '@/lib/basket'
import { USER_NAME } from '@/lib/user'
import type { ShoppingCart } from '@/types/basket'
import type { Product } from '@/types/product'

const emptyCart: ShoppingCart = {
  userName: USER_NAME,
  items: [],
  totalPrice: 0,
}

export const useAddToCart = () => {
  const qc = useQueryClient()

  return async (product: Product, quantity = 1, color = 'Black') => {
    const current =
      qc.getQueryData<ShoppingCart>(['basket', USER_NAME]) ?? emptyCart
    const updated = addItem(current, product, quantity, color)

    await basketApi.store({ cart: updated })
    await qc.invalidateQueries({ queryKey: ['basket', USER_NAME] })
  }
}
