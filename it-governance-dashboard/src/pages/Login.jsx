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
    <div className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-100 via-white to-purple-100 overflow-hidden">
      {/* Decorative background shapes */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <svg
          width="100%"
          height="100%"
          className="absolute inset-0"
          style={{ filter: "blur(40px)" }}
        >
          <circle cx="20%" cy="20%" r="180" fill="#a5b4fc" fillOpacity="0.25" />
          <circle cx="80%" cy="80%" r="160" fill="#c4b5fd" fillOpacity="0.18" />
          <circle cx="80%" cy="20%" r="100" fill="#fbcfe8" fillOpacity="0.18" />
        </svg>
      </div>
      {/* Login Card */}
      <div className="relative z-10 w-full max-w-md mx-auto mt-24 p-8 rounded-2xl shadow-2xl bg-white/70 backdrop-blur-lg border border-white/40 animate-fade-in">
        {/* Optional illustration */}
        <div className="flex justify-center mb-4">
          <img
            src="https://undraw.co/api/illustrations/secure_login?color=6d28d9"
            alt="Welcome Illustration"
            className="h-20 w-20 object-contain mb-2 drop-shadow-lg"
            onError={(e) => {
              e.target.style.display = "none";
            }}
          />
        </div>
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
        <h2 className="text-3xl font-extrabold mb-2 text-center text-gray-800 drop-shadow-sm">
          Welcome Back
        </h2>
        <p className="text-center text-gray-500 mb-6 text-base">
          Sign in to your IT Governance Dashboard
        </p>
        <AuthForm onSubmit={handleSubmit} isLogin />
        <div className="flex justify-between items-center mt-2">
          <Link
            to="/forgot-password"
            className="text-sm text-blue-600 hover:underline"
            tabIndex={0}
          >
            Forgot password?
          </Link>
          {loading && <p className="text-sm text-gray-500">Logging in...</p>}
        </div>
        {error && <p className="text-red-600 text-sm mt-2">{error}</p>}
      </div>
      {/* Fade-in animation keyframes */}
      <style>
        {`
          @keyframes fade-in {
            from { opacity: 0; transform: translateY(40px);}
            to { opacity: 1; transform: none;}
          }
          .animate-fade-in {
            animation: fade-in 0.8s cubic-bezier(.4,0,.2,1) both;
          }
        `}
      </style>
    </div>
  );
}
