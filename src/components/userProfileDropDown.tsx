'use client';
import React from 'react';
//@ts-ignore
import Cookies from 'js-cookie'; // ✅ Import js-cookie
import { 
  Menu, 
  MenuItem, 
  IconButton, 
  Avatar,
  ListItemIcon,
  Divider,
  Box,
  Typography
} from '@mui/material';
import { 
  AccountCircle as AccountCircleIcon,
  Logout as LogoutIcon
} from '@mui/icons-material';
import { useRouter } from 'next/navigation';

const UserProfileDropdown = () => {
  const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);
  const router = useRouter();

  const handleClick = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleLogout = () => {
    // ✅ Clear authentication cookies
    Cookies.remove('admin_jwt', { path: '/' });
    Cookies.remove('user_role', { path: '/' });

    // ✅ Optionally clear other app state if needed
    sessionStorage.clear();

    // ✅ Redirect to login page
    router.push('/login');

    // ✅ Close dropdown
    handleClose();
  };

  return (
    <Box>
      <IconButton
        onClick={handleClick}
        size="large"
        sx={{
          ml: 2,
          '&:hover': {
            backgroundColor: 'rgba(0,0,0,0.04)'
          }
        }}
      >
        <Avatar 
          sx={{ 
            width: 40, 
            height: 40,
            backgroundColor: 'primary.main'
          }}
        >
          <AccountCircleIcon />
        </Avatar>
      </IconButton>
      
      <Menu
        anchorEl={anchorEl}
        open={Boolean(anchorEl)}
        onClose={handleClose}
        PaperProps={{
          sx: {
            width: 220,
            maxWidth: '100%',
            mt: 1.5,
            '& .MuiMenuItem-root': {
              px: 2,
              py: 1,
              borderRadius: 1,
              margin: '2px 8px',
            },
          },
        }}
        transformOrigin={{ horizontal: 'right', vertical: 'top' }}
        anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
      >
        <Box sx={{ px: 2, py: 1.5 }}>
          <Typography variant="subtitle1" noWrap>
            Admin User
          </Typography>
          <Typography variant="body2" color="text.secondary" noWrap>
            admin@example.com
          </Typography>
        </Box>
        
        <Divider sx={{ my: 1 }} />
        
        <MenuItem onClick={handleLogout} sx={{ color: 'error.main' }}>
          <ListItemIcon>
            <LogoutIcon fontSize="small" color="error" />
          </ListItemIcon>
          Logout
        </MenuItem>
      </Menu>
    </Box>
  );
};

export default UserProfileDropdown;
