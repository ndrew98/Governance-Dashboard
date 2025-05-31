import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { logout } from "@/redux/authSlice";
import { getTokenExpiry } from "@/utils/jwt";

function AuthWatcher() {
  const dispatch = useDispatch();
  const { token } = useSelector((state) => state.auth);

  useEffect(() => {
    if (!token) return;

    const expiry = getTokenExpiry(token);
    const now = Date.now();
    const timeUntilLogout = expiry - now;

    if (timeUntilLogout <= 0) {
      dispatch(logout());
      return;
    }

    const timeout = setTimeout(() => {
      dispatch(logout());
    }, timeUntilLogout);

    return () => clearTimeout(timeout);
  }, [token, dispatch]);

  return null;
}

export default AuthWatcher;
