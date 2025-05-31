// src/pages/Register.jsx
import AuthForm from "@/components/AuthForm";
import { useDispatch, useSelector } from "react-redux";
import { registerUser } from "@/redux/authSlice";
import { Navigate } from "react-router-dom";

export default function Register() {
  const dispatch = useDispatch();
  const { token, error, loading } = useSelector((state) => state.auth);

  if (token) return <Navigate to="/" />;

  return (
    <div className="max-w-md mx-auto mt-24 p-6 bg-white shadow rounded-lg">
      <h2 className="text-2xl font-bold mb-4 text-center">Create Account</h2>
      <AuthForm
        onSubmit={(data) => dispatch(registerUser(data))}
        isLogin={false}
      />
      {loading && <p className="text-sm text-gray-500 mt-2">Registering...</p>}
      {error && <p className="text-red-600 text-sm mt-2">{error}</p>}
    </div>
  );
}
