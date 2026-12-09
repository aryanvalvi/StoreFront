import {
  FaBox,
  FaClock,
  FaCreditCard,
  FaSpinner,
  FaTruck,
} from "react-icons/fa6";
import { FaCheckCircle } from "react-icons/fa";
export const getStatusColor = (status: string) => {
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

export const getStatusIcon = (status: string) => {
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
