import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "../utils/axios";

export const fetchAssets = createAsyncThunk(
  "assets/fetchAssets",
  async (filters = {}) => {
    const params = new URLSearchParams(filters).toString();
    const res = await axios.get(`/assets${params ? "?" + params : ""}`);
    return res.data;
  }
);

export const createAsset = createAsyncThunk(
  "assets/createAsset",
  async (asset) => {
    const res = await axios.post("/assets", asset);
    return res.data;
  }
);

export const updateAsset = createAsyncThunk(
  "assets/updateAsset",
  async ({ id, updates }) => {
    const res = await axios.put(`/assets/${id}`, updates);
    return res.data;
  }
);

export const deleteAsset = createAsyncThunk(
  "assets/deleteAsset",
  async (id) => {
    await axios.delete(`/assets/${id}`);
    return id;
  }
);

const assetSlice = createSlice({
  name: "assets",
  initialState: {
    items: [],
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchAssets.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchAssets.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
      })
      .addCase(fetchAssets.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })
      .addCase(createAsset.fulfilled, (state, action) => {
        state.items.unshift(action.payload);
      })
      .addCase(updateAsset.fulfilled, (state, action) => {
        const idx = state.items.findIndex((a) => a._id === action.payload._id);
        if (idx !== -1) state.items[idx] = action.payload;
      })
      .addCase(deleteAsset.fulfilled, (state, action) => {
        state.items = state.items.filter((a) => a._id !== action.payload);
      });
  },
});

export default assetSlice.reducer;
