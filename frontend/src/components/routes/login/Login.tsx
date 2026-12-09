// Login.tsx
import { useEffect, useState } from "react";
import { motion } from "framer-motion"; // Fixed import
import { useNavigate, useLocation } from "react-router-dom";
import { useAppDispatch } from "../../../ReduxStore/hook/ReduxCustomHook";
import { loginFunction } from "../../../ReduxStore/slices/login/LoginSlice";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const dispatch = useAppDispatch();
  const location = useLocation();
  const navigate = useNavigate();

  // Get the redirect URL from query params, default to '/'
  const getRedirectUrl = () => {
    const params = new URLSearchParams(location.search);
    const redirectUrl = params.get("redirect");
    return redirectUrl || "/";
  };
  const handleLogin = async (e: any) => {
    e.preventDefault();

    if (!email || !password) {
      return setError("Please fill in both email and password");
    }

    setLoading(true);
    setError("");

    try {
      const result = await dispatch(
        loginFunction({ email, password })
      ).unwrap();

      console.log("Login result:", result, result.success);
      const redirectUrl = getRedirectUrl();
      // Check if login was successful
      if (result.success) {
        setTimeout(() => {
          navigate(redirectUrl);
        }, 100);
      }
    } catch (err: any) {
      console.error("Login error:", err);
      setError(err || "An error occurred during login");
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4 py-8">
      <motion.div
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="bg-white shadow-xl rounded-2xl overflow-hidden max-w-4xl w-full flex flex-col md:flex-row"
      >
        {/* IMAGE SECTION - Hidden on mobile, visible on md+ */}
        <div className="hidden md:block relative w-full md:w-1/2 min-h-[400px]">
          <img
            src="/login.jpg"
            alt="Jewelry"
            className="w-full h-full object-cover"
          />
        </div>

        {/* FORM SECTION */}
        <div className="w-full md:w-1/2 p-6 sm:p-8 md:p-10 flex flex-col justify-center">
          <h2 className="text-2xl sm:text-3xl font-semibold text-gray-800 mb-3 sm:mb-4">
            Welcome Back
          </h2>

          <p className="text-gray-500 mb-5 sm:mb-6 text-sm sm:text-base">
            Log in to access your dashboard
          </p>

          <div className="space-y-3 sm:space-y-4">
            <input
              type="email"
              placeholder="Email Address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full p-3 text-sm sm:text-base border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-900"
              required
            />

            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full p-3 text-sm sm:text-base border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-900"
              required
            />

            <button
              onClick={handleLogin}
              disabled={loading}
              className="w-full bg-green-900 text-white p-3 rounded-lg font-medium hover:bg-green-800 transition disabled:opacity-50 text-sm sm:text-base"
            >
              {loading ? "Logging in..." : "Log In"}
            </button>
          </div>

          {error && (
            <p className="text-red-500 mt-3 text-center text-sm">{error}</p>
          )}

          <p className="text-xs sm:text-sm text-gray-500 mt-5 sm:mt-6 text-center">
            Don't have an account?{" "}
            <a
              href="/signup"
              className="text-green-900 font-medium hover:underline"
            >
              Sign up
            </a>
          </p>
        </div>
      </motion.div>
    </div>
  );
}
