import { createSlice, PayloadAction } from '@reduxjs/toolkit';

const favouritesSlice = createSlice({
  name: 'favourites',
  initialState: { items: [] as Array<string | number> },
  reducers: {
    addFavourite(state, action: PayloadAction<string | number>) {
      if (!state.items.includes(action.payload)) {
        state.items.push(action.payload);
      }
    },
    removeFavourite(state, action: PayloadAction<string | number>) {
      state.items = state.items.filter((id) => id !== action.payload);
    },
    clearFavourites(state) {
      state.items = [];
    },
  },
});

export const { addFavourite, removeFavourite, clearFavourites } = favouritesSlice.actions;
export default favouritesSlice.reducer;
