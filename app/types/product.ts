// /app/types/product.ts
export interface Product {
  title: string
  price: number
  description: string
  published: boolean
}

export interface ProductResponse extends Product {
  id: number
  createdAt: string
  updatedAt: string
}
