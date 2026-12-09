// "use client";
// import React, { useEffect, useState } from "react";
// import { motion, AnimatePresence } from "motion/react";
// import {
//   AiOutlineHeart,
//   AiFillHeart,
//   AiOutlineLeft,
//   AiOutlineRight,
//   AiOutlineClose,
// } from "react-icons/ai";

// const GemstoneList = ({
//   gemstones,
//   loading,
//   pagination,
//   currentPage,
//   onPageChange,
//   gemstoneType,
//   onSortChange
// }) => {
//   const [favorites, setFavorites] = useState([]);
//   const [currentImageIndex, setCurrentImageIndex] = useState({});
//   const [sortBy, setSortBy] = useState("basePrice-asc");

//   // Initialize image indices whenever gemstones change
//   useEffect(() => {
//     if (gemstones && gemstones.length > 0) {
//       const initialImageIndices = {};
//       gemstones.forEach((gemstone) => {
//         // Keep existing index if it exists, otherwise start at 0
//         initialImageIndices[gemstone.id] = currentImageIndex[gemstone.id] || 0;
//       });
//       setCurrentImageIndex(initialImageIndices);
//     }
//   }, [gemstones]);

//   const toggleFavorite = (id) => {
//     setFavorites((prev) =>
//       prev.includes(id) ? prev.filter((fav) => fav !== id) : [...prev, id]
//     );
//   };

//   // Get image URL
//   const getImageUrl = (filePath) => {
//     if (!filePath) return "/images/placeholder.png";
//     const filename = filePath.split("\\").pop().split("/").pop();
//     return `http://localhost:5000/uploads/products/${filename}`;
//   };

//   // Get all images for gemstone
//   const getGemstoneImages = (gemstone) => {
//     if (gemstone?.images && gemstone.images.length > 0) {
//       return gemstone.images.sort((a, b) => a.imageOrder - b.imageOrder);
//     }
//     return [];
//   };

//   // Get current display image
//   const getCurrentDisplayImage = (gemstone) => {
//     const images = getGemstoneImages(gemstone);
//     if (images.length > 0) {
//       const currentIndex = currentImageIndex[gemstone.id] || 0;
//       return getImageUrl(images[currentIndex].filePath);
//     }
//     return "/images/placeholder.png";
//   };

//   // Navigate to next image
//   const handleNextImage = (e, gemstoneId) => {
//     e.preventDefault();
//     e.stopPropagation();
//     const gemstone = gemstones.find((g) => g.id === gemstoneId);
//     if (!gemstone) return;

//     const images = getGemstoneImages(gemstone);
//     const totalImages = images.length;
//     if (totalImages <= 1) return;

//     setCurrentImageIndex((prev) => {
//       const current = prev[gemstoneId] || 0;
//       return {
//         ...prev,
//         [gemstoneId]: (current + 1) % totalImages,
//       };
//     });
//   };

//   // Navigate to previous image
//   const handlePrevImage = (e, gemstoneId) => {
//     e.preventDefault();
//     e.stopPropagation();
//     const gemstone = gemstones.find((g) => g.id === gemstoneId);
//     if (!gemstone) return;

//     const images = getGemstoneImages(gemstone);
//     const totalImages = images.length;
//     if (totalImages <= 1) return;

//     setCurrentImageIndex((prev) => {
//       const current = prev[gemstoneId] || 0;
//       return {
//         ...prev,
//         [gemstoneId]: current === 0 ? totalImages - 1 : current - 1,
//       };
//     });
//   };

//   // Handle sort change
//   const handleSortChange = (e) => {
//     const value = e.target.value;
//     setSortBy(value);

//     // If parent provides sort handler, use it
//     if (onSortChange) {
//       const [field, order] = value.split("-");
//       onSortChange(field, order);
//     }
//   };

