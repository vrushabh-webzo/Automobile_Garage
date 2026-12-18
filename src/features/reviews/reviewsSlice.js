// src/features/reviews/reviewsSlice.js
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { mockApi } from '@/services/api';

export const fetchReviews = createAsyncThunk('reviews/fetchAll', async () => {
  return await mockApi.getReviews();
});

const reviewsSlice = createSlice({
  name: 'reviews',
  initialState: {
    items: [],
    status: 'idle',
    filterService: 'All',
  },
  reducers: {
    setReviewFilter(state, action) {
      state.filterService = action.payload;
    },
    addReview(state, action) {
      state.items.unshift({
        id: `rev-${Date.now()}`,
        date: new Date().toISOString().slice(0, 10),
        avatar: action.payload.name
          .split(' ')
          .map((n) => n[0])
          .join('')
          .slice(0, 2)
          .toUpperCase(),
        ...action.payload,
      });
    },
    deleteReview(state, action) {
      state.items = state.items.filter((r) => r.id !== action.payload);
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchReviews.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(fetchReviews.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.items = action.payload;
      });
  },
});

export const { setReviewFilter, addReview, deleteReview } = reviewsSlice.actions;
export default reviewsSlice.reducer;
