export type Product = {
  id: string
  name: string
  category: string[]
  description: string
  imageFile: string
  price: number
}

export type GetProductsResponse = { products: Product[] }
export type GetProductByIdResponse = { product: Product }
export type GetProductByCategoryResponse = { products: Product[] }
