import { useDispatch, useSelector } from "react-redux";
import { changePassword } from "@/redux/authSlice";
import { useState } from "react";
import AuthForm from "@/components/AuthForm";

export default function ChangePassword() {
  const dispatch = useDispatch();
  const { loading, error } = useSelector((state) => state.auth);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (data) => {
    const result = await dispatch(changePassword(data));
    if (changePassword.fulfilled.match(result)) {
      setSuccess(true);
    }
  };

  return (
    <div className="max-w-md mx-auto mt-24 p-6 bg-white shadow rounded-lg">
      <h2 className="text-2xl font-bold mb-4 text-center">Change Password</h2>
      <AuthForm onSubmit={handleSubmit} mode="changePassword" />
      {loading && (
        <p className="text-sm text-gray-500 mt-2">Changing password...</p>
      )}
      {error && <p className="text-red-600 text-sm mt-2">{error}</p>}
      {success && (
        <p className="text-green-600 text-sm mt-2">
          Password changed successfully.
        </p>
      )}
    </div>
  );
}
