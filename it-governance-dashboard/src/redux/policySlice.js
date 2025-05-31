// src/redux/policySlice.js
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import api from "@/utils/axios"; // ✅ centralized axios instance with auth

// 🔄 Fetch all policies
export const fetchPolicies = createAsyncThunk(
  "policies/fetch",
  async (_, thunkAPI) => {
    try {
      const res = await api.get("/policies");
      return res.data;
    } catch (err) {
      return thunkAPI.rejectWithValue(
        err.response?.data?.message || "Failed to fetch policies"
      );
    }
  }
);

// ➕ Create new policy
export const createPolicy = createAsyncThunk(
  "policies/create",
  async (payload, thunkAPI) => {
    try {
      const res = await api.post("/policies", payload);
      return res.data;
    } catch (err) {
      return thunkAPI.rejectWithValue(
        err.response?.data?.message || "Failed to create policy"
      );
    }
  }
);

// ✏️ Update policy
export const updatePolicy = createAsyncThunk(
  "policies/update",
  async ({ id, updates }, thunkAPI) => {
    try {
      const res = await api.put(`/policies/${id}`, updates);
      return res.data;
    } catch (err) {
      return thunkAPI.rejectWithValue(
        err.response?.data?.message || "Failed to update policy"
      );
    }
  }
);

// ❌ Delete policy
export const deletePolicy = createAsyncThunk(
  "policies/delete",
  async (id, thunkAPI) => {
    try {
      await api.delete(`/policies/${id}`);
      return id;
    } catch (err) {
      return thunkAPI.rejectWithValue(
        err.response?.data?.message || "Failed to delete policy"
      );
    }
  }
);

// 🧠 Slice
const policySlice = createSlice({
  name: "policies",
  initialState: {
    items: [],
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      // Fetch
      .addCase(fetchPolicies.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchPolicies.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
      })
      .addCase(fetchPolicies.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Create
      .addCase(createPolicy.fulfilled, (state, action) => {
        state.items.push(action.payload);
      })

      // Update
      .addCase(updatePolicy.fulfilled, (state, action) => {
        const index = state.items.findIndex(
          (p) => p._id === action.payload._id
        );
        if (index !== -1) state.items[index] = action.payload;
      })

      // Delete
      .addCase(deletePolicy.fulfilled, (state, action) => {
        state.items = state.items.filter((p) => p._id !== action.payload);
      });
  },
});

export default policySlice.reducer;
