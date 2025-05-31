import { useDispatch, useSelector } from "react-redux";
import { loginUser } from "@/redux/authSlice";
import { useNavigate } from "react-router-dom";
import { useEffect } from "react";
import AuthForm from "@/components/AuthForm";

export default function Login() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { token, error, loading } = useSelector((state) => state.auth);

  // ✅ Redirect if already logged in
  useEffect(() => {
    if (token) {
      navigate("/dashboard", { replace: true });
    }
  }, [token, navigate]);

  const handleSubmit = async (data) => {
    const result = await dispatch(loginUser(data));
    if (loginUser.fulfilled.match(result)) {
      navigate("/dashboard");
    }
  };

  return (
    <div className="max-w-md mx-auto mt-24 p-6 bg-white shadow rounded-lg">
      {/* Logo */}
      <div className="flex justify-center mb-4">
        <img
          src="/logo192.png"
          alt="IT Governance Logo"
          className="h-12 w-12 rounded-full shadow"
          onError={(e) => {
            e.target.onerror = null;
            e.target.src =
              "https://ui-avatars.com/api/?name=IT+G&background=0D8ABC&color=fff";
          }}
        />
      </div>
      <h2 className="text-2xl font-bold mb-2 text-center">
        Login to Dashboard
      </h2>
      <p className="text-center text-gray-500 mb-6 text-sm">
        Welcome to the IT Governance Dashboard. Please sign in to continue.
      </p>
      <AuthForm onSubmit={handleSubmit} isLogin />
      <div className="flex justify-between items-center mt-2">
        <a
          href="#"
          className="text-sm text-blue-600 hover:underline"
          tabIndex={0}
        >
          Forgot password?
        </a>
        {loading && <p className="text-sm text-gray-500">Logging in...</p>}
      </div>
      {error && <p className="text-red-600 text-sm mt-2">{error}</p>}
    </div>
  );
}
