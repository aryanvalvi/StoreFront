import { useState, useEffect } from "react";
import { AiOutlineHeart, AiFillHeart } from "react-icons/ai";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import { Link, Links } from "react-router-dom";

const NewArrival = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const API_URL = import.meta.env.VITE_API_URL_API;

  useEffect(() => {
    fetchNewArrivals();
  }, []);

  const fetchNewArrivals = async () => {
    try {
      setLoading(true);
      const response = await fetch(
        `${API_URL}/get-all-products?page=1&limit=10&sortBy=createdAt&sortOrder=desc&status=active`
      );

      if (!response.ok) {
        throw new Error("Failed to fetch products");
      }

      const result = await response.json();

      if (result.success) {
        setProducts(result.data);
      } else {
        throw new Error(result.message || "Failed to fetch products");
      }
    } catch (err: any) {
      setError(err.message);
      console.error("Error fetching new arrivals:", err);
    } finally {
      setLoading(false);
    }
  };

  // Fixed function to get product image
  const getProductImage = (product: any) => {
    if (product.variants && product.variants.length > 0) {
      const firstVariant = product.variants[0];
      if (firstVariant.images && firstVariant.images.length > 0) {
        // Use filePath instead of imageUrl (based on your Prisma schema)
        const imagePath = firstVariant.images[0].filePath;
        return imagePath || "/images/products/placeholder.png";
      }
    }
    return "/images/products/placeholder.png";
  };

  // Helper function to construct the full image URL
  const getImageUrl = (imagePath: any) => {
    if (!imagePath) return "/images/products/placeholder.png";

    // If already a full URL, return as is
    if (imagePath.startsWith("http")) return imagePath;

    // Safely extract filename
    const filename = imagePath.split("\\").pop()?.split("/").pop();

    if (!filename) return "/images/products/placeholder.png";

    return `${API_URL}/uploads/products/${filename}`;
  };

  const getProductPrice = (product: any) => {
    if (product.variants && product.variants.length > 0) {
      const prices = product.variants
        .map((v: any) => v.price)
        .filter((p: any) => p > 0);
      if (prices.length > 0) {
        const minPrice = Math.min(...prices);
        return `₹${minPrice.toLocaleString("en-IN")}`;
      }
    }
    return "Price unavailable";
  };

  if (loading) {
    return (
      <div className="mb-20 mt-5 md:mt-40">
        <h1 className="text-[#0E333D] text-[40px] flex w-full items-center justify-center font-medium mt-[85px] mb-[40px] md:mb-[60px]">
          New Arrivals
        </h1>
        <div className="flex items-center justify-center py-20">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#0E333D]"></div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="mb-20 mt-5 md:mt-40">
        <h1 className="text-[#0E333D] text-[40px] flex w-full items-center justify-center font-medium mt-[85px] mb-[40px] md:mb-[60px]">
          New Arrivals
        </h1>
        <div className="flex items-center justify-center py-20">
          <p className="text-red-500">Error: {error}</p>
        </div>
      </div>
    );
  }

  if (products.length === 0) {
    return (
      <div className="mb-20 mt-5 md:mt-40">
        <h1 className="text-[#0E333D] text-[40px] flex w-full items-center justify-center font-medium mt-[85px] mb-[40px] md:mb-[60px]">
          New Arrivals
        </h1>
        <div className="flex items-center justify-center py-20">
          <p className="text-gray-500">No products available</p>
        </div>
      </div>
    );
  }

  return (
    <div className="mb-20 mt-5 md:mt-40">
      <h1 className="text-[#0E333D] text-[40px] flex w-full items-center justify-center font-medium mt-[85px] mb-[40px] md:mb-[60px]">
        New Arrivals
      </h1>

      <div className="px-4">
        <Swiper
          modules={[Navigation, Autoplay]}
          navigation={{
            prevEl: "#prev-btn",
            nextEl: "#next-btn",
          }}
          autoplay={{
            delay: 3000,
            disableOnInteraction: false,
          }}
          spaceBetween={20}
          slidesPerView={4}
          loop={products.length > 4}
          breakpoints={{
            0: { slidesPerView: 1 },
            640: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
            1280: { slidesPerView: 4 },
          }}
          style={{ paddingBottom: "0", marginBottom: "0" }}
        >
          {products.map((product: any, index) => {
            const productImagePath = getProductImage(product);
            const productImageUrl = getImageUrl(productImagePath);
            const productPrice = getProductPrice(product);

            return (
              <SwiperSlide
                key={product.id}
                style={{ height: "auto" }}
                className="pb-10"
              >
                <Link to={`products/${product.id}`}>
                  <div className="shadow-xl flex flex-col items-center justify-center p-6 rounded-2xl relative h-full cursor-pointer hover:shadow-2xl hover:-translate-y-2 transform transition duration-300 ease-in-out">
                    <img
                      src={productImageUrl}
                      width={100}
                      height={100}
                      className="h-70 w-70 object-contain"
                      alt={product.name}
                    />
                    <div className="mt-4">
                      <p className="text-[22px] font-medium">{productPrice}</p>
                      {product.variants && product.variants.length > 1 && (
                        <p className="text-gray-500 text-sm">
                          {product.variants.length} variants
                        </p>
                      )}
                    </div>
                    <p className="text-center mt-2 text-[#606060] truncate w-full px-2">
                      {product.name}
                    </p>
                    {/* <div className="absolute top-4 right-4 cursor-pointer hover:text-red-500 transition-colors">
                      <AiOutlineHeart size={24} />
                    </div> */}
                  </div>
                </Link>
              </SwiperSlide>
            );
          })}
        </Swiper>
      </div>

      <div className="flex items-center justify-center font-bold mt-[15px] mb-[60px] cursor-pointer">
        <Link to="/products?first=yes">
          <h1 className="btn-primary font-medium px-6 py-3">
            VIEW ALL PRODUCT
          </h1>
        </Link>
      </div>
    </div>
  );
};

export default NewArrival;
