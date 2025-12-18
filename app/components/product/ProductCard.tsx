'use client'

import { ProductResponse } from '@/app/types/product'
import { Card, CardContent, Typography, CardActions, Button } from '@mui/material'
import Link from 'next/link'

interface ProductCardProps {
  product: ProductResponse
}

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <Card
      sx={{
        borderRadius: 3,
        transition: 'transform 0.2s, box-shadow 0.2s',
        '&:hover': {
          transform: 'translateY(-5px)',
          boxShadow: '0 10px 20px rgba(0,0,0,0.15)',
        },
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        height: '100%',
      }}
    >
      <CardContent sx={{ flexGrow: 1 }}>
        <Typography variant="h6" fontWeight="bold" gutterBottom>
          {product.title}
        </Typography>

        <Typography variant="subtitle1" color="primary" gutterBottom>
          ₹{product.price.toLocaleString()}
        </Typography>

        <Typography
          variant="body2"
          color="text.secondary"
          sx={{
            display: '-webkit-box',
            WebkitLineClamp: 3,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden',
          }}
        >
          {product.description}
        </Typography>
      </CardContent>

      <CardActions sx={{ justifyContent: 'flex-end', px: 2, pb: 2 }}>
        <Button
          component={Link}
          href={`/products/${product.id}`}
          variant="contained"
          color="primary"
          size="small"
          sx={{ textTransform: 'none' }}
        >
          View Details
        </Button>
      </CardActions>
    </Card>
  )
}
