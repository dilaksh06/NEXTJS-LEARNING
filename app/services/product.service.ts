import api from "../lib/axios";
import { Product,ProductResponse } from "../types/product";

export const productService = {
  addProduct: async (data: Product): Promise<ProductResponse> => {
    const res = await api.post("/products", data)
    return res.data
  },

  getProducts: async (): Promise<ProductResponse[]> => {
    const res = await api.get("/products")
    return res.data
  }
  ,
    getSingleProduct: async (id: number): Promise<ProductResponse> => {
    const res = await api.get(`/products/${id}`)
    return res.data
  }
}



