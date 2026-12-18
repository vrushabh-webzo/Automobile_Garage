// src/features/offers/offersSlice.js
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { mockApi } from '@/services/api';

export const fetchOffers = createAsyncThunk('offers/fetchAll', async () => {
  return await mockApi.getOffers();
});

const offersSlice = createSlice({
  name: 'offers',
  initialState: {
    items: [],
    appliedCoupon: null,
    couponError: null,
    status: 'idle',
  },
  reducers: {
    applyCoupon(state, action) {
      const { code, orderTotal } = action.payload;
      const clean = String(code || '').trim().toUpperCase();
      const found = state.items.find((o) => o.code === clean);
      if (!found) {
        state.couponError = 'Invalid coupon code. Try FIRST10 or WINTER15.';
        state.appliedCoupon = null;
        return;
      }
      if (orderTotal < found.minOrder) {
        state.couponError = `Minimum order of ₹${found.minOrder} required for ${found.code}.`;
        state.appliedCoupon = null;
        return;
      }
      state.appliedCoupon = found;
      state.couponError = null;
    },
    removeCoupon(state) {
      state.appliedCoupon = null;
      state.couponError = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchOffers.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(fetchOffers.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.items = action.payload;
      });
  },
});

export const { applyCoupon, removeCoupon } = offersSlice.actions;
export default offersSlice.reducer;
