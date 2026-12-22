import { api } from './client'
import type {
  CheckoutRequest,
  CheckoutResponse,
  DeleteBasketResponse,
  GetBasketResponse,
  StoreBasketRequest,
  StoreBasketResponse,
} from '@/types/basket'

export const basketApi = {
  get: (userName: string) =>
    api
      .get<GetBasketResponse>(`/basket-service/basket/${userName}`)
      .then((r) => r.data.cart),

  store: (req: StoreBasketRequest) =>
    api
      .post<StoreBasketResponse>('/basket-service/basket', req)
      .then((r) => r.data),

  remove: (userName: string) =>
    api
      .delete<DeleteBasketResponse>(`/basket-service/basket/${userName}`)
      .then((r) => r.data),

  checkout: (req: CheckoutRequest) =>
    api
      .post<CheckoutResponse>('/basket-service/basket/checkout', req)
      .then((r) => r.data),
}
