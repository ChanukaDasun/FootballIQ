import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { fetchLeagues } from '../api/leaguesService';

export const loadLeagues = createAsyncThunk('leagues/load', async () => {
  const data = await fetchLeagues();
  return data;
});

const leaguesSlice = createSlice({
  name: 'leagues',
  initialState: { items: [], loading: false, error: null } as any,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(loadLeagues.pending, (state) => {
        state.loading = true;
      })
      .addCase(loadLeagues.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
      })
      .addCase(loadLeagues.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});

export default leaguesSlice.reducer;
