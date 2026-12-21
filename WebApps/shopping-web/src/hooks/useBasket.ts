import {
  useMutation,
  useQuery,
  useQueryClient,
} from '@tanstack/react-query'
import axios from 'axios'

import { basketApi } from '@/api/basket'
import { USER_NAME } from '@/lib/user'
import type {
  CheckoutRequest,
  ShoppingCart,
  StoreBasketRequest,
} from '@/types/basket'

const basketKey = ['basket', USER_NAME]
const emptyCart: ShoppingCart = {
  userName: USER_NAME,
  items: [],
  totalPrice: 0,
}

export const useBasket = () =>
  useQuery({
    queryKey: basketKey,
    queryFn: async () => {
      try {
        return await basketApi.get(USER_NAME)
      } catch (err) {
        if (axios.isAxiosError(err) && err.response?.status === 404) {
          return emptyCart
        }
        throw err
      }
    },
  })

export const useStoreBasket = () => {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (req: StoreBasketRequest) => basketApi.store(req),
    onSuccess: () => qc.invalidateQueries({ queryKey: basketKey }),
  })
}

export const useCheckout = () => {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (req: CheckoutRequest) => basketApi.checkout(req),
    onSuccess: () => qc.invalidateQueries({ queryKey: basketKey }),
  })
}
