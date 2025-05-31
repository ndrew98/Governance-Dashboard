import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import api from "@/utils/axios";

// 🔄 Fetch all risks
export const fetchRisks = createAsyncThunk(
  "risks/fetch",
  async (_, thunkAPI) => {
    try {
      const res = await api.get("/risks");
      return res.data;
    } catch (err) {
      return thunkAPI.rejectWithValue(
        err.response?.data?.message || "Failed to fetch risks"
      );
    }
  }
);

// ➕ Create new risk
export const createRisk = createAsyncThunk(
  "risks/create",
  async (payload, thunkAPI) => {
    try {
      const res = await api.post("/risks", payload);
      return res.data;
    } catch (err) {
      return thunkAPI.rejectWithValue(
        err.response?.data?.message || "Failed to create risk"
      );
    }
  }
);

// ✏️ Update risk
export const updateRisk = createAsyncThunk(
  "risks/update",
  async ({ id, updates }, thunkAPI) => {
    try {
      const res = await api.put(`/risks/${id}`, updates);
      return res.data;
    } catch (err) {
      return thunkAPI.rejectWithValue(
        err.response?.data?.message || "Failed to update risk"
      );
    }
  }
);

// ❌ Delete risk
export const deleteRisk = createAsyncThunk(
  "risks/delete",
  async (id, thunkAPI) => {
    try {
      await api.delete(`/risks/${id}`);
      return id;
    } catch (err) {
      return thunkAPI.rejectWithValue(
        err.response?.data?.message || "Failed to delete risk"
      );
    }
  }
);

// 🧠 Slice
const riskSlice = createSlice({
  name: "risks",
  initialState: {
    items: [],
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      // Fetch
      .addCase(fetchRisks.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchRisks.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
      })
      .addCase(fetchRisks.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Create
      .addCase(createRisk.fulfilled, (state, action) => {
        state.items.push(action.payload);
      })

      // Update
      .addCase(updateRisk.fulfilled, (state, action) => {
        const index = state.items.findIndex(
          (r) => r._id === action.payload._id
        );
        if (index !== -1) state.items[index] = action.payload;
      })

      // Delete
      .addCase(deleteRisk.fulfilled, (state, action) => {
        state.items = state.items.filter((r) => r._id !== action.payload);
      });
  },
});

export default riskSlice.reducer;
