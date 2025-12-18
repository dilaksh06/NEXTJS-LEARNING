'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import {
  Box,
  Card,
  CardContent,
  TextField,
  Typography,
  Button,
  Divider
} from '@mui/material'
import { LoginPayload } from '@/app/types/user'
import { userService } from '@/app/services/auth.service'
import { useAuthStore } from '@/app/sotre/auth.store'
import { toast } from 'react-hot-toast'
import { useRouter } from 'next/navigation'

export default function Page() {
  const router = useRouter()

  const [formData, setFormData] = useState<LoginPayload>({
    email: '',
    password: '',
  })

  const [loading, setLoading] = useState(false)
  const login = useAuthStore((state) => state.login)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value,
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!formData.email || !formData.password) {
      toast.error('Email and password are required')
      return
    }

    try {
      setLoading(true)

      const response = await userService.login(formData)

      // 🔒 Defensive checks
      if (!response || !response.token || !response.user) {
        throw new Error('Invalid login response')
      }

      const { token, user, message } = response
      console.log(token, user, message)
      if (!user.id || !user.email) {
        throw new Error('Incomplete user data received')
      }

      // ✅ Store only after validation
      login({ token, user, message })

      toast.success(message || 'Login successful')

      router.push(
        user.role === 'admin'
          ? '/dashboard/admin'
          : '/dashboard/user'
      )


    } catch (err: unknown) {
      toast.error(
        err instanceof Error ? err.message : 'Invalid email or password'
      )
    } finally {
      setLoading(false)
    }
  }

  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'linear-gradient(135deg, #667eea, #764ba2)',
        p: 2
      }}
    >
      <Card sx={{ width: '100%', maxWidth: 420, borderRadius: 3 }}>
        <CardContent sx={{ p: 4 }}>
          <Typography variant="h5" fontWeight="bold" textAlign="center">
            Welcome Back
          </Typography>

          <Typography
            variant="body2"
            color="text.secondary"
            textAlign="center"
            sx={{ mb: 3 }}
          >
            Login to your account
          </Typography>

          <Box
            component="form"
            onSubmit={handleSubmit}
            sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}
          >
            <TextField
              label="Email"
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              fullWidth
              required
            />

            <TextField
              label="Password"
              name="password"
              type="password"
              value={formData.password}
              onChange={handleChange}
              fullWidth
              required
            />

            <Box sx={{ textAlign: 'right' }}>
              <Link href="/reset-password" style={{ fontSize: 14 }}>
                Forgot password?
              </Link>
            </Box>

            <Button
              type="submit"
              variant="contained"
              size="large"
              disabled={loading}
              sx={{
                py: 1.2,
                borderRadius: 2,
                textTransform: 'none',
                fontWeight: 'bold'
              }}
            >
              {loading ? 'Logging in...' : 'Login'}
            </Button>
          </Box>

          <Divider sx={{ my: 3 }} />

          <Typography variant="body2" textAlign="center">
            Don’t have an account?{' '}
            <Link href="/register" style={{ fontWeight: 600 }}>
              Create account
            </Link>
          </Typography>
        </CardContent>
      </Card>
    </Box>
  )
}
