// src/features/booking/bookingSlice.js
import { createSlice, createAsyncThunk, createSelector } from '@reduxjs/toolkit';
import { mockApi } from '@/services/api';
import { STORAGE_KEYS } from '@/utils/constants';

const initialDraft = {
  vehicle: {
    brand: '',
    model: '',
    year: '2022',
    regNumber: '',
    fuel: 'Petrol',
  },
  selectedServiceIds: [],
  selectedPackageId: '',
  schedule: {
    date: '',
    timeSlot: '09:00',
    pickupDrop: true,
    address: '',
  },
  contact: {
    name: '',
    phone: '',
    email: '',
    notes: '',
  },
};

const loadDraft = () => {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.BOOKING_DRAFT);
    if (raw) return { ...initialDraft, ...JSON.parse(raw) };
  } catch {
    // ignore
  }
  return initialDraft;
};

export const submitBooking = createAsyncThunk(
  'booking/submit',
  async (payload, { rejectWithValue }) => {
    try {
      return await mockApi.submitBooking(payload);
    } catch (err) {
      return rejectWithValue(err.message);
    }
  }
);

const bookingSlice = createSlice({
  name: 'booking',
  initialState: {
    step: 1,
    draft: loadDraft(),
    submittedBookings: [
      {
        bookingId: 'AT-2026-4812',
        status: 'In Progress',
        createdAt: '2026-12-18T04:10:00.000Z',
        vehicle: {
          brand: 'Hyundai',
          model: 'Creta',
          year: '2022',
          regNumber: 'GJ-01-KR-4812',
          fuel: 'Petrol',
        },
        packageName: 'Standard Service',
        totalAmount: 5899,
        schedule: {
          date: '2026-12-18',
          timeSlot: '09:00',
          pickupDrop: true,
          address: 'Satellite Road, Ahmedabad',
        },
      },
    ],
    latestConfirmation: null,
    status: 'idle',
    error: null,
  },
  reducers: {
    setBookingStep(state, action) {
      state.step = action.payload;
    },
    updateVehicleDraft(state, action) {
      state.draft.vehicle = { ...state.draft.vehicle, ...action.payload };
    },
    toggleServiceInDraft(state, action) {
      const id = action.payload;
      const exists = state.draft.selectedServiceIds.includes(id);
      state.draft.selectedServiceIds = exists
        ? state.draft.selectedServiceIds.filter((s) => s !== id)
        : [...state.draft.selectedServiceIds, id];
    },
    setPackageInDraft(state, action) {
      state.draft.selectedPackageId = action.payload;
    },
    updateScheduleDraft(state, action) {
      state.draft.schedule = { ...state.draft.schedule, ...action.payload };
    },
    updateContactDraft(state, action) {
      state.draft.contact = { ...state.draft.contact, ...action.payload };
    },
    resetBookingDraft(state) {
      state.draft = initialDraft;
      state.step = 1;
      state.latestConfirmation = null;
    },
    updateBookingStatusAdmin(state, action) {
      const { bookingId, status } = action.payload;
      const found = state.submittedBookings.find((b) => b.bookingId === bookingId);
      if (found) found.status = status;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(submitBooking.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(submitBooking.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.latestConfirmation = action.payload;
        state.submittedBookings.unshift(action.payload);
        state.draft = initialDraft;
        state.step = 1;
      })
      .addCase(submitBooking.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload || 'Booking failed';
      });
  },
});

export const {
  setBookingStep,
  updateVehicleDraft,
  toggleServiceInDraft,
  setPackageInDraft,
  updateScheduleDraft,
  updateContactDraft,
  resetBookingDraft,
  updateBookingStatusAdmin,
} = bookingSlice.actions;

export const selectBookingDraft = (state) => state.booking.draft;

export const selectDraftSubtotal = createSelector(
  [
    (state) => state.booking.draft,
    (state) => state.services.items,
    (state) => state.packages.items,
  ],
  (draft, services, packages) => {
    let total = 0;
    for (const id of draft.selectedServiceIds) {
      const srv = services.find((s) => s.id === id);
      if (srv) total += srv.priceMin;
    }
    if (draft.selectedPackageId) {
      const pkg = packages.find((p) => p.id === draft.selectedPackageId);
      if (pkg) total += pkg.prices.Sedan;
    }
    return total;
  }
);

export default bookingSlice.reducer;