//   return (
//     <div className="min-h-screen px-4 md:px-8 lg:px-8 mb-20">
//       {/* Page Title */}
//       <div className="max-w-[1920px] mx-auto mb-2">
//         <div className="flex items-center justify-between">
//           <div>
//             <h1 className="text-2xl md:text-3xl font-medium text-[#161C2D]">
//               {gemstoneType ? `${gemstoneType} Gemstones` : "All Gemstones"}
//             </h1>
//             <p className="text-sm text-gray-600 mt-2">
//               {loading ? (
//                 "Loading..."
//               ) : (
//                 `${pagination.totalCount || 0} gemstones available`
//               )}
//             </p>
//           </div>
//           <div className="flex items-center gap-4">
//             <div className="flex items-center gap-2">
//               <span className="text-sm text-gray-600">Sort By:</span>
//               <select
//                 value={sortBy}
//                 onChange={handleSortChange}
//                 className="px-3 py-1.5 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#d4af37]"
//               >
//                 <option value="basePrice-asc">Price: Low to High</option>
//                 <option value="basePrice-desc">Price: High to Low</option>
//                 <option value="carat-asc">Carat: Low to High</option>
//                 <option value="carat-desc">Carat: High to Low</option>
//                 <option value="name-asc">Name: A to Z</option>
//                 <option value="name-desc">Name: Z to A</option>
//               </select>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Gemstones Grid */}
//       <div className="max-w-[1920px] mx-auto">
//         {loading ? (
//           <div className="text-center py-20">
//             <div className="inline-block animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-[#0E333D]"></div>
//             <p className="text-gray-500 text-lg mt-4">Loading gemstones...</p>
//           </div>
//         ) : !gemstones || gemstones.length === 0 ? (
//           <div className="text-center py-20">
//             <div className="mb-4">
//               <svg
//                 className="mx-auto h-16 w-16 text-gray-400"
//                 fill="none"
//                 viewBox="0 0 24 24"
//                 stroke="currentColor"
//               >
//                 <path
//                   strokeLinecap="round"
//                   strokeLinejoin="round"
//                   strokeWidth={2}
//                   d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4"
//                 />
//               </svg>
//             </div>
//             <p className="text-gray-500 text-lg font-medium">No gemstones found</p>
//             <p className="text-gray-400 text-sm mt-2">
//               Try adjusting your filters to see more results
//             </p>
//           </div>
//         ) : (
//           <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
//             {gemstones.map((gemstone) => {
//               const images = getGemstoneImages(gemstone);
//               const imagesCount = images.length;
//               const currentIndex = currentImageIndex[gemstone.id] || 0;

//               return (
//                 <motion.div
//                   key={gemstone.id}
//                   initial={{ opacity: 0, y: 20 }}
//                   animate={{ opacity: 1, y: 0 }}
//                   transition={{ duration: 0.3 }}
//                   className="bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden group"
//                 >
//                   {/* Gemstone Image Container */}
//                   <div className="relative bg-white aspect-square overflow-hidden">
//                     {/* Navigation Arrows */}
//                     {imagesCount > 1 && (
//                       <>
//                         <button
//                           onClick={(e) => handlePrevImage(e, gemstone.id)}
//                           className="absolute left-2 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity z-10 shadow-lg"
//                         >
//                           <AiOutlineLeft size={20} className="text-gray-700" />
//                         </button>
//                         <button
//                           onClick={(e) => handleNextImage(e, gemstone.id)}
//                           className="absolute right-2 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity z-10 shadow-lg"
//                         >
//                           <AiOutlineRight size={20} className="text-gray-700" />
//                         </button>
//                       </>
//                     )}

//                     {/* Image Counter */}
//                     {imagesCount > 1 && (
//                       <div className="absolute bottom-2 left-1/2 -translate-x-1/2 z-10 bg-black/50 text-white text-xs px-3 py-1 rounded-full">
//                         {currentIndex + 1} / {imagesCount}
//                       </div>
//                     )}

//                     {/* Gemstone Type Badge */}
//                     <div className="absolute top-2 left-2 bg-[#d4af37] z-10 text-white text-xs px-2 py-1 rounded-full font-medium">
//                       {gemstone.carat} Carat
//                     </div>

//                     {/* Shape Badge */}
//                     <div className="absolute top-10 left-2 bg-gray-800/80 z-10 text-white text-xs px-2 py-1 rounded-full font-medium">
//                       {gemstone.shape.charAt(0).toUpperCase() + gemstone.shape.slice(1)}
//                     </div>

