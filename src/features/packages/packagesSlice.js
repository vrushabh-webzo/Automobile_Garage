// src/features/packages/packagesSlice.js
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { mockApi } from '@/services/api';

export const fetchPackages = createAsyncThunk('packages/fetchAll', async () => {
  return await mockApi.getPackages();
});

const packagesSlice = createSlice({
  name: 'packages',
  initialState: {
    items: [],
    comparisonRows: [],
    selectedSegment: 'Hatchback',
    status: 'idle',
  },
  reducers: {
    setSelectedSegment(state, action) {
      state.selectedSegment = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchPackages.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(fetchPackages.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.items = action.payload.packages;
        state.comparisonRows = action.payload.comparisonRows;
      });
  },
});

export const { setSelectedSegment } = packagesSlice.actions;
export default packagesSlice.reducer;
