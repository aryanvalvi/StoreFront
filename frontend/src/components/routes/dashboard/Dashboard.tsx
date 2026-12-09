// Dashboard.tsx
import { useEffect, useState } from "react";
import { FaCheckCircle, FaBars } from "react-icons/fa";
import { FaClock, FaCreditCard, FaTruck } from "react-icons/fa6";
import {
  useAppDispatch,
  useAppSelector,
} from "../../../ReduxStore/hook/ReduxCustomHook";
import {
  getUserProfile,
  ordersFetch,
  statsFetch,
} from "../../../ReduxStore/slices/dashboard/dashboardSlice";
import LeftDashboard from "../../dashboard/left/LeftDashboard";
import RightDashboard from "../../dashboard/right/RightDashboard";

const Dashboard = () => {
  const [activeTab, setActiveTab] = useState("overview");
  const [statusFilter, setStatusFilter] = useState("all");
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const dispatch = useAppDispatch();

  // Get authentication state
  const authState = useAppSelector((state) => state.authReducer);
  const isAuthenticated = authState?.user?.data;

  // Get dashboard data with safe defaults
  const dashboardState = useAppSelector((state) => state.dashboardSliceReducer);
  const orders = dashboardState?.orders?.data?.orders || [];
  const pagination = dashboardState?.orders?.data?.pagination || {};
  const loading = dashboardState?.loading || false;

  console.log("hello from test", orders);

  const fetchOrdersDispatch = async () => {
    if (!isAuthenticated) {
      console.log("User not authenticated, skipping orders fetch");
      return;
    }

    const queryParams = new URLSearchParams();
    if (statusFilter && statusFilter !== "all") {
      queryParams.append("status", statusFilter);
    }

    try {
      await dispatch(ordersFetch(queryParams)).unwrap();
    } catch (error) {
      console.error("Failed to fetch orders:", error);
    }
  };

  const fetchOrdersStatDispatch = async () => {
    if (!isAuthenticated) {
      console.log("User not authenticated, skipping stats fetch");
      return;
    }

    try {
      await dispatch(statsFetch()).unwrap();
    } catch (error) {
      console.error("Failed to fetch stats:", error);
    }
  };

  const fetchUserProfileDispatch = async () => {
    if (!isAuthenticated) {
      console.log("User not authenticated, skipping profile fetch");
      return;
    }

    try {
      await dispatch(getUserProfile()).unwrap();
    } catch (error) {
      console.error("Failed to fetch user profile:", error);
    }
  };

  const getStatusColor = (status: any) => {
    switch (status) {
      case "DELIVERED":
        return "bg-green-100 text-green-800";
      case "SHIPPED":
        return "bg-blue-100 text-blue-800";
      case "PAID":
        return "bg-purple-100 text-purple-800";
      case "PENDING":
        return "bg-yellow-100 text-yellow-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const getStatusIcon = (status: any) => {
    switch (status) {
      case "DELIVERED":
        return <FaCheckCircle className="w-4 h-4" />;
      case "SHIPPED":
        return <FaTruck className="w-4 h-4" />;
      case "PAID":
        return <FaCreditCard className="w-4 h-4" />;
      case "PENDING":
        return <FaClock className="w-4 h-4" />;
      default:
        return <FaClock className="w-4 h-4" />;
    }
  };

  // Fetch data only when user is authenticated
  useEffect(() => {
    if (isAuthenticated) {
      fetchOrdersDispatch();
      fetchOrdersStatDispatch();
      fetchUserProfileDispatch();
    }
  }, [statusFilter, isAuthenticated]);

  // Close sidebar when tab changes on mobile
  const handleTabChange = (tab: string) => {
    setActiveTab(tab);
    setIsSidebarOpen(false);
  };

  // Show loading state while checking authentication
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gray-50 mt-20 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-teal-700 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading your dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 mt-30">
      <div className="max-w-7xl mx-auto px-4 py-8">
        {loading && (
          <div className="mb-4 bg-blue-50 border border-blue-200 text-blue-700 px-4 py-3 rounded">
            Loading dashboard data...
          </div>
        )}

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsSidebarOpen(!isSidebarOpen)}
          className="lg:hidden fixed bottom-6 right-6 z-50 bg-teal-700 text-white p-4 rounded-full shadow-lg hover:bg-teal-800 transition-colors"
          aria-label="Toggle menu"
        >
          <FaBars className="w-6 h-6" />
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          <LeftDashboard
            activeTab={activeTab}
            setActiveTab={handleTabChange}
            isSidebarOpen={isSidebarOpen}
            setIsSidebarOpen={setIsSidebarOpen}
          />
          <RightDashboard activeTab={activeTab} />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
