'use client';

import React, { useEffect, useState } from 'react';
import {
  Box,
  Typography,
  Paper,
  Grid,
  Card,
  CardContent,
  CircularProgress,
} from '@mui/material';
import { secureFetch } from '@/utils/apiHelper';

interface User {
  firstName: string;
  lastName: string;
  email: string;
  licenseKey: string;
  numberOfLicenses: number;
  isActive: boolean;
  userType: 'Admin' | 'User';
}

export default function UserDashboard() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const data = await secureFetch<User>('/api/me', {
          method: 'GET',
        });
        setUser(data);
      } catch (err: any) {
        setError(err.message || 'Failed to fetch user data');
      } finally {
        setLoading(false);
      }
    };
    fetchUser();
  }, []);

  if (loading) {
    return (
      <Box className="flex justify-center items-center h-[80vh]">
        <CircularProgress />
      </Box>
    );
  }

  if (error) {
    return (
      <Box className="p-6 text-center">
        <Typography variant="h6" color="error">
          {error}
        </Typography>
      </Box>
    );
  }

  if (!user) {
    return (
      <Box className="p-6 text-center">
        <Typography variant="h6" color="text.secondary">
          No user data found.
        </Typography>
      </Box>
    );
  }

  return (
    <Box className="p-6">
      <Typography
        variant="h4"
        gutterBottom
        sx={{ color: '#1a1a1a', fontWeight: 600, mb: 3 }}
      >
        Welcome, {user.firstName}!
      </Typography>

      <Grid container spacing={3}>
        {/* License Info */}
        <Grid>
          <Paper elevation={0} sx={{ p: 3, borderRadius: 2 }}>
            <Typography variant="h6" gutterBottom>
              License Information
            </Typography>
            <Card sx={{ mb: 2 }}>
              <CardContent>
                <Typography color="textSecondary" gutterBottom>
                  License Key
                </Typography>
                <Typography variant="h5">
                  {user.licenseKey || 'N/A'}
                </Typography>
              </CardContent>
            </Card>
            <Card>
              <CardContent>
                <Typography color="textSecondary" gutterBottom>
                  Available Licenses
                </Typography>
                <Typography variant="h5">
                  {user.numberOfLicenses ?? 0}
                </Typography>
              </CardContent>
            </Card>
          </Paper>
        </Grid>

        {/* Account Info */}
        <Grid>
          <Paper elevation={0} sx={{ p: 3, borderRadius: 2 }}>
            <Typography variant="h6" gutterBottom>
              Account Details
            </Typography>
            <Box sx={{ mt: 2 }}>
              <Typography variant="body1" gutterBottom>
                <strong>Name:</strong> {user.firstName} {user.lastName}
              </Typography>
              <Typography variant="body1" gutterBottom>
                <strong>Email:</strong> {user.email}
              </Typography>
              <Typography variant="body1">
                <strong>Status:</strong>{' '}
                <span style={{ color: user.isActive ? 'green' : 'red' }}>
                  {user.isActive ? 'Active' : 'Inactive'}
                </span>
              </Typography>
            </Box>
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );
}
