'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
//@ts-ignore
import Cookies from 'js-cookie';
import {
  TextField,
  Button,
  Typography,
  Box,
  Alert,
  Paper,
  InputAdornment,
  IconButton
} from '@mui/material';
import { Visibility, VisibilityOff } from '@mui/icons-material';
import { apiClient } from '@/lib/apiClient';
import { verifyToken } from '@/lib/jwt';

// Form validation schema
const loginSchema = z.object({
  email: z.string().min(1, 'Email is required').max(100).email('Invalid email format').trim(),
  password: z.string()
    .min(6, 'Password must be at least 6 characters')
    .max(50, 'Password must not exceed 50 characters')
    .regex(/^\S*$/, 'Password cannot contain spaces'),
});

type LoginFormData = z.infer<typeof loginSchema>;

const ERROR_MESSAGES = {
  INVALID_CREDENTIALS: 'Invalid email or password',
  UNAUTHORIZED: 'You do not have permission to access this area',
  SERVER_ERROR: 'Unable to connect to server',
  NETWORK_ERROR: 'Network error. Please check your connection',
} as const;

export default function AdminLoginPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const router = useRouter();


  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    mode: 'onChange'
  });

  const onSubmit = async (data: LoginFormData) => {
     setError('');
  try {
    const response = await apiClient<{ token: string; user: any }>('/api/login', {
      method: 'POST',
      body: JSON.stringify(data),
    });

    // Store JWT and role in cookies
    Cookies.set('admin_jwt', response.token);
    Cookies.set('userType', response.user.userType);

    // Redirect based on user type
    if (response.user.userType === 'Admin') {
      router.push('/dashboard');
    } else if (response.user.userType === 'User') {
      router.push('/user-dashboard');
    } else {
      setError('Invalid user type');
      Cookies.remove('admin_jwt');
      Cookies.remove('userType');
    }
  } catch (err: any) {
      if (err.status === 401) {
        setError(ERROR_MESSAGES.INVALID_CREDENTIALS);
      } else if (err.status === 403) {
        setError(ERROR_MESSAGES.UNAUTHORIZED);
      } else if (err.message?.includes('NetworkError')) {
        setError(ERROR_MESSAGES.NETWORK_ERROR);
      } else {
        setError(err.message || 'An error occurred during login');
      }
    }
  };

  return (
    <Box className="flex flex-col items-center justify-center min-h-screen p-4">
      <Paper elevation={3} className="p-8 w-full max-w-4xl rounded-2xl shadow-lg">
        <div className="flex flex-col items-center mb-8">
          <div className="relative w-56 h-20 mb-8">
            <Image src="/logo.png" alt="test Technologies Logo" fill style={{ objectFit: 'contain' }} priority />
          </div>
          <Typography variant="h4" className="font-semibold text-gray-800 mb-2">
            Login
          </Typography>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          <div className="space-y-2">
            <Typography variant="subtitle2" className="text-gray-700 font-medium pl-1">Email Address</Typography>
            <TextField
              {...register("email")}
              fullWidth
              required
              variant="outlined"
              placeholder="Enter your email address"
              error={!!errors.email}
              helperText={errors.email?.message}
              sx={{ "& .MuiOutlinedInput-root": { borderRadius: "12px" } }}
            />
          </div>
          <div className="space-y-2">
            <Typography variant="subtitle2" className="text-gray-700 font-medium pl-1">Password</Typography>
            <TextField
              {...register("password")}
              type={showPassword ? "text" : "password"}
              fullWidth
              required
              variant="outlined"
              placeholder="Enter your password"
              error={!!errors.password}
              helperText={errors.password?.message}
              sx={{ "& .MuiOutlinedInput-root": { borderRadius: "12px" } }}
              InputProps={{
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton
                      onClick={() => setShowPassword(!showPassword)}
                      edge="end"
                      aria-label={showPassword ? "hide password" : "show password"}
                    >
                      {showPassword ? <VisibilityOff /> : <Visibility />}
                    </IconButton>
                  </InputAdornment>
                ),
              }}
            />
          </div>
          {error && <Alert severity="error" className="rounded-xl" sx={{ borderRadius: "12px" }}>{error}</Alert>}
          <Button
            type="submit"
            variant="contained"
            color="primary"
            fullWidth
            size="large"
            disabled={isSubmitting}
            className="mt-8"
            sx={{ borderRadius: "12px", padding: "12px", fontSize: "1rem", textTransform: "none" }}
          >
            {isSubmitting ? "Signing in..." : "Sign In"}
          </Button>
          <div className="flex justify-center mt-4">
            <Button
              color="secondary"
              onClick={() => router.push("/forgot-password")}
              className="text-sm font-medium"
              sx={{ textTransform: "none" }}
            >
              Forgot Password?
            </Button>
          </div>
        </form>
      </Paper>
    </Box>
  );
}