//                     {/* Favorite Button */}
//                     <button
//                       onClick={(e) => {
//                         e.preventDefault();
//                         e.stopPropagation();
//                         toggleFavorite(gemstone.id);
//                       }}
//                       className="absolute top-2 right-2 bg-white/80 hover:bg-white p-2 rounded-full transition-all z-10 shadow-lg"
//                     >
//                       {favorites.includes(gemstone.id) ? (
//                         <AiFillHeart size={20} className="text-red-500" />
//                       ) : (
//                         <AiOutlineHeart size={20} className="text-gray-600" />
//                       )}
//                     </button>

//                     {/* Gemstone Image */}
//                     <a href={`/gemstones/${gemstone.id}`}>
//                       <img
//                         src={getCurrentDisplayImage(gemstone)}
//                         alt={gemstone.name}
//                         className="w-full h-full object-contain transition-opacity duration-300"
//                         onError={(e) => {
//                           e.target.src = "/images/placeholder.png";
//                         }}
//                       />
//                     </a>
//                   </div>

//                   {/* Gemstone Info */}
//                   <div className="p-4 bg-neutral-50">
//                     {/* Product Number & Gemstone Type */}
//                     <div className="flex items-center gap-2 mb-2 flex-wrap">
//                       <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded">
//                         {gemstone.productNo}
//                       </span>
//                       <span className="text-xs text-gray-500 bg-blue-50 px-2 py-1 rounded">
//                         {gemstone.gemstone}
//                       </span>
//                     </div>

//                     {/* Gemstone Name */}
//                     <a href={`/gemstones/${gemstone.id}`}>
//                       <h3 className="text-sm font-medium text-gray-700 hover:text-[#523A25] transition-colors cursor-pointer mb-2 line-clamp-2 min-h-[2.5rem]">
//                         {gemstone.name}
//                       </h3>
//                     </a>

//                     {/* Price */}
//                     <div className="flex items-center justify-between">
//                       <span className="text-lg font-semibold text-[#161C2D]">
//                         ₹{gemstone.basePrice.toLocaleString()}
//                       </span>
//                       {gemstone.stockQty && (
//                         <span className={`text-xs px-2 py-1 rounded ${
//                           gemstone.stockQty > 5
//                             ? 'bg-green-50 text-green-700'
//                             : 'bg-orange-50 text-orange-700'
//                         }`}>
//                           {gemstone.stockQty > 5 ? 'In Stock' : `Only ${gemstone.stockQty} left`}
//                         </span>
//                       )}
//                     </div>
//                   </div>
//                 </motion.div>
//               );
//             })}
//           </div>
//         )}

//         {/* Pagination */}
//         {pagination && pagination.totalPages > 1 && !loading && (
//           <div className="flex items-center justify-center gap-2 mt-12">
//             <button
//               onClick={() => onPageChange(currentPage - 1)}
//               disabled={!pagination.hasPrevPage}
//               className="px-4 py-2 border border-gray-300 rounded-md disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50 transition-colors"
//             >
//               Previous
//             </button>

//             <div className="flex items-center gap-2">
//               {[...Array(pagination.totalPages)].map((_, idx) => {
//                 const pageNum = idx + 1;
//                 // Show first page, last page, current page, and pages around current
//                 const showPage =
//                   pageNum === 1 ||
//                   pageNum === pagination.totalPages ||
//                   Math.abs(pageNum - pagination.currentPage) <= 1;

//                 if (!showPage) {
//                   // Show ellipsis once between gaps
//                   if (pageNum === 2 && pagination.currentPage > 3) {
//                     return <span key={idx} className="px-2">...</span>;
//                   }
//                   if (pageNum === pagination.totalPages - 1 && pagination.currentPage < pagination.totalPages - 2) {
//                     return <span key={idx} className="px-2">...</span>;
//                   }
//                   return null;
//                 }

//                 return (
//                   <button
//                     key={idx}
//                     onClick={() => onPageChange(pageNum)}
//                     className={`px-3 py-1 rounded-md transition-colors ${
//                       pagination.currentPage === pageNum
//                         ? 'bg-[#d4af37] text-white'
//                         : 'border border-gray-300 hover:bg-gray-50'
//                     }`}
//                   >
//                     {pageNum}
//                   </button>
//                 );
//               })}
//             </div>

//             <button
//               onClick={() => onPageChange(currentPage + 1)}
//               disabled={!pagination.hasNextPage}
//               className="px-4 py-2 border border-gray-300 rounded-md disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50 transition-colors"
//             >
//               Next
//             </button>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// };

