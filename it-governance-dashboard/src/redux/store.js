import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./authSlice";
import policyReducer from "./policySlice";
import riskReducer from "./riskSlice";
import assetReducer from "./assetSlice";

export const store = configureStore({
  reducer: {
    auth: authReducer,
    policies: policyReducer,
    risks: riskReducer,
    assets: assetReducer,
  },
});
