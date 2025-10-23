import React from 'react';
import { Typography, Box, Paper } from '@mui/material';

const Dashboard: React.FC = () => {
  return (
    <Box className="p-8">
      <Typography 
        variant="h4" 
        gutterBottom
        sx={{ 
          color: '#1a1a1a',
          fontWeight: 600,
          mb: 3
        }}
      >
        Admin Dashboard
      </Typography>

      <Paper 
        elevation={0} 
        sx={{ 
          p: 4, 
          bgcolor: 'background.paper',
          borderRadius: 2
        }}
      >
        <Typography 
          variant="h6" 
          sx={{ 
            color: '#2a2a2a',
            fontWeight: 500,
            mb: 2
          }}
        >
          Welcome Back!
        </Typography>

        <Typography 
          variant="body1" 
          sx={{ 
            color: '#4a4a4a',
            lineHeight: 1.6
          }}
        >
          Welcome to the admin dashboard. Here you can manage users and view statistics.
        </Typography>
      </Paper>
    </Box>
  );
};

export default Dashboard;