import { FC } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
  List, 
  ListItem, 
  ListItemIcon, 
  ListItemText,
  ListItemButton 
} from '@mui/material';
import DashboardIcon from '@mui/icons-material/Dashboard';
import PeopleIcon from '@mui/icons-material/People';

const SidebarMenu: FC = () => {
  const pathname = usePathname();

  const menuItems = [
    {
      text: 'Dashboard',
      icon: <DashboardIcon />,
      href: '/admin/dashboard'
    },
    {
      text: 'Users',
      icon: <PeopleIcon />,
      href: '/admin/users'
    }
  ];

  return (
    <List component="nav" sx={{ width: '100%', py: 2 }}>
      {menuItems.map(({ text, icon, href }) => (
        <ListItem key={text} disablePadding>
          <ListItemButton
            component={Link}
            href={href}
            selected={pathname === href}
            sx={{
              '&.Mui-selected': {
                bgcolor: 'rgba(255, 255, 255, 0.08)',
              },
              '&:hover': {
                bgcolor: 'rgba(255, 255, 255, 0.12)',
              },
              color: 'white',
              py: 1.5,
            }}
          >
            <ListItemIcon sx={{ minWidth: 40, color: 'white' }}>
              {icon}
            </ListItemIcon>
            <ListItemText 
              primary={text}
              primaryTypographyProps={{
                sx: { color: 'white' }
              }}
            />
          </ListItemButton>
        </ListItem>
      ))}
    </List>
  );
};

export default SidebarMenu;