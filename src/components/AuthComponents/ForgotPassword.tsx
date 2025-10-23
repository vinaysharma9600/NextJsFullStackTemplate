'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import {
  TextField,
  Button,
  Typography,
  Box,
  Alert,
  Paper
} from '@mui/material';
import { apiClient } from '@/lib/apiClient';

// ✅ Form validation schema
const forgotPasswordSchema = z.object({
  email: z
    .string()
    .min(1, 'Email is required')
    .max(100, 'Email too long')
    .email('Invalid email format')
    .trim(),
});

type ForgotPasswordFormData = z.infer<typeof forgotPasswordSchema>;

export default function ForgotPassword() {
  const [statusMessage, setStatusMessage] = useState('');
  const [error, setError] = useState('');
  const router = useRouter();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ForgotPasswordFormData>({
    resolver: zodResolver(forgotPasswordSchema),
    mode: 'onChange',
  });

  // ✅ Handle form submission
  const onSubmit = async (data: ForgotPasswordFormData) => {
    setError('');
    setStatusMessage('');

    try {
      const response = await apiClient<{ message: string }>('/api/forgot-password', {
        method: 'POST',
        body: JSON.stringify(data),
      });

      setStatusMessage(response.message || 'A password reset link has been sent to your email.');
    } catch (err: any) {
      if (err.status === 404) {
        setError('Email not found');
      } else if (err.message?.includes('NetworkError')) {
        setError('Network error. Please check your connection.');
      } else {
        setError(err.message || 'An unexpected error occurred.');
      }
    }
  };

  return (
    <Box className="flex flex-col items-center justify-center min-h-screen p-4">
      <Paper
        elevation={3}
        className="p-8 w-full max-w-4xl rounded-2xl shadow-lg"
      >
        {/* Header Section */}
        <div className="flex flex-col items-center mb-8">
          <div className="relative w-56 h-20 mb-8">
            <Image
              src="/logo.png"
              alt="test Technologies Logo"
              fill
              style={{ objectFit: 'contain' }}
              priority
            />
          </div>
          <Typography variant="h4" className="font-semibold text-gray-800 mb-2">
            Forgot Password
          </Typography>
          <Typography variant="body2" color="text.secondary" align="center">
            Enter your registered email address and we’ll send you a reset link.
          </Typography>
        </div>

        {/* Form Section */}
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          <div className="space-y-2">
            <Typography
              variant="subtitle2"
              className="text-gray-700 font-medium pl-1"
            >
              Email Address
            </Typography>
            <TextField
              {...register('email')}
              fullWidth
              required
              variant="outlined"
              placeholder="Enter your email address"
              error={!!errors.email}
              helperText={errors.email?.message}
              sx={{ '& .MuiOutlinedInput-root': { borderRadius: '12px' } }}
            />
          </div>

          {error && (
            <Alert severity="error" className="rounded-xl">
              {error}
            </Alert>
          )}

          {statusMessage && (
            <Alert severity="success" className="rounded-xl">
              {statusMessage}
            </Alert>
          )}

          <Button
            type="submit"
            variant="contained"
            color="primary"
            fullWidth
            size="large"
            disabled={isSubmitting}
            sx={{
              borderRadius: '12px',
              padding: '12px',
              fontSize: '1rem',
              textTransform: 'none',
              mt: 2,
            }}
          >
            {isSubmitting ? 'Sending reset link...' : 'Send Reset Link'}
          </Button>

          <div className="flex justify-center mt-4">
            <Button
              color="secondary"
              onClick={() => router.push('/login')}
              className="text-sm font-medium"
              sx={{ textTransform: 'none' }}
            >
              Back to Login
            </Button>
          </div>
        </form>
      </Paper>
    </Box>
  );
}
