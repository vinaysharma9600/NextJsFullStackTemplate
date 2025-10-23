import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { secureFetch } from '@/utils/apiHelper';

// Types
export interface User {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  licenseKey: string;
  numberOfLicenses: number;
  userType: 'Admin' | 'User';
  isActive: boolean;
}

interface UsersState {
  users: User[];
  total: number;
  currentPage: number;
  pageSize: number;
  loading: boolean;
  error: string | null;
}

const initialState: UsersState = {
  users: [],
  total: 0,
  currentPage: 1,
  pageSize: 10,
  loading: false,
  error: null,
};

interface FetchUsersParams {
  page: number;
  limit: number;
}

// ✅ Fetch Users
export const fetchUsers = createAsyncThunk<
  { users: User[]; total: number },
  FetchUsersParams
>('users/fetchUsers', async ({ page, limit }) => {
  const data = await secureFetch<{ users: any[]; total: number }>(
    `/api/users?page=${page}&limit=${limit}`,
    { method: 'GET' }
  );
  return {
    users: data.users.map((u: any) => ({ ...u, id: u._id })),
    total: data.total,
  };
});

// ✅ Toggle User Active Status
export const toggleUserStatus = createAsyncThunk('users/toggleStatus', async (userId: string) => {
  const user = await secureFetch<any>(`/api/users/${userId}`, { method: 'PATCH' });
  return { ...user, id: user._id };
});

// ✅ Delete User
export const deleteUserById = createAsyncThunk('users/deleteUser', async (userId: string) => {
  await secureFetch(`/api/users/${userId}`, { method: 'DELETE' });
  return userId;
});

// ✅ Create User
export const createUser = createAsyncThunk('users/createUser', async (userData: Partial<User>) => {
  const user = await secureFetch<any>(`/api/users`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(userData),
  });
  return { ...user, id: user._id };
});

// ✅ Update User
export const updateUser = createAsyncThunk(
  'users/updateUser',
  async ({ id, userData }: { id: string; userData: Partial<User> }) => {
    const user = await secureFetch<any>(`/api/users/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(userData),
    });
    return { ...user, id: user._id };
  }
);

const usersSlice = createSlice({
  name: 'users',
  initialState,
   reducers: {
    setCurrentPage: (state, action: PayloadAction<number>) => {
      state.currentPage = action.payload;
    },
    setPageSize: (state, action: PayloadAction<number>) => {
      state.pageSize = action.payload;
      state.currentPage = 1; // Reset to first page when changing page size
    },
    clearError: (state) => {
      state.error = null;
    }
  },
  extraReducers: (builder) => {
    builder
      // Fetch Users
      .addCase(fetchUsers.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchUsers.fulfilled, (state, action) => {
        state.users = action.payload.users;
        state.total = action.payload.total;
        state.loading = false;
        state.error = null;
      })
      .addCase(fetchUsers.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Failed to fetch users';
      })
      // Toggle Status
      .addCase(toggleUserStatus.fulfilled, (state, action) => {
        const index = state.users.findIndex(user => user.id === action.payload.id);
        if (index !== -1) {
          state.users[index] = action.payload;
        }
      })
      // Delete User
      .addCase(deleteUserById.fulfilled, (state, action) => {
        state.users = state.users.filter(user => user.id !== action.payload);
        state.total -= 1;
      })
      // Create Case
      .addCase(createUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(createUser.fulfilled, (state, action) => {
        state.users.push(action.payload);
        state.total += 1;
        state.loading = false;
      })
      .addCase(createUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || "Failed to create user";
      })

      builder
    .addCase(updateUser.pending, (state) => {
      state.loading = true;
      state.error = null;
    })
    .addCase(updateUser.fulfilled, (state, action) => {
      const index = state.users.findIndex(user => user.id === action.payload.id);
      if (index !== -1) {
        state.users[index] = action.payload;
      }
      state.loading = false;
    })
    .addCase(updateUser.rejected, (state, action) => {
      state.loading = false;
      state.error = action.error.message || 'Failed to update user';
    });
  },
});

export const { setCurrentPage, setPageSize, clearError } = usersSlice.actions;


export default usersSlice.reducer;