// export default GemstoneList;

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  AiOutlineHeart,
  AiFillHeart,
  AiOutlineLeft,
  AiOutlineRight,
  AiOutlineClose,
} from "react-icons/ai";

// Define TypeScript interfaces for the data structures
interface GemstoneImage {
  id: string;
  filePath: string;
  filename: string;
  imageOrder: number;
  createdAt: string;
}

interface Gemstone {
  id: string;
  productNo: string;
  name: string;
  description?: string;
  gemstone: string;
  shape: string;
  carat: number;
  basePrice: number;
  status: string;
  stockQty?: number;
  images: GemstoneImage[];
  [key: string]: any; // For additional properties
}

interface Pagination {
  totalCount?: number;
  totalPages: number;
  currentPage: number;
  hasPrevPage: boolean;
  hasNextPage: boolean;
}

interface CurrentImageIndex {
  [key: string]: number;
}

interface GemstoneListProps {
  gemstones: Gemstone[];
  loading: boolean;
  pagination: Pagination;
  currentPage: number;
  onPageChange: (page: number) => void;
  gemstoneType?: string;
  onSortChange?: (field: string, order: string) => void;
}

const GemstoneList = ({
  gemstones,
  loading,
  pagination,
  currentPage,
  onPageChange,
  gemstoneType,
  onSortChange,
}: GemstoneListProps) => {
  const [favorites, setFavorites] = useState<string[]>([]);
  const [currentImageIndex, setCurrentImageIndex] = useState<CurrentImageIndex>(
    {}
  );
  const [sortBy, setSortBy] = useState<string>("basePrice-asc");

  // Initialize image indices whenever gemstones change
  useEffect(() => {
    if (gemstones && gemstones.length > 0) {
      const initialImageIndices: CurrentImageIndex = {};
      gemstones.forEach((gemstone) => {
        // Keep existing index if it exists, otherwise start at 0
        initialImageIndices[gemstone.id] = currentImageIndex[gemstone.id] || 0;
      });
      setCurrentImageIndex(initialImageIndices);
    }
  }, [gemstones]);

  const toggleFavorite = (id: string): void => {
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((fav) => fav !== id) : [...prev, id]
    );
  };

  // Get image URL
  // const getImageUrl = (filePath: string): string => {
  //   if (!filePath) return "/images/placeholder.png";
  //   const filename = filePath.split("\\").pop().split("/").pop();
  //   return `http://localhost:5000/uploads/products/${filename}`;
  // };
  const Api = import.meta.env.VITE_API_URL_API;
  const getImageUrl = (filePath: string): string => {
    const filename = filePath.split("\\").pop()?.split("/").pop() ?? "";
    return `${Api}/uploads/products/${filename}`;
  };

  // Get all images for gemstone
  const getGemstoneImages = (gemstone: Gemstone): GemstoneImage[] => {
    if (gemstone?.images && gemstone.images.length > 0) {
      return gemstone.images.sort((a, b) => a.imageOrder - b.imageOrder);
    }
    return [];
  };

  // Get current display image
  const getCurrentDisplayImage = (gemstone: Gemstone): string => {
    const images = getGemstoneImages(gemstone);
    if (images.length > 0) {
      const currentIndex = currentImageIndex[gemstone.id] || 0;
      return getImageUrl(images[currentIndex].filePath);
    }
    return "/images/placeholder.png";
  };

  // Navigate to next image
  const handleNextImage = (
    e: React.MouseEvent<HTMLButtonElement>,
    gemstoneId: string
  ): void => {
    e.preventDefault();
    e.stopPropagation();
    const gemstone = gemstones.find((g) => g.id === gemstoneId);
    if (!gemstone) return;

    const images = getGemstoneImages(gemstone);
    const totalImages = images.length;
    if (totalImages <= 1) return;

    setCurrentImageIndex((prev) => {
      const current = prev[gemstoneId] || 0;
      return {
        ...prev,
        [gemstoneId]: (current + 1) % totalImages,
      };
    });
  };

  // Navigate to previous image
  const handlePrevImage = (
    e: React.MouseEvent<HTMLButtonElement>,
    gemstoneId: string
  ): void => {
    e.preventDefault();
    e.stopPropagation();
    const gemstone = gemstones.find((g) => g.id === gemstoneId);
    if (!gemstone) return;

    const images = getGemstoneImages(gemstone);
    const totalImages = images.length;
    if (totalImages <= 1) return;

    setCurrentImageIndex((prev) => {
      const current = prev[gemstoneId] || 0;
      return {
        ...prev,
        [gemstoneId]: current === 0 ? totalImages - 1 : current - 1,
      };
    });
  };

  // Handle sort change
  const handleSortChange = (e: React.ChangeEvent<HTMLSelectElement>): void => {
    const value = e.target.value;
    setSortBy(value);

    // If parent provides sort handler, use it
    if (onSortChange) {
      const [field, order] = value.split("-");
      onSortChange(field, order);
    }
  };

  return (
    <div className="min-h-screen px-4 md:px-8 lg:px-8 mb-20">
      {/* Page Title */}
      <div className="max-w-[1920px] mx-auto mb-2">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl md:text-3xl font-medium text-[#161C2D]">
              {gemstoneType ? `${gemstoneType} Gemstones` : "All Gemstones"}
            </h1>
            <p className="text-sm text-gray-600 mt-2">
              {loading
                ? "Loading..."
                : `${pagination.totalCount || 0} gemstones available`}
            </p>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <span className="text-sm text-gray-600">Sort By:</span>
              <select
                value={sortBy}
                onChange={handleSortChange}
                className="px-3 py-1.5 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#d4af37]"
              >
                <option value="basePrice-asc">Price: Low to High</option>
                <option value="basePrice-desc">Price: High to Low</option>
                <option value="carat-asc">Carat: Low to High</option>
                <option value="carat-desc">Carat: High to Low</option>
                <option value="name-asc">Name: A to Z</option>
                <option value="name-desc">Name: Z to A</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Gemstones Grid */}
      <div className="max-w-[1920px] mx-auto">
        {loading ? (
          <div className="text-center py-20">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-[#0E333D]"></div>
            <p className="text-gray-500 text-lg mt-4">Loading gemstones...</p>
          </div>
        ) : !gemstones || gemstones.length === 0 ? (
          <div className="text-center py-20">
            <div className="mb-4">
              <svg
                className="mx-auto h-16 w-16 text-gray-400"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4"
                />
              </svg>
            </div>
            <p className="text-gray-500 text-lg font-medium">
              No gemstones found
            </p>
            <p className="text-gray-400 text-sm mt-2">
              Try adjusting your filters to see more results
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {gemstones.map((gemstone) => {
              const images = getGemstoneImages(gemstone);
              const imagesCount = images.length;
              const currentIndex = currentImageIndex[gemstone.id] || 0;

              return (
                <motion.div
                  key={gemstone.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                  className="bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden group"
                >
                  {/* Gemstone Image Container */}
                  <div className="relative bg-white aspect-square overflow-hidden">
                    {/* Navigation Arrows */}
                    {imagesCount > 1 && (
                      <>
                        <button
                          onClick={(e) => handlePrevImage(e, gemstone.id)}
                          className="absolute left-2 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity z-10 shadow-lg"
                        >
                          <AiOutlineLeft size={20} className="text-gray-700" />
                        </button>
                        <button
                          onClick={(e) => handleNextImage(e, gemstone.id)}
                          className="absolute right-2 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity z-10 shadow-lg"
                        >
                          <AiOutlineRight size={20} className="text-gray-700" />
                        </button>
                      </>
                    )}

                    {/* Image Counter */}
                    {imagesCount > 1 && (
                      <div className="absolute bottom-2 left-1/2 -translate-x-1/2 z-10 bg-black/50 text-white text-xs px-3 py-1 rounded-full">
                        {currentIndex + 1} / {imagesCount}
                      </div>
                    )}

                    {/* Gemstone Type Badge */}
                    <div className="absolute top-2 left-2 bg-[#d4af37] z-10 text-white text-xs px-2 py-1 rounded-full font-medium">
                      {gemstone.carat} Carat
                    </div>

                    {/* Shape Badge */}
                    <div className="absolute top-10 left-2 bg-gray-800/80 z-10 text-white text-xs px-2 py-1 rounded-full font-medium">
                      {gemstone.shape.charAt(0).toUpperCase() +
                        gemstone.shape.slice(1)}
                    </div>

                    {/* Favorite Button */}
                    <button
                      onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        toggleFavorite(gemstone.id);
                      }}
                      className="absolute top-2 right-2 bg-white/80 hover:bg-white p-2 rounded-full transition-all z-10 shadow-lg"
                    >
                      {favorites.includes(gemstone.id) ? (
                        <AiFillHeart size={20} className="text-red-500" />
                      ) : (
                        <AiOutlineHeart size={20} className="text-gray-600" />
                      )}
                    </button>

                    {/* Gemstone Image */}
                    <a href={`/gemstones/${gemstone.id}`}>
                      <img
                        src={getCurrentDisplayImage(gemstone)}
                        alt={gemstone.name}
                        className="w-full h-full object-contain transition-opacity duration-300"
                        onError={(e) => {
                          e.currentTarget.src = "/images/placeholder.png";
                        }}
                      />
                    </a>
                  </div>

                  {/* Gemstone Info */}
                  <div className="p-4 bg-neutral-50">
                    {/* Product Number & Gemstone Type */}
                    <div className="flex items-center gap-2 mb-2 flex-wrap">
                      <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded">
                        {gemstone.productNo}
                      </span>
                      <span className="text-xs text-gray-500 bg-blue-50 px-2 py-1 rounded">
                        {gemstone.gemstone}
                      </span>
                    </div>

                    {/* Gemstone Name */}
                    <a href={`/gemstones/${gemstone.id}`}>
                      <h3 className="text-sm font-medium text-gray-700 hover:text-[#523A25] transition-colors cursor-pointer mb-2 line-clamp-2 min-h-[2.5rem]">
                        {gemstone.name}
                      </h3>
                    </a>

                    {/* Price */}
                    <div className="flex items-center justify-between">
                      <span className="text-lg font-semibold text-[#161C2D]">
                        ₹{gemstone.basePrice.toLocaleString()}
                      </span>
                      {gemstone.stockQty && (
                        <span
                          className={`text-xs px-2 py-1 rounded ${
                            gemstone.stockQty > 5
                              ? "bg-green-50 text-green-700"
                              : "bg-orange-50 text-orange-700"
                          }`}
                        >
                          {gemstone.stockQty > 5
                            ? "In Stock"
                            : `Only ${gemstone.stockQty} left`}
                        </span>
                      )}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}

        {/* Pagination */}
        {pagination && pagination.totalPages > 1 && !loading && (
          <div className="flex items-center justify-center gap-2 mt-12">
            <button
              onClick={() => onPageChange(currentPage - 1)}
              disabled={!pagination.hasPrevPage}
              className="px-4 py-2 border border-gray-300 rounded-md disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50 transition-colors"
            >
              Previous
            </button>

            <div className="flex items-center gap-2">
              {[...Array(pagination.totalPages)].map((_, idx) => {
                const pageNum = idx + 1;
                // Show first page, last page, current page, and pages around current
                const showPage =
                  pageNum === 1 ||
                  pageNum === pagination.totalPages ||
                  Math.abs(pageNum - pagination.currentPage) <= 1;

                if (!showPage) {
                  // Show ellipsis once between gaps
                  if (pageNum === 2 && pagination.currentPage > 3) {
                    return (
                      <span key={idx} className="px-2">
                        ...
                      </span>
                    );
                  }
                  if (
                    pageNum === pagination.totalPages - 1 &&
                    pagination.currentPage < pagination.totalPages - 2
                  ) {
                    return (
                      <span key={idx} className="px-2">
                        ...
                      </span>
                    );
                  }
                  return null;
                }

                return (
                  <button
                    key={idx}
                    onClick={() => onPageChange(pageNum)}
                    className={`px-3 py-1 rounded-md transition-colors ${
                      pagination.currentPage === pageNum
                        ? "bg-[#d4af37] text-white"
                        : "border border-gray-300 hover:bg-gray-50"
                    }`}
                  >
                    {pageNum}
                  </button>
                );
              })}
            </div>

            <button
              onClick={() => onPageChange(currentPage + 1)}
              disabled={!pagination.hasNextPage}
              className="px-4 py-2 border border-gray-300 rounded-md disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50 transition-colors"
            >
              Next
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default GemstoneList;
