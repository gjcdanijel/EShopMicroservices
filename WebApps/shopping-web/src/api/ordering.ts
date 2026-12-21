import { api } from './client'
import type {
  GetOrdersByCustomerResponse,
  GetOrdersByNameResponse,
  GetOrdersResponse,
} from '@/types/order'

export const orderingApi = {
  list: (pageIndex = 0, pageSize = 20) =>
    api
      .get<GetOrdersResponse>('/ordering-service/orders', {
        params: { pageIndex, pageSize },
      })
      .then((r) => r.data.orders),

  byCustomer: (customerId: string) =>
    api
      .get<GetOrdersByCustomerResponse>(
        `/ordering-service/orders/customer/${customerId}`,
      )
      .then((r) => r.data.orders),

  byName: (name: string) =>
    api
      .get<GetOrdersByNameResponse>(
        `/ordering-service/orders/${encodeURIComponent(name)}`,
      )
      .then((r) => r.data.orders),
}
