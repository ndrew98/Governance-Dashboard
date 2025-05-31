// src/utils/jwt.js
export const getTokenExpiry = (token) => {
  try {
    const [, payload] = token.split(".");
    const decoded = JSON.parse(atob(payload));
    return decoded.exp * 1000; // ms
  } catch {
    return null;
  }
};
