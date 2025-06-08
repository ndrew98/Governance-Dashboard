import { useDispatch, useSelector } from "react-redux";
import { loginUser } from "@/redux/authSlice";
import { useNavigate, Link } from "react-router-dom";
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
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="w-full max-w-md bg-gray-200 rounded-xl">
        <div className="bg-white p-8 rounded-xl shadow-md">
          <div className="flex flex-col items-center mb-6">
            <img
              src="/milife.svg"
              alt="IT Governance Logo"
              className="mb-2 h-20 w-20 object-contain"
              onError={(e) => {
                e.target.onerror = null;
                e.target.src =
                  "https://ui-avatars.com/api/?name=IT+G&background=0D8ABC&color=fff";
              }}
            />
            <h2 className="text-xl font-bold">Sign in to IT Governance</h2>
            <p className="text-sm text-gray-500 mt-4">
              Welcome back! Please sign in to continue
            </p>
          </div>
          <AuthForm onSubmit={handleSubmit} isLogin />
          <div className="text-right mb-8">
            <Link
              to="/forgot-password"
              className="text-sm text-pink-600 hover:underline hover:cursor-pointer"
              tabIndex={0}
            >
              Forgot password?
            </Link>
          </div>
          {loading && (
            <p className="text-gray-500 text-sm text-center mb-2">
              Logging in...
            </p>
          )}
          {error && (
            <p className="text-red-500 text-sm text-center mb-2">{error}</p>
          )}
        </div>
        <div className="flex justify-center items-center text-sm text-gray-500 space-x-5 py-4">
          <img src="/milife.svg" alt="IT Governance" className="w-12 h-12" />
          <span className="text-xs">powered by</span>
          <img src="/milife_lo" alt="Andrew" className="w-10 h-10" />
        </div>
      </div>
    </div>
  );
}
