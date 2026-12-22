import type { Product } from '@/types/product'
import type { ShoppingCart, ShoppingCartItem } from '@/types/basket'

export const addItem = (
  cart: ShoppingCart,
  product: Product,
  quantity = 1,
  color = 'Black',
): ShoppingCart => {
  const existing = cart.items.find(
    (i) => i.productId === product.id && i.color === color,
  )

  const items: ShoppingCartItem[] = existing
    ? cart.items.map((i) =>
        i === existing ? { ...i, quantity: i.quantity + quantity } : i,
      )
    : [
        ...cart.items,
        {
          productId: product.id,
          productName: product.name,
          price: product.price,
          quantity,
          color,
        },
      ]

  return { ...cart, items }
}

export const removeItem = (
  cart: ShoppingCart,
  productId: string,
): ShoppingCart => ({
  ...cart,
  items: cart.items.filter((i) => i.productId !== productId),
})
