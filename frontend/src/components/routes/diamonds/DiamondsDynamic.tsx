import { useState, useEffect } from "react";
import type { MouseEvent } from "react";

import { motion } from "motion/react";
import { AiOutlineLeft, AiOutlineShoppingCart } from "react-icons/ai";
import { useParams } from "react-router-dom";

// Define TypeScript interfaces for the data structures
interface DiamondImage {
  id: string;
  filePath: string;
  filename: string;
  imageOrder: number;
  createdAt: string;
}

interface DiamondData {
  id: string;
  name: string;
  description?: string;
  productNo: string;
  basePrice: number;
  stockQty: number;
  carat: number;
  shape: string;
  color: string;
  clarity: string;
  cut: string;
  images?: DiamondImage[];
  [key: string]: any; // For additional properties
}

interface MousePosition {
  x: number;
  y: number;
}

const DiamondsDynamic = () => {
  const { id } = useParams<{ id: string }>();
  const [diamondData, setDiamondData] = useState<DiamondData | null>(null);
  const [selectedImage, setSelectedImage] = useState<number>(0);
  const [loading, setLoading] = useState<boolean>(true);
  const [mousePosition, setMousePosition] = useState<MousePosition>({
    x: 0,
    y: 0,
  });
  const [isHovering, setIsHovering] = useState<boolean>(false);

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setMousePosition({ x, y });
  };
  const Api = import.meta.env.VITE_API_URL_API;
  // Fetch Single diamond Data
  const fetchDiamond = async (): Promise<void> => {
    try {
      setLoading(true);

      const res = await fetch(`${Api}/diamonds/${id}`, {
        method: "GET",
        credentials: "include",
      });

      const json = await res.json();

      // NEW: correct API response (json.data NOT data array)
      if (json.success && json.data) {
        setDiamondData(json.data);
      }
    } catch (error) {
      console.error("Error fetching diamond:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (id) {
      fetchDiamond();
    }
  }, [id]);

  // Clean backend Windows paths → return correct URL
  // const getImageUrl = (filePath: string): string => {
  //   if (!filePath) return "/placeholder.jpg";
  //   const fileName = filePath.split("\\").pop().split("/").pop();
  //   return `${Api}/uploads/products/${fileName}`;
  // };
  const getImageUrl = (filePath: string): string => {
    const filename = filePath.split("\\").pop()?.split("/").pop() ?? "";
    return `${Api}/uploads/products/${filename}`;
  };

  if (loading) {
    return (
      <div className="min-h-screen pt-32 flex items-center justify-center text-gray-600 text-xl">
        Loading diamond details...
      </div>
    );
  }

  if (!diamondData) {
    return (
      <div className="min-h-screen pt-32 flex items-center justify-center text-gray-600 text-md">
        Diamond not found
      </div>
    );
  }

  // sort images by imageOrder
  const sortedImages = [...(diamondData.images || [])].sort(
    (a, b) => (a.imageOrder || 0) - (b.imageOrder || 0)
  );

  const displayImages = sortedImages.map((img) => getImageUrl(img.filePath));

  return (
    <div className="min-h-screen bg-white pt-32 px-4 md:px-8 lg:px-16 mb-10">
      <div className="max-w-[1400px] mx-auto">
        <a href="/diamonds">
          <button className="flex items-center gap-2 text-gray-700 hover:text-[#523A25] transition-colors mb-8">
            <AiOutlineLeft size={16} />
            <span className="font-medium text-sm">Back to Diamonds</span>
          </button>
        </a>

        <div className="grid grid-cols-1 lg:grid-cols-[60%_40%] gap-12">
          {/* Left Side - Images */}
          <div className="shadow-xl">
            <div className="rounded-3xl overflow-hidden mb-6 bg-[#FAFAFA]">
              <div
                onMouseMove={handleMouseMove}
                onMouseEnter={() => setIsHovering(true)}
                onMouseLeave={() => setIsHovering(false)}
                className="w-full h-[500px] flex items-center justify-center overflow-hidden relative"
              >
                {displayImages.length > 0 ? (
                  <img
                    src={displayImages[selectedImage]}
                    className="w-full h-full object-contain p-4 transition-transform duration-300 ease-out"
                    alt={diamondData.name}
                    style={{
                      transform: isHovering ? "scale(1.4)" : "scale(1)",
                      transformOrigin: `${mousePosition.x}% ${mousePosition.y}%`,
                    }}
                  />
                ) : (
                  <div className="text-gray-400">No image available</div>
                )}
              </div>
            </div>

            {displayImages.length > 1 && (
              <div className="flex gap-4 justify-center mb-10 flex-wrap">
                {displayImages.map((img, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedImage(index)}
                    className={`w-20 h-20 rounded-xl overflow-hidden border-2 transition-all ${
                      selectedImage === index
                        ? "border-[#523A25] scale-105"
                        : "border-gray-200 hover:border-gray-400"
                    }`}
                  >
                    <img src={img} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right Side - Details */}
          <div>
            <h1 className="text-3xl font-medium text-[#161C2D] ">
              {diamondData.name}
            </h1>
            <p className="text-sm text-neutral-500 mb-3">
              {diamondData.description}
            </p>
            <p className="flex items-center gap-5 text-sm text-neutral-900 mb-4">
              <span>Product No: </span> <span> {diamondData.productNo}</span>
            </p>

            {/* Price */}
            <div className="flex items-center gap-3 mb-2">
              <span className="text-2xl font-medium text-[#161C2D]">
                ₹{diamondData.basePrice.toLocaleString()}
              </span>
            </div>

            <p className="text-sm text-green-600 mb-0">
              {diamondData.stockQty > 0 ? "In Stock" : "Out of Stock"}
            </p>

            <div className="border-t border-gray-200 my-6"></div>

            {/* Diamond Specs */}
            <div className="mb-6">
              <h3 className="text-lg font-medium text-[#161C2D] mb-4">
                Diamond Specifications
              </h3>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <p className="text-lg font-medium">{diamondData.carat}ct</p>
                  <p className="text-gray-500 text-xs">Carat</p>
                </div>
                <div>
                  <p className="text-lg font-medium capitalize">
                    {diamondData.shape}
                  </p>
                  <p className="text-gray-500 text-xs">Shape</p>
                </div>
                <div>
                  <p className="text-lg font-medium uppercase">
                    {diamondData.color}
                  </p>
                  <p className="text-gray-500 text-xs">Color</p>
                </div>
                <div>
                  <p className="text-lg font-medium uppercase">
                    {diamondData.clarity}
                  </p>
                  <p className="text-gray-500 text-xs">Clarity</p>
                </div>
                <div>
                  <p className="text-lg font-medium capitalize">
                    {diamondData.cut}
                  </p>
                  <p className="text-gray-500 text-xs">Cut</p>
                </div>
              </div>
            </div>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full bg-[#0F3D3E] hover:bg-[#0a2d2e] text-white py-4 rounded-xl font-medium text-lg flex items-center justify-center gap-3 transition-all shadow-lg"
            >
              <AiOutlineShoppingCart size={24} /> ADD TO CART
            </motion.button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DiamondsDynamic;
