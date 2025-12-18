'use client'

import React, { useEffect, useState } from 'react'
import { useParams } from 'next/navigation'
import { ProductResponse } from '@/app/types/product'
import { productService } from '@/app/services/product.service'
import { Box, Card, CardContent, Typography, CircularProgress } from '@mui/material'
import toast from 'react-hot-toast'

export default function ProductPage() {
  const params = useParams()
  const productId = Number(params.id) // URL param is string
  const [product, setProduct] = useState<ProductResponse | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        if (!productId) return
        const res = await productService.getSingleProduct(productId)
        setProduct(res)
      } catch (error: unknown) {
        toast.error(error instanceof Error ? error.message : 'Failed to fetch product')
      } finally {
        setLoading(false)
      }
    }
    fetchProduct()
  }, [productId])

  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', mt: 10 }}>
        <CircularProgress />
      </Box>
    )
  }

  if (!product) {
    return (
      <Box sx={{ textAlign: 'center', mt: 10 }}>
        <Typography variant="h6">Product not found</Typography>
      </Box>
    )
  }

  return (
    <Box sx={{ minHeight: '80vh', display: 'flex', justifyContent: 'center', mt: 5 }}>
      <Card sx={{ maxWidth: 600, width: '100%', borderRadius: 3 }}>
        <CardContent>
          <Typography variant="h4" fontWeight="bold" mb={2}>
            {product.title}
          </Typography>
          <Typography variant="h6" color="text.secondary" mb={2}>
            ₹{product.price}
          </Typography>
          <Typography variant="body1" mb={2}>
            {product.description}
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Published: {product.published ? 'Yes' : 'No'}
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Created at: {new Date(product.createdAt).toLocaleDateString()}
          </Typography>
        </CardContent>
      </Card>
    </Box>
  )
}
