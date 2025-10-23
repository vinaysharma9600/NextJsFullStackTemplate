'use client';
import { useState, useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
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
  Paper,
  InputAdornment,
  IconButton,
} from '@mui/material';
import { Visibility, VisibilityOff } from '@mui/icons-material';
import { apiClient } from '@/lib/apiClient';

// ✅ Validation Schema
const resetPasswordSchema = z
  .object({
    newPassword: z
      .string()
      .min(6, 'Password must be at least 6 characters')
      .max(50, 'Password must not exceed 50 characters')
      .regex(/^\S*$/, 'Password cannot contain spaces'),
    confirmPassword: z.string().min(1, 'Please confirm your password'),
  })
  .refine((data) => data.newPassword === data.confirmPassword, {
    message: 'Passwords do not match',
    path: ['confirmPassword'],
  });

type ResetPasswordFormData = z.infer<typeof resetPasswordSchema>;

export default function ResetPassword() {
  const router = useRouter();
  const searchParams = useSearchParams();
  //@ts-ignore
  const token = searchParams.get('token');

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [isTokenValid, setIsTokenValid] = useState(false);
  const [tokenChecked, setTokenChecked] = useState(false); // To wait for token check

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ResetPasswordFormData>({
    resolver: zodResolver(resetPasswordSchema),
    mode: 'onChange',
  });

  // ✅ Verify token on page load
  useEffect(() => {
    if (!token) {
      setError('Invalid or missing reset token.');
      setIsTokenValid(false);
      setTokenChecked(true);
      return;
    }

    const verifyToken = async () => {
      try {
        const res : any = await apiClient(`/api/verifyToken?token=${token}`);
        if (res.success) {
          setIsTokenValid(true);
          setError('');
        } else {
          setError(res.message || 'Invalid or expired reset token.');
          setIsTokenValid(false);
        }
      } catch {
        setError('Failed to verify reset token.');
        setIsTokenValid(false);
      } finally {
        setTokenChecked(true);
      }
    };

    verifyToken();
  }, [token]);

  const onSubmit = async (data: ResetPasswordFormData) => {
    if (!token) return;

    setError('');
    setSuccess('');

    try {
      const response = await apiClient<{ message: string }>('/api/reset-password', {
        method: 'POST',
        body: JSON.stringify({
          token,
          newPassword: data.newPassword,
        }),
      });

      setSuccess(response.message || 'Password reset successfully.');
      setTimeout(() => router.push('/login'), 2000);
    } catch (err: any) {
      if (err.status === 400) {
        setError('Invalid or expired token.');
      } else if (err.message?.includes('NetworkError')) {
        setError('Network error. Please check your connection.');
      } else {
        setError(err.message || 'An unexpected error occurred.');
      }
    }
  };

  // ✅ Show token expired message if invalid
  if (tokenChecked && !isTokenValid) {
    return (
      <Box className="flex flex-col items-center justify-center min-h-screen p-4">
        <Paper className="p-8 w-full max-w-4xl rounded-2xl shadow-lg text-center">
          <div className="flex flex-col items-center mb-8">
            <div className="relative w-56 h-20 mb-8">
              <Image
                src="/logo.png"
                alt="Logo"
                fill
                style={{ objectFit: 'contain' }}
                priority
              />
            </div>
            <Typography variant="h4" className="font-semibold text-gray-800 mb-2">
              Token Expired
            </Typography>
            <Typography variant="body2" color="text.secondary" align="center" mb={4}>
              Your password reset link is invalid or has expired. Please request a new password reset.
            </Typography>
            <Button
              variant="contained"
              color="primary"
              onClick={() => router.push('/forgot-password')}
              sx={{ borderRadius: '12px', padding: '12px', fontSize: '1rem', textTransform: 'none' }}
            >
              Request New Reset Link
            </Button>
          </div>
        </Paper>
      </Box>
    );
  }

  return (
    <Box className="flex flex-col items-center justify-center min-h-screen p-4">
      <Paper elevation={3} className="p-8 w-full max-w-4xl rounded-2xl shadow-lg">
        {/* Header */}
        <div className="flex flex-col items-center mb-8">
          <div className="relative w-56 h-20 mb-8">
            <Image src="/logo.png" alt="Logo" fill style={{ objectFit: 'contain' }} priority />
          </div>
          <Typography variant="h4" className="font-semibold text-gray-800 mb-2">
            Reset Password
          </Typography>
          <Typography variant="body2" color="text.secondary" align="center">
            Please enter your new password below.
          </Typography>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          {/* New Password */}
          <div className="space-y-2">
            <Typography variant="subtitle2" className="text-gray-700 font-medium pl-1">
              New Password
            </Typography>
            <TextField
              {...register('newPassword')}
              type={showPassword ? 'text' : 'password'}
              fullWidth
              required
              disabled={!isTokenValid}
              variant="outlined"
              placeholder="Enter new password"
              error={!!errors.newPassword}
              helperText={errors.newPassword?.message}
              sx={{ '& .MuiOutlinedInput-root': { borderRadius: '12px' } }}
              InputProps={{
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton
                      onClick={() => setShowPassword(!showPassword)}
                      edge="end"
                      aria-label={showPassword ? 'hide password' : 'show password'}
                    >
                      {showPassword ? <VisibilityOff /> : <Visibility />}
                    </IconButton>
                  </InputAdornment>
                ),
              }}
            />
          </div>

          {/* Confirm Password */}
          <div className="space-y-2">
            <Typography variant="subtitle2" className="text-gray-700 font-medium pl-1">
              Confirm Password
            </Typography>
            <TextField
              {...register('confirmPassword')}
              type={showConfirmPassword ? 'text' : 'password'}
              fullWidth
              required
              disabled={!isTokenValid}
              variant="outlined"
              placeholder="Confirm your new password"
              error={!!errors.confirmPassword}
              helperText={errors.confirmPassword?.message}
              sx={{ '& .MuiOutlinedInput-root': { borderRadius: '12px' } }}
              InputProps={{
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton
                      onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                      edge="end"
                      aria-label={showConfirmPassword ? 'hide password' : 'show password'}
                    >
                      {showConfirmPassword ? <VisibilityOff /> : <Visibility />}
                    </IconButton>
                  </InputAdornment>
                ),
              }}
            />
          </div>

          {/* Alerts */}
          {error && <Alert severity="error" className="rounded-xl">{error}</Alert>}
          {success && <Alert severity="success" className="rounded-xl">{success}</Alert>}

          {/* Submit */}
          <Button
            type="submit"
            variant="contained"
            color="primary"
            fullWidth
            size="large"
            disabled={isSubmitting || !isTokenValid}
            sx={{ borderRadius: '12px', padding: '12px', fontSize: '1rem', textTransform: 'none' }}
          >
            {isSubmitting ? 'Resetting Password...' : 'Reset Password'}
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
