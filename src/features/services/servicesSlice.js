// src/features/services/servicesSlice.js
import { createSlice, createAsyncThunk, createSelector } from '@reduxjs/toolkit';
import { mockApi } from '@/services/api';

export const fetchServices = createAsyncThunk('services/fetchAll', async () => {
  return await mockApi.getServices();
});

const servicesSlice = createSlice({
  name: 'services',
  initialState: {
    items: [],
    status: 'idle',
    error: null,
    searchQuery: '',
    selectedCategory: 'All',
    sortBy: 'popular',
  },
  reducers: {
    setSearchQuery(state, action) {
      state.searchQuery = action.payload;
    },
    setSelectedCategory(state, action) {
      state.selectedCategory = action.payload;
    },
    setSortBy(state, action) {
      state.sortBy = action.payload;
    },
    addServiceItem(state, action) {
      state.items.unshift({
        ...action.payload,
        id: `srv-${Date.now()}`,
        slug: action.payload.name.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
        rating: 4.9,
        popular: false,
      });
    },
    updateServicePrice(state, action) {
      const { id, priceMin, priceMax } = action.payload;
      const item = state.items.find((s) => s.id === id);
      if (item) {
        item.priceMin = Number(priceMin);
        item.priceMax = Number(priceMax);
      }
    },
    deleteServiceItem(state, action) {
      state.items = state.items.filter((s) => s.id !== action.payload);
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchServices.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(fetchServices.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.items = action.payload;
      })
      .addCase(fetchServices.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message;
      });
  },
});

export const {
  setSearchQuery,
  setSelectedCategory,
  setSortBy,
  addServiceItem,
  updateServicePrice,
  deleteServiceItem,
} = servicesSlice.actions;

const selectServicesState = (state) => state.services;

export const selectFilteredServices = createSelector([selectServicesState], (services) => {
  const q = services.searchQuery.trim().toLowerCase();
  let list = services.items.filter((item) => {
    const matchesCat =
      services.selectedCategory === 'All' || item.category === services.selectedCategory;
    const matchesQuery =
      !q ||
      item.name.toLowerCase().includes(q) ||
      item.shortDesc.toLowerCase().includes(q) ||
      item.category.toLowerCase().includes(q);
    return matchesCat && matchesQuery;
  });

  if (services.sortBy === 'price-asc') {
    list = [...list].sort((a, b) => a.priceMin - b.priceMin);
  } else if (services.sortBy === 'price-desc') {
    list = [...list].sort((a, b) => b.priceMin - a.priceMin);
  } else {
    list = [...list].sort((a, b) => Number(b.popular) - Number(a.popular));
  }
  return list;
});

export const selectServiceCategories = createSelector([selectServicesState], (services) => {
  const cats = new Set(services.items.map((i) => i.category));
  return ['All', ...Array.from(cats)];
});

export default servicesSlice.reducer;
