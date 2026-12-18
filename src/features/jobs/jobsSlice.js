// src/features/jobs/jobsSlice.js
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { mockApi } from '@/services/api';

export const fetchInitialJobs = createAsyncThunk('jobs/fetchInitial', async () => {
  return await mockApi.getInitialJobs();
});

export const lookupJobByQuery = createAsyncThunk(
  'jobs/lookup',
  async (query, { rejectWithValue }) => {
    try {
      return await mockApi.lookupJob(query);
    } catch (err) {
      return rejectWithValue(err.message);
    }
  }
);

const jobsSlice = createSlice({
  name: 'jobs',
  initialState: {
    list: [],
    activeJob: null,
    status: 'idle',
    lookupStatus: 'idle',
    error: null,
  },
  reducers: {
    approveJobEstimate(state, action) {
      const jobId = action.payload;
      const target = state.list.find((j) => j.jobId === jobId);
      if (target && target.approvalPending) {
        target.estimatedTotal += target.approvalPending.cost;
        target.approvalPending.approved = true;
        target.updates.unshift({
          time: 'Just now',
          text: `Customer approved ${target.approvalPending.item} (+₹${target.approvalPending.cost})`,
          photo: false,
        });
      }
      if (state.activeJob?.jobId === jobId && state.activeJob.approvalPending) {
        state.activeJob.estimatedTotal += state.activeJob.approvalPending.cost;
        state.activeJob.approvalPending.approved = true;
        state.activeJob.updates.unshift({
          time: 'Just now',
          text: `Customer approved ${state.activeJob.approvalPending.item} (+₹${state.activeJob.approvalPending.cost})`,
          photo: false,
        });
      }
    },
    advanceJobStatus(state, action) {
      const { jobId, statusIndex } = action.payload;
      const job = state.list.find((j) => j.jobId === jobId);
      if (job) job.statusIndex = statusIndex;
      if (state.activeJob?.jobId === jobId) state.activeJob.statusIndex = statusIndex;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchInitialJobs.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(fetchInitialJobs.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.list = action.payload;
        if (!state.activeJob && action.payload.length > 0) {
          state.activeJob = action.payload[0];
        }
      })
      .addCase(lookupJobByQuery.pending, (state) => {
        state.lookupStatus = 'loading';
        state.error = null;
      })
      .addCase(lookupJobByQuery.fulfilled, (state, action) => {
        state.lookupStatus = 'succeeded';
        state.activeJob = action.payload;
      })
      .addCase(lookupJobByQuery.rejected, (state, action) => {
        state.lookupStatus = 'failed';
        state.error = action.payload;
      });
  },
});

export const { approveJobEstimate, advanceJobStatus } = jobsSlice.actions;
export default jobsSlice.reducer;
