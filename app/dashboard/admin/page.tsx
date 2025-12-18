'use client'

import React, { useState } from 'react'
import { Product } from '@/app/types/product'
import { productService } from '@/app/services/product.service'
import {
  Box,
  Card,
  CardContent,
  TextField,
  Typography,
  Button,
  FormControlLabel,
  Switch
} from '@mui/material'
import toast from 'react-hot-toast'

export default function Page() {
  const [formData, setFormData] = useState<Product>({
    title: '',
    price: 0,
    description: '',
    published: true
  })

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target

    setFormData(prev => ({
      ...prev,
      [name]: name === 'price' ? Number(value) : value
    }))
  }

  const handleToggle = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData(prev => ({
      ...prev,
      published: e.target.checked
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    // ✅ Correct validation
    if (!formData.title || !formData.description || formData.price <= 0) {
      toast.error('All fields are required')
      return
    }

    try {
      await productService.addProduct(formData)
      toast.success('Product added successfully')

      // optional: reset form
      setFormData({
        title: '',
        price: 0,
        description: '',
        published: true
      })
    } catch (error: any) {
  const message =
    error?.response?.data?.message || 'Failed to add product'

  toast.error(message)
}

  }

  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: '#f5f7fb',
        p: 2
      }}
    >
      <Card sx={{ width: '100%', maxWidth: 500, borderRadius: 3 }}>
        <CardContent sx={{ p: 4 }}>
          <Typography variant="h5" fontWeight="bold" mb={1}>
            Add Product
          </Typography>

          <Typography variant="body2" color="text.secondary" mb={3}>
            Create a new product for the store
          </Typography>

          {/* ✅ Proper form element */}
          <Box
            component="form"
            onSubmit={handleSubmit}
            sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}
          >
            <TextField
              label="Title"
              name="title"
              value={formData.title}
              onChange={handleChange}
              fullWidth
              
            />

            <TextField
              label="Price"
              name="price"
              type="number"
              value={formData.price}
              onChange={handleChange}
              fullWidth
              
              inputProps={{ min: 0 }}
            />

            <TextField
              label="Description"
              name="description"
              value={formData.description}
              onChange={handleChange}
              multiline
              rows={4}
              fullWidth
              
            />

            <FormControlLabel
              control={
                <Switch
                  checked={formData.published}
                  onChange={handleToggle}
                />
              }
              label="Published"
            />

            <Button
              type="submit"
              variant="contained"
              size="large"
              sx={{
                mt: 2,
                py: 1.2,
                borderRadius: 2,
                textTransform: 'none',
                fontWeight: 'bold'
              }}
            >
              Add Product
            </Button>
          </Box>
        </CardContent>
      </Card>
    </Box>
  )
}
