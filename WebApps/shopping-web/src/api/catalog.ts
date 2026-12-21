import { api } from './client'
import type {
  GetProductByCategoryResponse,
  GetProductByIdResponse,
  GetProductsResponse,
} from '@/types/product'

export const catalogApi = {
  list: (pageNumber = 1, pageSize = 20) =>
    api
      .get<GetProductsResponse>('/catalog-service/products', {
        params: { pageNumber, pageSize },
      })
      .then((r) => r.data.products),

  getById: (id: string) =>
    api
      .get<GetProductByIdResponse>(`/catalog-service/products/${id}`)
      .then((r) => r.data.product),

  byCategory: (category: string) =>
    api
      .get<GetProductByCategoryResponse>(
        `/catalog-service/products/category/${encodeURIComponent(category)}`,
      )
      .then((r) => r.data.products),
}
