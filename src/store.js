import { configureStore, createSlice } from "@reduxjs/toolkit";
import loggerMiddleware from "./loggerMiddleware";

const urlSlice = createSlice({
  name: "urls",
  initialState: { list: [], analytics: {} },
  reducers: {
    addURL: (state, action) => {
      state.list.push(action.payload);
    },
    trackClick: (state, action) => {
      const short = action.payload;
      state.analytics[short] = (state.analytics[short] || 0) + 1;
    },
  },
});

export const { addURL, trackClick } = urlSlice.actions;

export const store = configureStore({
  reducer: { urls: urlSlice.reducer },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(loggerMiddleware),
});