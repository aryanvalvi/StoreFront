// Orders.tsx - Mobile Responsive
import React, { useEffect, useState } from "react";
import { FaShoppingBag } from "react-icons/fa";
import {
  FaBox,
  FaClock,
  FaCreditCard,
  FaSpinner,
  FaTruck,
} from "react-icons/fa6";
import { getStatusColor, getStatusIcon } from "../utils/orderStatus";
import { getItemImage } from "../utils/getImage";
import { useAppSelector } from "../../../ReduxStore/hook/ReduxCustomHook";

interface OrderItem {
  id: string;
  name: string;
  quantity: number;
  price: number;
  image?: string;
  metalType?: string;
  [key: string]: any;
}

interface Order {
  id: string;
  createdAt: string;
  totalPrice: number;
  status: string;
  trackingNumber?: string;
  items: OrderItem[];
  [key: string]: any;
}

interface Pagination {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

interface OrderData {
  orders: Order[];
  pagination: Pagination;
}

const Orders: React.FC = () => {
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const { orders, pagination } = useAppSelector(
    (state): OrderData => state.dashboardSliceReducer.orders.data
  );

  const handleStatusFilterChange = (
    e: React.ChangeEvent<HTMLSelectElement>
  ) => {
    const value = e.target.value.toLowerCase();
    setStatusFilter(value === "all orders" ? "all" : value);
  };

  useEffect(() => {
    if (!orders) {
      setLoading(true);
    } else {
      setLoading(false);
    }
  }, [orders]);

  return (
    <div className="space-y-4 md:space-y-6">
      {/* Header - Responsive flex direction */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-4">
        <h2 className="text-xl md:text-2xl font-bold text-teal-800">
          My Orders
        </h2>
        <select
          onChange={handleStatusFilterChange}
          className="w-full sm:w-auto px-3 md:px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent bg-white text-sm md:text-base"
        >
          <option>All Orders</option>
          <option>Pending</option>
          <option>Shipped</option>
          <option>Delivered</option>
        </select>
      </div>

      {loading ? (
        <div className="flex justify-center py-12">
          <FaSpinner className="w-8 h-8 md:w-12 md:h-12 animate-spin text-teal-700" />
        </div>
      ) : error ? (
        <div className="bg-red-50 border border-red-200 rounded-lg p-4 md:p-6 text-center">
          <p className="text-red-600 text-sm md:text-base">{error}</p>
          <button
            onClick={() => {}}
            className="mt-4 px-4 py-2 bg-teal-700 text-white rounded-lg hover:bg-teal-800 text-sm md:text-base"
          >
            Retry
          </button>
        </div>
      ) : orders.length > 0 ? (
        <div className="space-y-4">
          {orders.map((order) => (
            <div
              key={order.id}
              className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden"
            >
              {/* Order Header - Responsive layout */}
              <div className="bg-teal-50 px-4 md:px-6 py-3 md:py-4 border-b border-teal-100">
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-6">
                  <div className="grid grid-cols-3 gap-3 sm:flex sm:items-center sm:gap-4 md:gap-6 w-full sm:w-auto">
                    <div>
                      <p className="text-xs text-teal-700 font-medium">
                        Order ID
                      </p>
                      <p className="font-semibold text-xs md:text-sm text-gray-900 truncate">
                        {order.id}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-teal-700 font-medium">Date</p>
                      <p className="font-medium text-xs md:text-sm text-gray-900">
                        {new Date(order.createdAt).toLocaleDateString("en-US", {
                          month: "short",
                          day: "numeric",
                        })}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-teal-700 font-medium">Total</p>
                      <p className="font-medium text-xs md:text-sm text-gray-900">
                        ₹{order.totalPrice.toLocaleString()}
                      </p>
                    </div>
                  </div>
                  <span
                    className={`flex items-center gap-2 px-3 py-1 rounded-full text-xs md:text-sm font-medium whitespace-nowrap ${getStatusColor(
                      order.status
                    )}`}
                  >
                    {getStatusIcon(order.status)}
                    {order.status}
                  </span>
                </div>
              </div>

              {/* Order Items - Responsive padding */}
              <div className="p-4 md:p-6">
                <div className="space-y-3">
                  {order.items.map((item, idx) => (
                    <div
                      key={idx}
                      className="flex items-center justify-between gap-3"
                    >
                      <div className="flex items-center gap-3 md:gap-4 flex-1 min-w-0">
                        {item.image ? (
                          <img
                            src={getItemImage(item.image)}
                            alt={item.name}
                            className="w-12 h-12 md:w-16 md:h-16 object-contain rounded-lg flex-shrink-0"
                          />
                        ) : (
                          <div className="w-12 h-12 md:w-16 md:h-16 bg-teal-100 rounded-lg flex items-center justify-center flex-shrink-0">
                            <FaShoppingBag className="w-4 h-4 md:w-6 md:h-6 text-teal-700" />
                          </div>
                        )}
                        <div className="min-w-0 flex-1">
                          <p className="font-medium text-sm md:text-base text-gray-900 truncate">
                            {item.name}
                          </p>
                          <p className="text-xs md:text-sm text-gray-500">
                            Quantity: {item.quantity}
                          </p>
                          {item.metalType && (
                            <p className="text-xs text-gray-400">
                              {item.metalType}
                            </p>
                          )}
                        </div>
                      </div>
                      <p className="font-semibold text-sm md:text-base text-gray-900 flex-shrink-0">
                        ₹{item.price.toLocaleString()}
                      </p>
                    </div>
                  ))}
                </div>

                {/* Tracking - Responsive layout */}
                {order.trackingNumber && (
                  <div className="mt-4 pt-4 border-t border-gray-200">
                    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                      <div>
                        <p className="text-xs md:text-sm text-gray-500">
                          Tracking Number
                        </p>
                        <p className="font-medium text-sm md:text-base text-gray-900">
                          {order.trackingNumber}
                        </p>
                      </div>
                      <button className="w-full sm:w-auto px-4 py-2 bg-teal-700 text-white rounded-lg hover:bg-teal-800 transition-colors text-sm font-medium">
                        Track Order
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8 md:p-12 text-center">
          <FaBox className="w-12 h-12 md:w-16 md:h-16 text-gray-300 mx-auto mb-4" />
          <h3 className="text-lg md:text-xl font-semibold text-gray-900 mb-2">
            No Orders Found
          </h3>
          <p className="text-sm md:text-base text-gray-500 mb-6">
            You haven't placed any orders yet
          </p>
          <button className="px-6 py-3 bg-teal-700 text-white rounded-lg hover:bg-teal-800 transition-colors font-medium text-sm md:text-base">
            Start Shopping
          </button>
        </div>
      )}
    </div>
  );
};

export default Orders;
