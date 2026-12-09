import Overview from "./Overview";
import Orders from "./Orders";
import Profile from "./Profile";
import Settings from "./Settings";
import { FaHeart } from "react-icons/fa6";
import Wishlist from "./WishList";

const RightDashboard = ({ activeTab }: any) => {
  return (
    <div className="lg:col-span-3">
      {activeTab === "overview" && <Overview></Overview>}
      {activeTab === "orders" && <Orders></Orders>}
      {activeTab === "profile" && <Profile></Profile>}
      {activeTab === "settings" && <Settings></Settings>}
      {activeTab === "wishlist" && (
        // <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-12 text-center">
        //   <FaHeart className="w-16 h-16 text-gray-300 mx-auto mb-4" />
        //   <h3 className="text-xl font-semibold text-gray-900 mb-2">
        //     Your Wishlist is Empty
        //   </h3>
        //   <p className="text-gray-500 mb-6">
        //     Start adding items you love to your wishlist
        //   </p>
        //   <button className="px-6 py-3 bg-teal-700 text-white rounded-lg hover:bg-teal-800 transition-colors font-medium">
        //     Browse Products
        //   </button>
        // </div>
        <Wishlist></Wishlist>
      )}
    </div>
  );
};

export default RightDashboard;
