// Overview.tsx - Mobile Responsive
import { useEffect, useState } from "react";
import { FaCheckCircle } from "react-icons/fa";
import {
  FaBox,
  FaClock,
  FaCreditCard,
  FaSpinner,
  FaTruck,
} from "react-icons/fa6";
import { getStatusColor, getStatusIcon } from "../utils/orderStatus";
import {
  useAppDispatch,
  useAppSelector,
} from "../../../ReduxStore/hook/ReduxCustomHook";

const Overview = () => {
  const [statusFilter, setStatusFilter] = useState("all");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const dispatch = useAppDispatch();
  const { orders, pagination } = useAppSelector(
    (state) => state.dashboardSliceReducer.orders.data
  );
  const orderStats = useAppSelector(
    (state) => state.dashboardSliceReducer.orderStats.data
  );

  const userData = {
    id: "usr_123",
    name: "Aryan",
    email: "owner@storefront.in",
    address: "123 Main Street, Mumbai, Maharashtra 400001",
    role: "CUSTOMER",
    createdAt: "2024-01-15",
  };

  useEffect(() => {
    if (!orders) {
      setLoading(true);
    } else {
      setLoading(false);
    }
  }, [statusFilter, orders]);

  return (
    <div className="space-y-4 md:space-y-6">
      {/* Welcome Banner - Responsive padding and text */}
      <div className="bg-gradient-to-r from-[#0E333D] to-teal-800 rounded-lg md:rounded-xl p-6 md:p-8 text-white">
        <h2 className="text-xl md:text-2xl lg:text-3xl font-bold mb-2">
          Welcome back, {userData.name}!
        </h2>
        <p className="text-sm md:text-base text-teal-100">
          Manage your orders, profile, and preferences
        </p>
      </div>

      {/* Stats Grid - Responsive columns */}
      {orderStats ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          <div className="bg-white rounded-lg p-4 md:p-6 shadow-sm border border-gray-200">
            <div className="flex items-center justify-between mb-3 md:mb-4">
              <FaBox className="w-6 h-6 md:w-8 md:h-8 text-teal-700" />
              <span className="text-2xl md:text-3xl font-bold text-gray-900">
                {orderStats.totalOrders}
              </span>
            </div>
            <h3 className="text-gray-600 text-xs md:text-sm font-medium">
              Total Orders
            </h3>
          </div>

          <div className="bg-white rounded-lg p-4 md:p-6 shadow-sm border border-gray-200">
            <div className="flex items-center justify-between mb-3 md:mb-4">
              <FaTruck className="w-6 h-6 md:w-8 md:h-8 text-blue-600" />
              <span className="text-2xl md:text-3xl font-bold text-gray-900">
                {orderStats.shippedOrders}
              </span>
            </div>
            <h3 className="text-gray-600 text-xs md:text-sm font-medium">
              In Transit
            </h3>
          </div>

          <div className="bg-white rounded-lg p-4 md:p-6 shadow-sm border border-gray-200 sm:col-span-2 lg:col-span-1">
            <div className="flex items-center justify-between mb-3 md:mb-4">
              <FaCheckCircle className="w-6 h-6 md:w-8 md:h-8 text-green-600" />
              <span className="text-2xl md:text-3xl font-bold text-gray-900">
                {orderStats.deliveredOrders}
              </span>
            </div>
            <h3 className="text-gray-600 text-xs md:text-sm font-medium">
              Delivered
            </h3>
          </div>
        </div>
      ) : (
        <div className="flex justify-center py-8">
          <FaSpinner className="w-6 h-6 md:w-8 md:h-8 animate-spin text-teal-700" />
        </div>
      )}

      {/* Recent Orders - Responsive spacing */}
      <div className="bg-white rounded-lg p-4 md:p-6 shadow-sm border border-gray-200">
        <h3 className="text-base md:text-lg font-semibold mb-3 md:mb-4 text-teal-800">
          Recent Orders
        </h3>
        {loading ? (
          <div className="flex justify-center py-8">
            <FaSpinner className="w-6 h-6 md:w-8 md:h-8 animate-spin text-teal-700" />
          </div>
        ) : orders?.length > 0 ? (
          <div className="space-y-3">
            {orders.slice(0, 3).map((order: any) => (
              <div
                key={order.id}
                className="flex flex-col sm:flex-row sm:items-center justify-between p-3 md:p-4 bg-gray-50 rounded-lg hover:bg-teal-50 transition-colors cursor-pointer border border-transparent hover:border-teal-200 gap-3 sm:gap-4"
              >
                <div className="flex items-center gap-3 md:gap-4">
                  <div
                    className={`p-2 rounded-lg ${getStatusColor(order.status)}`}
                  >
                    {getStatusIcon(order.status)}
                  </div>
                  <div>
                    <p className="font-medium text-sm md:text-base text-gray-900">
                      Order #{order.id}
                    </p>
                    <p className="text-xs md:text-sm text-gray-500">
                      {new Date(order.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                </div>
                <div className="flex items-center justify-between sm:flex-col sm:items-end sm:text-right">
                  <p className="font-semibold text-sm md:text-base text-gray-900">
                    ₹{order.totalPrice.toLocaleString()}
                  </p>
                  <span
                    className={`text-xs px-2 py-1 rounded-full ${getStatusColor(
                      order.status
                    )}`}
                  >
                    {order.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-center text-gray-500 py-8 text-sm md:text-base">
            No orders found
          </p>
        )}
      </div>
    </div>
  );
};

export default Overview;
