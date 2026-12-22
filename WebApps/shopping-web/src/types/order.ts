export type Address = {
  firstName: string
  lastName: string
  emailAddress: string
  addressLine: string
  country: string
  state: string
  zipCode: string
}

export type Payment = {
  cardName: string
  cardNumber: string
  expiration: string
  cvv: string
  paymentMethod: number
}

export type OrderItem = {
  orderId: string
  productId: string
  quantity: number
  price: number
}

export type OrderStatus = 1 | 2 | 3 | 4

export type Order = {
  id: string
  customerId: string
  orderName: string
  shippingAddress: Address
  billingAddress: Address
  payment: Payment
  status: OrderStatus
  orderItems: OrderItem[]
}

export type Paginated<T> = {
  pageIndex: number
  pageSize: number
  count: number
  data: T[]
}

export type GetOrdersResponse = { orders: Paginated<Order> }
export type GetOrdersByCustomerResponse = { orders: Order[] }
export type GetOrdersByNameResponse = { orders: Order[] }
