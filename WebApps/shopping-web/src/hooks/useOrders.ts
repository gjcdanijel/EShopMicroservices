import { useQuery } from '@tanstack/react-query'

import { orderingApi } from '@/api/ordering'
import { CUSTOMER_ID } from '@/lib/user'

export const useOrders = () =>
  useQuery({
    queryKey: ['orders', CUSTOMER_ID],
    queryFn: () => orderingApi.byCustomer(CUSTOMER_ID),
  })
