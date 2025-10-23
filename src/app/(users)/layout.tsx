'use client';
import Navbar from '@/components/Navbar';
import SidebarMenu from '@/components/Sidebarmenu';
import { Box, ThemeProvider, createTheme } from '@mui/material';
import { ReactNode } from 'react';

import { Provider } from 'react-redux';
import { store } from '@/redux/store';
import UserNavbar from '@/components/userNavbar';

// Create theme with dark blue sidebar
const theme = createTheme({
  palette: {
    primary: {
      main: '#232540ff', // dark blue
    },
    background: {
      default: '#ffffff',
      paper: '#ffffff',
    },
  },
});

export default function UserLayout({ children }: { children: ReactNode }) {
  return (
    <ThemeProvider theme={theme}>
      <Box className="min-h-screen flex flex-col">
        <UserNavbar />
        <Box className="flex flex-grow">
          
          
          {/* Main Content - 80% width */}
          <Box 
            component="main" 
            sx={{
              flexGrow: 1,
              backgroundColor: 'background.paper',
              p: 3,
              width: '100%',
              overflowY: 'auto',
              height: 'calc(100vh - 64px)', // Adjust based on your navbar height
            }}
          >
            <Provider store={store}>{children}</Provider>;
          </Box>
        </Box>
      </Box>
    </ThemeProvider>
  );
}