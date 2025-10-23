'use client';

import React, { useState } from 'react';
import { Box, Button, Typography, Paper } from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import UserList from '@/components/userList';
import UserFormModal from '@/components/UserFormModal';
import { generateGUID } from '@/utils/guid';
import type { UserFormData } from '@/components/UserFormModal';

import { useDispatch } from 'react-redux';
import { createUser, updateUser } from '@/redux/slices/userSlice';
import { AppDispatch } from '@/redux/store';

interface User {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  licenseKey: string;
  numberOfLicenses: number;
  userType: 'Admin' | 'User';
  isActive: boolean;
}

const Users = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentUser, setCurrentUser] = useState<User | null>(null);

  const dispatch = useDispatch<AppDispatch>();

  const handleAddUser = () => {
    setCurrentUser(null);
    setIsModalOpen(true);
  };

  const handleEditUser = (user: User) => {
    setCurrentUser(user);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setCurrentUser(null);
  };

  const handleUserSubmit = async (data: UserFormData) => {
    try {
      if (currentUser) {
        // Edit mode
        await dispatch(updateUser({
          id: currentUser.id,
          userData: {
            firstName: data.firstName,
            lastName: data.lastName,
            numberOfLicenses: data.numberOfLicenses,
            userType: data.userType,
          }
        })).unwrap();
      } else {
        // Create mode
        await dispatch(createUser({
          ...data,
          licenseKey: generateGUID(),
        })).unwrap();
      }
      handleCloseModal();
    } catch (error) {
      console.error('Failed to save user:', error);
    }
  };

  return (
    <Box className="p-6">
      <Box className="flex justify-between items-center mb-6">
        <Typography variant="h4" sx={{ color: '#1a1a1a', fontWeight: 600 }}>
          Users Management
        </Typography>
        <Button
          variant="contained"
          startIcon={<AddIcon />}
          onClick={handleAddUser}
          sx={{ backgroundColor: '#15162aff', '&:hover': { backgroundColor: '#232540ff' } }}
        >
          Add New User
        </Button>
      </Box>

      <Paper elevation={0} sx={{ borderRadius: 2 }}>
        <UserList onEdit={handleEditUser} />
      </Paper>

      <UserFormModal
        open={isModalOpen}
        onClose={handleCloseModal}
        onSubmit={handleUserSubmit}
        initialData={currentUser ? {
          firstName: currentUser.firstName,
          lastName: currentUser.lastName,
          email: currentUser.email,
          numberOfLicenses: currentUser.numberOfLicenses,
          userType: currentUser.userType,
        } : undefined}
        isEdit={!!currentUser}
      />
    </Box>
  );
};

export default Users;
