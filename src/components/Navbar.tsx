import React, { useState } from 'react';
import { 
  AppBar, 
  Toolbar, 
  Box, 
  IconButton, 
  Menu, 
  MenuItem,
  ListItemIcon,
  Typography,
  useTheme,
  useMediaQuery
} from '@mui/material';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import MenuIcon from '@mui/icons-material/Menu';
import DashboardIcon from '@mui/icons-material/Dashboard';
import PeopleIcon from '@mui/icons-material/People';
import UserProfileDropdown from './userProfileDropDown';

const menuItems = [
  {
    text: 'Dashboard',
    icon: <DashboardIcon />,
    href: '/dashboard'
  },
  {
    text: 'Users',
    icon: <PeopleIcon />,
    href: '/users'
  }
];

const Navbar: React.FC = () => {
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const pathname = usePathname();

  const handleMenuClick = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  return (
    <AppBar 
      position="static" 
      sx={{ 
        backgroundColor: '#15162aff',
        boxShadow: '0 2px 4px rgba(42, 39, 39, 0.1)'
      }}
    >
      <Toolbar sx={{ justifyContent: 'space-between' }}>
        <Box sx={{ position: 'relative', width: 140, height: 40 }}>
          <Image
            src="/logo.png"
            alt="Company Logo"
            fill
            style={{ objectFit: 'contain' }}
            priority
          />
        </Box>
        
        {/* Desktop Navigation */}
        {!isMobile && (
          <Box sx={{ display: 'flex', gap: 2, mx: 4, flexGrow: 1 }}>
            {menuItems.map(({ text, href }) => (
              <Link 
                key={text} 
                href={href} 
                style={{ textDecoration: 'none' }}
              >
                <Typography
                  sx={{
                    color: 'white',
                    fontWeight: pathname === href ? 600 : 400,
                    px: 3,
                    py: 1.5,
                    borderRadius: 1,
                    backgroundColor: pathname === href ? 
                      'rgba(255, 255, 255, 0.1)' : 'transparent',
                    '&:hover': {
                      backgroundColor: 'rgba(255, 255, 255, 0.15)'
                    },
                    transition: 'all 0.2s ease-in-out'
                  }}
                >
                  {text}
                </Typography>
              </Link>
            ))}
          </Box>
        )}

        {/* Mobile Menu */}
        {isMobile && (
          <>
            <IconButton
              onClick={handleMenuClick}
              sx={{ 
                ml: 2,
                color: 'white',
                '&:hover': {
                  backgroundColor: 'rgba(255, 255, 255, 0.1)'
                }
              }}
            >
              <MenuIcon />
            </IconButton>
            <Menu
              anchorEl={anchorEl}
              open={Boolean(anchorEl)}
              onClose={handleMenuClose}
              PaperProps={{
                sx: {
                  width: 200,
                  mt: 1.5,
                  backgroundColor: '#15162aff',
                  color: 'white',
                  '& .MuiMenuItem-root': {
                    py: 1.5,
                    '&:hover': {
                      backgroundColor: 'rgba(255, 255, 255, 0.1)'
                    },
                    '&.Mui-selected': {
                      backgroundColor: 'rgba(255, 255, 255, 0.15)',
                      '&:hover': {
                        backgroundColor: 'rgba(255, 255, 255, 0.2)'
                      }
                    }
                  }
                }
              }}
            >
              {menuItems.map(({ text, icon, href }) => (
                <MenuItem 
                  key={text}
                  component={Link}
                  href={href}
                  onClick={handleMenuClose}
                  selected={pathname === href}
                  sx={{
                    color: 'white',
                    borderRadius: 1,
                    mx: 1,
                    width: 'calc(100% - 16px)',
                  }}
                >
                  <ListItemIcon sx={{ minWidth: 40, color: 'white' }}>
                    {icon}
                  </ListItemIcon>
                  <Typography>{text}</Typography>
                </MenuItem>
              ))}
            </Menu>
          </>
        )}

         <UserProfileDropdown />
      </Toolbar>
    </AppBar>
  );
};

export default Navbar;