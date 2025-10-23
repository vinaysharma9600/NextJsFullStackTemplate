'use client';

import React from 'react';
import { useForm, Controller, SubmitHandler } from 'react-hook-form';
import {
  Modal,
  TextField,
  Button,
  Typography,
  Box,
  Paper,
  IconButton,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  FormHelperText,
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';

export interface UserFormData {
  firstName: string;
  lastName: string;
  email: string;
  password?: string;
  numberOfLicenses: number;
  userType: 'Admin' | 'User';
}

interface UserFormProps {
  open: boolean;
  onClose: () => void;
  onSubmit: (data: UserFormData) => void;
  initialData?: Partial<UserFormData>;
  isEdit?: boolean;
}

// Default values
const DEFAULT_VALUES: UserFormData = {
  firstName: '',
  lastName: '',
  email: '',
  password: '',
  numberOfLicenses: 1,
  userType: 'User',
};

const UserFormModal: React.FC<UserFormProps> = ({
  open,
  onClose,
  onSubmit,
  initialData,
  isEdit = false,
}) => {
  const {
    control,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<UserFormData>({
    defaultValues: { ...DEFAULT_VALUES, ...initialData },
  });

  React.useEffect(() => {
    if (open) {
      reset({ ...DEFAULT_VALUES, ...initialData });
    }
  }, [open, initialData, reset]);

  const handleFormSubmit: SubmitHandler<UserFormData> = async (data) => {
    try {
      await onSubmit(data);
      reset(DEFAULT_VALUES);
      onClose();
    } catch (error) {
      console.error('Form submission error:', error);
    }
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}
    >
      <Paper sx={{ width: '100%', maxWidth: 500, maxHeight: '90vh', overflow: 'auto', p: 3, position: 'relative' }}>
        <IconButton sx={{ position: 'absolute', right: 8, top: 8 }} onClick={onClose}>
          <CloseIcon />
        </IconButton>

        <Typography variant="h6" sx={{ mb: 3 }}>
          {isEdit ? 'Edit User' : 'Add New User'}
        </Typography>

        <form onSubmit={handleSubmit(handleFormSubmit)} noValidate>
          <Box sx={{ display: 'grid', gap: 2 }}>
            {/* First Name */}
            <Controller
              name="firstName"
              control={control}
              rules={{
                required: 'First Name is required',
                maxLength: { value: 50, message: 'Maximum 50 characters allowed' },
                pattern: { value: /^[a-zA-Z\s]*$/, message: 'Only letters and spaces allowed' },
              }}
              render={({ field }) => (
                <TextField
                  {...field}
                  label="First Name"
                  fullWidth
                  InputLabelProps={{ shrink: true }}
                  error={!!errors.firstName}
                  helperText={errors.firstName?.message}
                />
              )}
            />

            {/* Last Name */}
            <Controller
              name="lastName"
              control={control}
              rules={{
                required: 'Last Name is required',
                maxLength: { value: 50, message: 'Maximum 50 characters allowed' },
                pattern: { value: /^[a-zA-Z\s]*$/, message: 'Only letters and spaces allowed' },
              }}
              render={({ field }) => (
                <TextField
                  {...field}
                  label="Last Name"
                  fullWidth
                  InputLabelProps={{ shrink: true }}
                  error={!!errors.lastName}
                  helperText={errors.lastName?.message}
                />
              )}
            />

            {/* Email */}
            <Controller
              name="email"
              control={control}
              rules={{
                required: 'Email is required',
                maxLength: { value: 100, message: 'Maximum 100 characters allowed' },
                pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: 'Invalid email format' },
              }}
              render={({ field }) => (
                <TextField
                  {...field}
                  label="Email"
                  fullWidth
                  InputLabelProps={{ shrink: true }}
                  error={!!errors.email}
                  helperText={errors.email?.message}
                  disabled={isEdit}
                />
              )}
            />

            {/* Password */}
            {!isEdit && (
              <Controller
                name="password"
                control={control}
                rules={{
                  required: 'Password is required',
                  minLength: { value: 8, message: 'Minimum 8 characters' },
                  maxLength: { value: 50, message: 'Maximum 50 characters' },
                  pattern: {
                    value: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/,
                    message: 'Password must contain uppercase, lowercase & number',
                  },
                }}
                render={({ field }) => (
                  <TextField
                    {...field}
                    label="Password"
                    type="password"
                    fullWidth
                    InputLabelProps={{ shrink: true }}
                    error={!!errors.password}
                    helperText={errors.password?.message}
                  />
                )}
              />
            )}

            {/* Number of Licenses */}
            <Controller
              name="numberOfLicenses"
              control={control}
              rules={{
                required: 'Number of licenses is required',
                min: { value: 1, message: 'At least one license required' },
                max: { value: 1000, message: 'Maximum 1000 licenses allowed' },
              }}
              render={({ field }) => (
                <TextField
                  {...field}
                  type="number"
                  label="Number of Licenses"
                  fullWidth
                  InputLabelProps={{ shrink: true }}
                  error={!!errors.numberOfLicenses}
                  helperText={errors.numberOfLicenses?.message}
                  inputProps={{ min: 1, max: 1000 }}
                />
              )}
            />

            {/* User Type */}
            <Controller
              name="userType"
              control={control}
              defaultValue={DEFAULT_VALUES.userType}
              rules={{ required: 'User type is required' }}
              render={({ field }) => (
                <FormControl fullWidth error={!!errors.userType}>
                  <InputLabel id="user-type-label">User Type</InputLabel>
                  <Select {...field} labelId="user-type-label" label="User Type">
                    <MenuItem value="User">User</MenuItem>
                    <MenuItem value="Admin">Admin</MenuItem>
                  </Select>
                  {errors.userType && <FormHelperText>{errors.userType.message}</FormHelperText>}
                </FormControl>
              )}
            />

            {/* Buttons */}
            <Box sx={{ display: 'flex', gap: 2, mt: 2 }}>
              <Button onClick={onClose} fullWidth variant="outlined">
                Cancel
              </Button>
              <Button type="submit" variant="contained" fullWidth disabled={isSubmitting}>
                {isSubmitting ? 'Saving...' : isEdit ? 'Update' : 'Create'}
              </Button>
            </Box>
          </Box>
        </form>
      </Paper>
    </Modal>
  );
};

export default UserFormModal;
