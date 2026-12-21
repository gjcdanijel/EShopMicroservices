export type ShoppingCartItem = {
  quantity: number
  color: string
  price: number
  productId: string
  productName: string
}

export type ShoppingCart = {
  userName: string
  items: ShoppingCartItem[]
  totalPrice: number
}

export type GetBasketResponse = { cart: ShoppingCart }
export type StoreBasketRequest = { cart: ShoppingCart }
export type StoreBasketResponse = { userName: string }
export type DeleteBasketResponse = { isSuccess: boolean }

export type BasketCheckout = {
  userName: string
  customerId: string
  totalPrice: number
  firstName: string
  lastName: string
  emailAddress: string
  addressLine: string
  country: string
  state: string
  zipCode: string
  cardName: string
  cardNumber: string
  expiration: string
  cvv: string
  paymentMethod: number
}

export type CheckoutRequest = { basketCheckoutDto: BasketCheckout }
export type CheckoutResponse = { isSuccess: boolean }
