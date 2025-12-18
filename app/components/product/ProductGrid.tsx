'use client'

import React, { useEffect, useState } from 'react'
import { productService } from '@/app/services/product.service'
import { ProductResponse } from '@/app/types/product'
import ProductCard from './ProductCard'

export default function ProductGrid() {
  const [products, setProducts] = useState<ProductResponse[]>([])

  const getAllProducts = async () => {
    try {
      const res = await productService.getProducts()
      setProducts(res)
    } catch (error) {
      console.error('Failed to fetch products', error)
    }
  }

  useEffect(() => {
    getAllProducts()
  }, [])

  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))',
        gap: '16px',
      }}
    >
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  )
}
