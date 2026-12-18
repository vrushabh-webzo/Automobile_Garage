// src/features/auth/authSlice.js
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { mockApi } from '@/services/api';
import { STORAGE_KEYS } from '@/utils/constants';

const loadSavedAuth = () => {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.AUTH);
    if (raw) return JSON.parse(raw);
  } catch {
    // ignore
  }
  return { user: null, token: null };
};

export const loginUser = createAsyncThunk('auth/login', async (credentials, { rejectWithValue }) => {
  try {
    return await mockApi.login(credentials);
  } catch (err) {
    return rejectWithValue(err.message);
  }
});

export const registerUser = createAsyncThunk('auth/register', async (payload, { rejectWithValue }) => {
  try {
    return await mockApi.register(payload);
  } catch (err) {
    return rejectWithValue(err.message);
  }
});

const saved = loadSavedAuth();

const authSlice = createSlice({
  name: 'auth',
  initialState: {
    user: saved.user,
    token: saved.token,
    status: 'idle',
    error: null,
  },
  reducers: {
    logout(state) {
      state.user = null;
      state.token = null;
      state.error = null;
    },
    demoLoginAsCustomer(state) {
      state.user = {
        id: 'usr-101',
        name: 'Aarav Mehta',
        email: 'aarav.mehta@example.in',
        phone: '9825011223',
        role: 'customer',
      };
      state.token = 'demo-customer-token';
    },
    demoLoginAsAdmin(state) {
      state.user = {
        id: 'usr-admin',
        name: 'Vikram Jadeja (Admin)',
        email: 'admin@apextorque.in',
        phone: '9825000001',
        role: 'admin',
      };
      state.token = 'demo-admin-token';
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loginUser.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.user = action.payload.user;
        state.token = action.payload.token;
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload || 'Login failed';
      })
      .addCase(registerUser.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(registerUser.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.user = action.payload.user;
        state.token = action.payload.token;
      })
      .addCase(registerUser.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload || 'Registration failed';
      });
  },
});

export const { logout, demoLoginAsCustomer, demoLoginAsAdmin } = authSlice.actions;
export default authSlice.reducer;
