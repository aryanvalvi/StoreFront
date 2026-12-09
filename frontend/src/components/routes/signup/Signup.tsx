import { useState } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import {
  useAppDispatch,
  useAppSelector,
} from "../../../ReduxStore/hook/ReduxCustomHook";
import { registerFunction } from "../../../ReduxStore/slices/login/LoginSlice";

export default function Signup() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  // Get state from Redux
  const { status, error, success } = useAppSelector(
    (state) => state.authReducer
  );
  const loading = status === "loading";

  const handleSignUp = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    // Form validation
    if (!name || !email || !password) {
      return;
    }

    if (password.length < 8) {
      return;
    }

    try {
      // Dispatch the register action
      const result = await dispatch(
        registerFunction({ name, email, password })
      ).unwrap();

      // If registration is successful, navigate after a short delay
      if (result.success) {
        setTimeout(() => {
          navigate("/");
        }, 1500);
      }
    } catch (err) {
      // Error is handled by Redux slice
      console.error("Registration error:", err);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#f9f9f9] px-4">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="bg-white shadow-lg rounded-2xl overflow-hidden max-w-4xl w-full flex flex-col md:flex-row"
      >
        {/* IMAGE SECTION */}
        <div className="relative w-full md:w-1/2 h-64 md:h-auto">
          <img
            src="/login.jpg"
            alt="Jewelry"
            className="w-full h-full object-cover"
          />
        </div>

        {/* FORM SECTION */}
        <div className="w-full md:w-1/2 p-6 sm:p-8 md:p-10 flex flex-col justify-center">
          <h2 className="text-2xl sm:text-3xl font-semibold text-gray-800 mb-3 sm:mb-4">
            Create Account
          </h2>

          <p className="text-gray-500 mb-5 sm:mb-6">
            Join us today — it's quick!
          </p>

          <form onSubmit={handleSignUp} className="space-y-3 sm:space-y-4">
            <input
              type="text"
              placeholder="Full Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full p-3 text-sm sm:text-base border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-900"
              required
            />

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
              placeholder="Password (min 8 characters)"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full p-3 text-sm sm:text-base border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-900"
              required
              minLength={8}
            />

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-green-900 text-white p-3 rounded-lg font-medium hover:bg-green-800 transition disabled:opacity-50 text-sm sm:text-base"
            >
              {loading ? "Creating Account..." : "Sign Up"}
            </button>
          </form>

          {error && (
            <div className="mt-3 p-3 bg-red-50 border border-red-200 rounded-lg">
              <p className="text-red-500 text-center text-sm">{error}</p>
            </div>
          )}

          {success && (
            <div className="mt-3 p-3 bg-green-50 border border-green-200 rounded-lg">
              <p className="text-green-600 text-center text-sm">
                Account created successfully! Redirecting...
              </p>
            </div>
          )}

          <p className="text-xs sm:text-sm text-gray-500 mt-5 sm:mt-6 text-center">
            Already have an account?{" "}
            <a
              href="/login"
              className="text-green-900 font-medium hover:underline"
            >
              Login
            </a>
          </p>
        </div>
      </motion.div>
    </div>
  );
}
