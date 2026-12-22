import { useQuery } from '@tanstack/react-query'

import { catalogApi } from '@/api/catalog'

export const useProducts = () =>
  useQuery({
    queryKey: ['products'],
    queryFn: () => catalogApi.list(),
  })

export const useProduct = (id: string | undefined) =>
  useQuery({
    queryKey: ['products', id],
    queryFn: () => catalogApi.getById(id!),
    enabled: !!id,
  })
