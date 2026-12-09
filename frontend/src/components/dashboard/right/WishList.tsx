import { useState, useEffect } from "react";
import { FaHeart, FaTrash, FaShoppingCart, FaTimes } from "react-icons/fa";
import { getItemImage } from "../utils/getImage";

// Define TypeScript interfaces for the data structures
interface WishlistItem {
  id: string;
  name: string;
  image?: string;
  productNo?: string;
  category?: string;
  subcategory?: string;
  description?: string;
  variantPrice?: number;
  basePrice?: number;
  status?: string;
  [key: string]: any; // For additional properties
}

interface ApiResponse {
  success: boolean;
  data?: WishlistItem[];
  message?: string;
}

export default function Wishlist() {
  const [wishlist, setWishlist] = useState<WishlistItem[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchWishlist();
  }, []);
  const Api = import.meta.env.VITE_API_URL_API;
  const fetchWishlist = async (): Promise<void> => {
    try {
      setLoading(true);
      const response = await fetch(`${Api}/user/wishlistPost`, {
        method: "GET",
        credentials: "include",
      });
      const data: ApiResponse = await response.json();
      if (data.success && data.data) {
        setWishlist(data.data);
      } else {
        setError(data.message || "Failed to load wishlist");
      }
    } catch (err) {
      setError("Failed to load wishlist");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const removeFromWishlist = async (productId: string): Promise<void> => {
    try {
      const response = await fetch(`/api/wishlist/${productId}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      });
      const data: ApiResponse = await response.json();
      if (data.success) {
        setWishlist(wishlist.filter((item) => item.id !== productId));
      }
    } catch (err) {
      console.error("Failed to remove from wishlist:", err);
    }
  };

  const clearWishlist = async (): Promise<void> => {
    if (
      !window.confirm("Are you sure you want to clear your entire wishlist?")
    ) {
      return;
    }
    try {
      const response = await fetch("/api/wishlist/clear", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      });
      const data: ApiResponse = await response.json();
      if (data.success) {
        setWishlist([]);
      }
    } catch (err) {
      console.error("Failed to clear wishlist:", err);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading your wishlist...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <FaTimes className="h-12 w-12 text-red-500 mx-auto" />
          <p className="mt-4 text-gray-600">{error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-teal-800">
              {/* <FaHeart
                className="h-8 w-8 text-red-500"
                style={{ fill: "#EF4444" }}
              /> */}
              My Wishlist
            </h2>
            <p className="text-gray-600 mt-1">
              {wishlist.length} {wishlist.length === 1 ? "item" : "items"}
            </p>
          </div>
          {wishlist.length > 0 && (
            <button
              onClick={clearWishlist}
              className="px-4 py-2 text-red-600 hover:text-red-700 hover:bg-red-50 rounded-lg transition-colors flex items-center gap-2"
            >
              <FaTrash className="h-4 w-4" />
              Clear All
            </button>
          )}
        </div>

        {/* Empty State */}
        {wishlist.length === 0 ? (
          <div className="bg-white rounded-lg shadow-sm p-12 text-center">
            <FaHeart className="h-16 w-16 text-gray-300 mx-auto mb-4" />
            <h2 className="text-2xl font-semibold text-gray-900 mb-2">
              Your wishlist is empty
            </h2>
            <p className="text-gray-600 mb-6">
              Start adding products you love to your wishlist!
            </p>
            <a
              href="/products"
              className="inline-block px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              Browse Products
            </a>
          </div>
        ) : (
          /* Products Grid */
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-6">
            {wishlist.map((product) => (
              <div
                key={product.id}
                className="bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow overflow-hidden group"
              >
                {/* Product Image */}
                <div className="relative aspect-square bg-gray-100">
                  {product.image ? (
                    <img
                      src={getItemImage(product.image)}
                      alt={product.name}
                      className="w-full h-full object-contain"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-gray-400">
                      No Image
                    </div>
                  )}
                  {/* Remove Button */}
                  <button
                    onClick={() => removeFromWishlist(product.id)}
                    className="absolute top-2 right-2 p-2 bg-white rounded-full shadow-md hover:bg-red-50 transition-colors opacity-0 group-hover:opacity-100"
                  >
                    <FaTrash className="h-4 w-4 text-red-600" />
                  </button>
                  {/* Status Badge */}
                  {product.status !== "active" && (
                    <div className="absolute top-2 left-2 px-2 py-1 bg-gray-800 text-white text-xs rounded">
                      {product.status}
                    </div>
                  )}
                </div>
                {/* Product Info */}
                <div className="p-4">
                  <div className="text-xs text-gray-500 mb-1">
                    {product.productNo}
                  </div>
                  <h3 className="font-semibold text-gray-900 mb-1 line-clamp-2">
                    {product.name}
                  </h3>
                  {product.category && (
                    <div className="text-sm text-gray-600 mb-2">
                      {product.category}
                      {product.subcategory && ` • ${product.subcategory}`}
                    </div>
                  )}
                  {product.description && (
                    <p className="text-sm text-gray-600 mb-3 line-clamp-2">
                      {product.description}
                    </p>
                  )}
                  <div className="flex items-center justify-between">
                    <div className="text-lg font-bold text-gray-900">
                      ₹{" "}
                      {product.variantPrice?.toFixed(2) ||
                        product.basePrice?.toFixed(2) ||
                        "N/A"}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
