// LeftDashboard.tsx
import { FaCog, FaMapMarkerAlt, FaSignOutAlt, FaTimes } from "react-icons/fa";
import { FaBox, FaHeart, FaUser } from "react-icons/fa6";
import {
  useAppDispatch,
  useAppSelector,
} from "../../../ReduxStore/hook/ReduxCustomHook";
import { logoutFunction } from "../../../ReduxStore/slices/login/LoginSlice";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";

const LeftDashboard = ({
  activeTab,
  setActiveTab,
  isSidebarOpen,
  setIsSidebarOpen,
}: any) => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await dispatch(logoutFunction()).unwrap();
      localStorage.clear();
      navigate("/");
      window.location.reload();
    } catch (error) {
      console.error("Logout failed:", error);
    }
  };

  const authState = useAppSelector((state) => state.authReducer);
  const user = authState?.user?.data;

  // Fallback values if user data is not available yet
  const userName = user?.name || "User";
  const userEmail = user?.email || "Loading...";
  const userInitial = userName.charAt(0).toUpperCase();

  const SidebarContent = () => (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 h-full">
      {/* Mobile Close Button */}
      <button
        onClick={() => setIsSidebarOpen(false)}
        className="lg:hidden absolute top-4 right-4 text-gray-500 hover:text-gray-700"
        aria-label="Close menu"
      >
        <FaTimes className="w-6 h-6" />
      </button>

      <div className="text-center mb-6">
        <div className="w-20 h-20 bg-gradient-to-br from-teal-700 to-teal-800 rounded-full mx-auto mb-3 flex items-center justify-center text-white text-2xl font-bold">
          {userInitial}
        </div>
        <h3 className="font-semibold text-gray-900">{userName}</h3>
        <p className="text-sm text-gray-500">{userEmail}</p>
      </div>

      <nav className="space-y-1">
        <button
          onClick={() => setActiveTab("overview")}
          className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
            activeTab === "overview"
              ? "bg-teal-50 text-teal-700 font-medium"
              : "text-gray-700 hover:bg-gray-50"
          }`}
        >
          <FaUser className="w-5 h-5" />
          <span>Overview</span>
        </button>
        <button
          onClick={() => setActiveTab("orders")}
          className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
            activeTab === "orders"
              ? "bg-teal-50 text-teal-700 font-medium"
              : "text-gray-700 hover:bg-gray-50"
          }`}
        >
          <FaBox className="w-5 h-5" />
          <span>Orders</span>
        </button>
        <button
          onClick={() => setActiveTab("profile")}
          className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
            activeTab === "profile"
              ? "bg-teal-50 text-teal-700 font-medium"
              : "text-gray-700 hover:bg-gray-50"
          }`}
        >
          <FaMapMarkerAlt className="w-5 h-5" />
          <span>Profile</span>
        </button>
        <button
          onClick={() => setActiveTab("wishlist")}
          className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
            activeTab === "wishlist"
              ? "bg-teal-50 text-teal-700 font-medium"
              : "text-gray-700 hover:bg-gray-50"
          }`}
        >
          <FaHeart className="w-5 h-5" />
          <span>Wishlist</span>
        </button>
        <button
          onClick={() => setActiveTab("settings")}
          className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
            activeTab === "settings"
              ? "bg-teal-50 text-teal-700 font-medium"
              : "text-gray-700 hover:bg-gray-50"
          }`}
        >
          <FaCog className="w-5 h-5" />
          <span>Settings</span>
        </button>
        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-red-600 hover:bg-red-50 transition-colors mt-4"
        >
          <FaSignOutAlt className="w-5 h-5" />
          <span>Logout</span>
        </button>
      </nav>
    </div>
  );

  return (
    <>
      {/* Desktop Sidebar */}
      <div className="hidden lg:block lg:col-span-1">
        <div className="sticky top-8">
          <SidebarContent />
        </div>
      </div>

      {/* Mobile Sidebar */}
      <AnimatePresence>
        {isSidebarOpen && (
          <>
            {/* Overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="lg:hidden fixed inset-0 bg-black/50 z-40"
              onClick={() => setIsSidebarOpen(false)}
            />

            {/* Sidebar */}
            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ duration: 0.3, ease: "easeInOut" }}
              className="lg:hidden fixed top-0 left-0 h-full w-80 z-50 overflow-y-auto"
            >
              <SidebarContent />
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default LeftDashboard;
