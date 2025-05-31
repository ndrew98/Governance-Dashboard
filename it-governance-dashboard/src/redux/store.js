import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./authSlice";
import policyReducer from "./policySlice";
import riskReducer from "./riskSlice";

export const store = configureStore({
  reducer: {
    auth: authReducer,
    policies: policyReducer,
    risks: riskReducer,
  },
});
