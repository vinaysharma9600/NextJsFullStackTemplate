'use client';

import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { DataGrid, GridColDef } from '@mui/x-data-grid';
import { IconButton, Tooltip, Box, Switch } from '@mui/material';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import Swal from 'sweetalert2';
import { 
  fetchUsers, 
  toggleUserStatus, 
  deleteUserById,
  type User, 
  setCurrentPage
} from '@/redux/slices/userSlice';
import type { RootState, AppDispatch } from '@/redux/store';

interface UserListProps {
  onEdit: (user: User) => void;
}

const UserList: React.FC<UserListProps> = ({ onEdit }) => {
  const dispatch = useDispatch<AppDispatch>();
  const { users, loading, total, currentPage, pageSize } = useSelector((state: RootState) => state.users);

  const [paginationModel, setPaginationModel] = useState({
    page: currentPage - 1,
    pageSize,
  });

  useEffect(() => {
    dispatch(fetchUsers({ page: paginationModel.page + 1, limit: paginationModel.pageSize }));
  }, [dispatch, paginationModel]);

 const handleToggleActive = async (id: string, isActive: boolean) => {
  const actionText = isActive ? 'deactivate' : 'activate';
  const actionTextCapitalized = isActive ? 'Deactivate' : 'Activate';

  const result = await Swal.fire({
    title: `Are you sure you want to ${actionText} this user?`,
    text: `This action will ${actionText} the user's account.`,
    icon: 'warning',
    showCancelButton: true,
    confirmButtonColor: isActive ? '#d33' : '#3085d6',
    cancelButtonColor: '#6c757d',
    confirmButtonText: `Yes, ${actionText}!`,
    cancelButtonText: 'Cancel',
  });

  if (!result.isConfirmed) return;

  try {
    await dispatch(toggleUserStatus(id)).unwrap();
    dispatch(fetchUsers({ page: paginationModel.page + 1, limit: paginationModel.pageSize }));

    Swal.fire({
      title: `${actionTextCapitalized}d!`,
      text: `The user has been successfully ${actionText}d.`,
      icon: 'success',
      confirmButtonColor: '#3085d6',
    });
  } catch (error) {
    console.error('Failed to toggle user status:', error);
    Swal.fire({
      title: 'Error!',
      text: `Failed to ${actionText} the user. Please try again.`,
      icon: 'error',
      confirmButtonColor: '#d33',
    });
  }
};


  const handleDelete = async (id: string) => {
    const result = await Swal.fire({
      title: 'Are you sure?',
      text: 'You want to delete this user?',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#d33',
      cancelButtonColor: '#3085d6',
      confirmButtonText: 'Yes, delete it!',
      cancelButtonText: 'Cancel',
    });

    if (!result.isConfirmed) return;

    try {
      await dispatch(deleteUserById(id)).unwrap();

      // Handle pagination after deletion
      const isLastItem = users.length === 1;
      const isLastPage = Math.ceil(total / pageSize) === currentPage;
      const hasMorePages = currentPage > 1;

      if (isLastItem && hasMorePages && !isLastPage) {
        dispatch(setCurrentPage(currentPage - 1));
      } else {
        dispatch(fetchUsers({ page: paginationModel.page + 1, limit: paginationModel.pageSize }));
      }

      Swal.fire('Deleted!', 'The user has been deleted.', 'success');
    } catch (error) {
      console.error('Failed to delete user:', error);
      Swal.fire('Error', 'Failed to delete user. Please try again.', 'error');
    }
  };

  const columns: GridColDef[] = [
    { field: 'firstName', headerName: 'First Name', flex: 1, minWidth: 130 },
    { field: 'lastName', headerName: 'Last Name', flex: 1, minWidth: 130 },
    { field: 'email', headerName: 'Email', flex: 1.5, minWidth: 200 },
    { field: 'licenseKey', headerName: 'License Key', flex: 1.5, minWidth: 200 },
    { field: 'numberOfLicenses', headerName: 'No. of Licenses', flex: 1.5, minWidth: 200 },
    { field: 'availableLicenses', headerName: 'Available Licenses', flex: 1.5, minWidth: 200 },
    {
      field: 'isActive',
      headerName: 'Status',
      width: 120,
      renderCell: (params) => (
        <Switch
          checked={params.row.isActive}
          onChange={() => handleToggleActive(params.row.id,params.row.isActive)}
          color="primary"
        />
      ),
    },
    {
      field: 'actions',
      headerName: 'Actions',
      width: 120,
      sortable: false,
      renderCell: (params) => (
        <Box>
          <Tooltip title="Edit">
            <IconButton onClick={() => onEdit(params.row as User)} size="small">
              <EditIcon fontSize="small" />
            </IconButton>
          </Tooltip>
          <Tooltip title="Delete">
            <IconButton onClick={() => handleDelete(params.row.id)} size="small" color="error">
              <DeleteIcon fontSize="small" />
            </IconButton>
          </Tooltip>
        </Box>
      ),
    },
  ];

  return (
    <DataGrid
      rows={users}
      columns={columns}
      paginationModel={paginationModel}
      onPaginationModelChange={setPaginationModel}
      pageSizeOptions={[10, 25, 50]}
      checkboxSelection
      disableRowSelectionOnClick
      loading={loading}
      autoHeight
    />
  );
};

export default UserList;
