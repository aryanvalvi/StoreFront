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
// import { HiOutlineAdjustmentsHorizontal } from "react-icons/hi2";
// import { MdKeyboardArrowRight } from "react-icons/md";

// const DiamondList = ({ diamonds }: any) => {
//   console.log("kya bolti bachuu", diamonds);
//   const [filterOpen, setFilterOpen] = useState(false);
//   const [favorites, setFavorites] = useState([]);
//   const [selectedFilters, setSelectedFilters] = useState({
//     priceRange: [],
//     shape: [],
//     cut: [],
//     color: [],
//     clarity: [],
//   });
//   const [diamondData, setDiamondData] = useState([]);
//   const [currentImageIndex, setCurrentImageIndex] = useState({});
//   const API_URL = process.env.NEXT_PUBLIC_API_URL_API;
//   const fetchDiamonds = async () => {
//     try {
//       const res = await fetch(`${API_URL}/diamonds`, {
//         method: "GET",
//         credentials: "include",
//       });
//       const data = await res.json();

//       if (data.success && data.data) {
//         setDiamondData(data.data);

//         // Initialize image indices for all diamonds
//         const initialImageIndices = {};
//         data.data.forEach((diamond) => {
//           initialImageIndices[diamond.id] = 0;
//         });
//         setCurrentImageIndex(initialImageIndices);

//         console.log("Diamonds from backend:", data);
//       }
//     } catch (error) {
//       console.error("Error fetching diamonds:", error);
//     }
//   };

//   const filterOptions = {
//     priceRange: ["₹1L-₹5L", "₹5L-₹10L", "₹10L-₹25L", "₹25L-₹50L", "₹50L+"],
//     shape: [
//       "Round",
//       "Princess",
//       "Cushion",
//       "Emerald",
//       "Pear",
//       "Oval",
//       "Marquise",
//       "Radiant",
//     ],
//     cut: ["Excellent", "Very Good", "Good", "Fair"],
//     color: ["D", "E", "F", "G", "H", "I", "J"],
//     clarity: ["FL", "IF", "VVS1", "VVS2", "VS1", "VS2", "SI1", "SI2"],
//   };

//   const toggleFavorite = (id) => {
//     setFavorites((prev) =>
//       prev.includes(id) ? prev.filter((fav) => fav !== id) : [...prev, id]
//     );
//   };

//   const toggleFilter = (category, value) => {
//     setSelectedFilters((prev) => ({
//       ...prev,
//       [category]: prev[category].includes(value)
//         ? prev[category].filter((item) => item !== value)
//         : [...prev[category], value],
//     }));
//   };

//   const clearFilters = () => {
//     setSelectedFilters({
//       priceRange: [],
//       shape: [],
//       cut: [],
//       color: [],
//       clarity: [],
//     });
//   };

//   // Get image URL - convert backend path to accessible URL
//   const getImageUrl = (filePath) => {
//     const filename = filePath.split("\\").pop().split("/").pop();
//     return `http://localhost:5000/uploads/products/${filename}`;
//   };

//   // Get all images for diamond
//   const getDiamondImages = (diamond) => {
//     if (diamond.images && diamond.images.length > 0) {
//       return diamond.images.sort((a, b) => a.imageOrder - b.imageOrder);
//     }
//     return [];
//   };

//   // Get current display image
//   const getCurrentDisplayImage = (diamond) => {
//     const images = getDiamondImages(diamond);
//     if (images.length > 0) {
//       const currentIndex = currentImageIndex[diamond.id] || 0;
//       return getImageUrl(images[currentIndex].filePath);
//     }
//     return "/images/placeholder.png";
//   };

//   // Navigate to next image
//   const handleNextImage = (e, diamondId) => {
//     e.preventDefault();
//     e.stopPropagation();
//     const diamond = diamondData.find((d) => d.id === diamondId);
//     const images = getDiamondImages(diamond);
//     const totalImages = images.length;

//     setCurrentImageIndex((prev) => {
//       const current = prev[diamondId] || 0;
//       return {
//         ...prev,
//         [diamondId]: (current + 1) % totalImages,
//       };
//     });
//   };

//   // Navigate to previous image
//   const handlePrevImage = (e, diamondId) => {
//     e.preventDefault();
//     e.stopPropagation();
//     const diamond = diamondData.find((d) => d.id === diamondId);
//     const images = getDiamondImages(diamond);
//     const totalImages = images.length;

//     setCurrentImageIndex((prev) => {
//       const current = prev[diamondId] || 0;
//       return {
//         ...prev,
//         [diamondId]: current === 0 ? totalImages - 1 : current - 1,
//       };
//     });
//   };

//   // Format shape name
//   const formatShape = (shape) => {
//     return shape.charAt(0).toUpperCase() + shape.slice(1);
//   };

//   // Format cut grade
//   const formatCut = (cut) => {
//     return cut
//       .split("-")
//       .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
//       .join(" ");
//   };

//   useEffect(() => {
//     fetchDiamonds();
//   }, []);

//   return (
//     <div className="min-h-screen  px-4 md:px-8 lg:px-8 mb-20">
//       {/* Breadcrumb */}

//       {/* Page Title */}
//       <div className="max-w-[1920px] mx-auto mb-2">
//         <div className="flex items-center justify-between">
//           <div>
//             <h1 className="text-2xl md:text-3xl font-medium text-[#161C2D]">
//               View All Natural Diamonds
//             </h1>
//             <p className="text-sm text-gray-600 mt-2">
//               {diamondData.length} diamonds available
//             </p>
//           </div>
//           <div className="flex items-center gap-2">
//             <div className="flex items-center gap-2">
//               <span className="text-sm text-gray-600">Shipping Date By:</span>
//               <select className="px-3 py-1.5 text-sm border border-gray-300 rounded-md">
//                 <option>Any Date</option>
//               </select>
//             </div>
//             <div className="flex items-center gap-2">
//               <span className="text-sm text-gray-600">Sort By:</span>
//               <select className="px-3 py-1.5 text-sm border border-gray-300 rounded-md">
//                 <option>Best Match</option>
//               </select>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Diamonds Grid */}
//       <div className="max-w-[1920px] mx-auto">
//         {diamondData.length === 0 ? (
//           <div className="text-center py-20">
//             <p className="text-gray-500 text-lg">No diamonds found</p>
//           </div>
//         ) : (
//           <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
//             {diamonds.map((diamond) => {
//               const images = getDiamondImages(diamond);
//               const imagesCount = images.length;
//               const currentIndex = currentImageIndex[diamond.id] || 0;

//               return (
//                 <motion.div
//                   key={diamond.id}
//                   initial={{ opacity: 0, y: 20 }}
//                   animate={{ opacity: 1, y: 0 }}
//                   transition={{ duration: 0.3 }}
//                   className="bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden group"
//                 >
//                   {/* Diamond Image Container */}
//                   <div className="relative bg-white aspect-square overflow-hidden">
//                     {/* Navigation Arrows - Only show if multiple images */}
//                     {imagesCount > 1 && (
//                       <>
//                         <button
//                           onClick={(e) => handlePrevImage(e, diamond.id)}
//                           className="absolute left-2 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity z-10 shadow-lg"
//                         >
//                           <AiOutlineLeft size={20} className="text-gray-700" />
//                         </button>
//                         <button
//                           onClick={(e) => handleNextImage(e, diamond.id)}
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

//                     {/* Carat Badge */}
//                     <div className="absolute top-2 left-2 bg-[#d4af37] z-10 text-white text-xs px-2 py-1 rounded-full font-medium">
//                       {diamond.carat} Carat
//                     </div>

//                     {/* Stock Badge */}
//                     {/* {diamond.stockQty <= 1 && (
//                       <div className="absolute top-2 right-12 bg-red-500 z-10 text-white text-xs px-2 py-1 rounded-full font-medium">
//                         Limited Stock
//                       </div>
//                     )} */}

//                     {/* Favorite Button */}
//                     <button
//                       onClick={(e) => {
//                         e.preventDefault();
//                         e.stopPropagation();
//                         toggleFavorite(diamond.id);
//                       }}
//                       className="absolute top-2 right-2 bg-white/80 hover:bg-white p-2 rounded-full transition-all z-10 shadow-lg"
//                     >
//                       {favorites.includes(diamond.id) ? (
//                         <AiFillHeart size={20} className="text-red-500" />
//                       ) : (
//                         <AiOutlineHeart size={20} className="text-gray-600" />
//                       )}
//                     </button>

//                     {/* Diamond Image */}
//                     <a href={`/diamonds/${diamond.id}`}>
//                       <img
//                         src={getCurrentDisplayImage(diamond)}
//                         alt={diamond.name}
//                         className="w-full h-full object-contain transition-opacity duration-300"
//                       />
//                     </a>
//                   </div>

//                   {/* Diamond Info */}
//                   <div className="p-4 bg-neutral-50">
//                     {/* Product Number */}
//                     <div className="flex items-center gap-2 mb-2">
//                       <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded">
//                         {diamond.productNo}
//                       </span>
//                       {/* <span
//                         className={`text-xs px-2 py-1 rounded ${
//                           diamond.status === "Active"
//                             ? "bg-green-100 text-green-700"
//                             : "bg-gray-100 text-gray-700"
//                         }`}
//                       >
//                         {diamond.status}
//                       </span> */}
//                     </div>

//                     {/* Diamond Name */}
//                     <a href={`/diamonds/${diamond.id}`}>
//                       <h3 className="text-sm text-gray-700 hover:text-[#523A25] transition-colors cursor-pointer mb-2 line-clamp-2">
//                         {diamond.name}
//                       </h3>
//                     </a>

//                     {/* Price */}
//                     <div className="flex items-center gap-2 mb-3">
//                       <span className="text-md font-medium text-[#161C2D]">
//                         ₹{diamond.basePrice.toLocaleString()}
//                       </span>
//                     </div>

//                     {/* Diamond Specifications */}
//                     {/* <div className="space-y-1.5">
//                       <div className="flex items-center justify-between text-xs">
//                         <span className="text-gray-500">Shape:</span>
//                         <span className="text-gray-700 font-medium">
//                           {formatShape(diamond.shape)}
//                         </span>
//                       </div>
//                       <div className="flex items-center justify-between text-xs">
//                         <span className="text-gray-500">Cut:</span>
//                         <span className="text-gray-700 font-medium">
//                           {formatCut(diamond.cut)}
//                         </span>
//                       </div>
//                       <div className="flex items-center justify-between text-xs">
//                         <span className="text-gray-500">Color:</span>
//                         <span className="text-gray-700 font-medium">
//                           {diamond.color.toUpperCase()}
//                         </span>
//                       </div>
//                       <div className="flex items-center justify-between text-xs">
//                         <span className="text-gray-500">Clarity:</span>
//                         <span className="text-gray-700 font-medium">
//                           {diamond.clarity.toUpperCase()}
//                         </span>
//                       </div>
//                     </div> */}

//                     {/* Description Preview */}
//                     {/* {diamond.description && (
//                       <p className="text-xs text-gray-500 mt-3 line-clamp-2">
//                         {diamond.description}
//                       </p>
//                     )} */}
//                   </div>
//                 </motion.div>
//               );
//             })}
//           </div>
//         )}
//       </div>

//       {/* Filter Sidebar */}
//       <AnimatePresence>
//         {filterOpen && (
//           <>
//             {/* Overlay */}
//             <motion.div
//               initial={{ opacity: 0 }}
//               animate={{ opacity: 1 }}
//               exit={{ opacity: 0 }}
//               transition={{ duration: 0.3 }}
//               className="fixed inset-0 bg-black/50 z-[9998]"
//               onClick={() => setFilterOpen(false)}
//             />

//             {/* Sidebar */}
//             <motion.div
//               initial={{ x: "-100%" }}
//               animate={{ x: 0 }}
//               exit={{ x: "-100%" }}
//               transition={{ duration: 0.3, ease: "easeInOut" }}
//               className="fixed top-0 left-0 h-screen w-[320px] bg-white z-[9999] shadow-2xl overflow-y-auto"
//             >
//               {/* Header */}
//               <div className="flex items-center justify-between p-6 border-b border-gray-200 sticky top-0 bg-white z-10">
//                 <h2 className="text-xl font-bold text-[#161C2D]">Filters</h2>
//                 <button
//                   onClick={() => setFilterOpen(false)}
//                   className="p-2 hover:bg-gray-100 rounded-full transition-colors"
//                 >
//                   <AiOutlineClose size={20} />
//                 </button>
//               </div>

//               {/* Filter Content */}
//               <div className="p-6">
//                 {/* Price Range */}
//                 <div className="mb-8">
//                   <h3 className="font-bold text-[#161C2D] mb-4">Price Range</h3>
//                   <div className="flex flex-col gap-3">
//                     {filterOptions.priceRange.map((range) => (
//                       <label
//                         key={range}
//                         className="flex items-center gap-3 cursor-pointer group"
//                       >
//                         <input
//                           type="checkbox"
//                           checked={selectedFilters.priceRange.includes(range)}
//                           onChange={() => toggleFilter("priceRange", range)}
//                           className="w-4 h-4 accent-[#523A25] cursor-pointer"
//                         />
//                         <span className="text-gray-700 group-hover:text-[#523A25] transition-colors">
//                           {range}
//                         </span>
//                       </label>
//                     ))}
//                   </div>
//                 </div>

//                 {/* Shape */}
//                 <div className="mb-8">
//                   <h3 className="font-bold text-[#161C2D] mb-4">Shape</h3>
//                   <div className="flex flex-col gap-3">
//                     {filterOptions.shape.map((shape) => (
//                       <label
//                         key={shape}
//                         className="flex items-center gap-3 cursor-pointer group"
//                       >
//                         <input
//                           type="checkbox"
//                           checked={selectedFilters.shape.includes(shape)}
//                           onChange={() => toggleFilter("shape", shape)}
//                           className="w-4 h-4 accent-[#523A25] cursor-pointer"
//                         />
//                         <span className="text-gray-700 group-hover:text-[#523A25] transition-colors">
//                           {shape}
//                         </span>
//                       </label>
//                     ))}
//                   </div>
//                 </div>

//                 {/* Cut */}
//                 <div className="mb-8">
//                   <h3 className="font-bold text-[#161C2D] mb-4">Cut Grade</h3>
//                   <div className="flex flex-col gap-3">
//                     {filterOptions.cut.map((cut) => (
//                       <label
//                         key={cut}
//                         className="flex items-center gap-3 cursor-pointer group"
//                       >
//                         <input
//                           type="checkbox"
//                           checked={selectedFilters.cut.includes(cut)}
//                           onChange={() => toggleFilter("cut", cut)}
//                           className="w-4 h-4 accent-[#523A25] cursor-pointer"
//                         />
//                         <span className="text-gray-700 group-hover:text-[#523A25] transition-colors">
//                           {cut}
//                         </span>
//                       </label>
//                     ))}
//                   </div>
//                 </div>

//                 {/* Color */}
//                 <div className="mb-8">
//                   <h3 className="font-bold text-[#161C2D] mb-4">Color</h3>
//                   <div className="flex flex-col gap-3">
//                     {filterOptions.color.map((color) => (
//                       <label
//                         key={color}
//                         className="flex items-center gap-3 cursor-pointer group"
//                       >
//                         <input
//                           type="checkbox"
//                           checked={selectedFilters.color.includes(color)}
//                           onChange={() => toggleFilter("color", color)}
//                           className="w-4 h-4 accent-[#523A25] cursor-pointer"
//                         />
//                         <span className="text-gray-700 group-hover:text-[#523A25] transition-colors">
//                           {color}
//                         </span>
//                       </label>
//                     ))}
//                   </div>
//                 </div>

//                 {/* Clarity */}
//                 <div className="mb-8">
//                   <h3 className="font-bold text-[#161C2D] mb-4">Clarity</h3>
//                   <div className="flex flex-col gap-3">
//                     {filterOptions.clarity.map((clarity) => (
//                       <label
//                         key={clarity}
//                         className="flex items-center gap-3 cursor-pointer group"
//                       >
//                         <input
//                           type="checkbox"
//                           checked={selectedFilters.clarity.includes(clarity)}
//                           onChange={() => toggleFilter("clarity", clarity)}
//                           className="w-4 h-4 accent-[#523A25] cursor-pointer"
//                         />
//                         <span className="text-gray-700 group-hover:text-[#523A25] transition-colors">
//                           {clarity}
//                         </span>
//                       </label>
//                     ))}
//                   </div>
//                 </div>
//               </div>

//               {/* Footer Buttons */}
//               <div className="sticky bottom-0 bg-white border-t border-gray-200 p-6 flex gap-3">
//                 <button
//                   onClick={clearFilters}
//                   className="flex-1 py-3 border border-gray-300 rounded-lg font-medium hover:bg-gray-50 transition-colors"
//                 >
//                   Clear All
//                 </button>
//                 <button
//                   onClick={() => setFilterOpen(false)}
//                   className="flex-1 py-3 bg-[#523A25] text-white rounded-lg font-medium hover:bg-[#6b4d30] transition-colors"
//                 >
//                   Apply
//                 </button>
//               </div>
//             </motion.div>
//           </>
//         )}
//       </AnimatePresence>
//     </div>
//   );
// };

// export default DiamondList;

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  AiOutlineHeart,
  AiFillHeart,
  AiOutlineLeft,
  AiOutlineRight,
  AiOutlineClose,
} from "react-icons/ai";
import { HiOutlineAdjustmentsHorizontal } from "react-icons/hi2";
import { MdKeyboardArrowRight } from "react-icons/md";

// Define TypeScript interfaces for the data structures
interface DiamondImage {
  id: string;
  filePath: string;
  filename: string;
  imageOrder: number;
  createdAt: string;
}

interface Diamond {
  id: string;
  productNo: string;
  name: string;
  description?: string;
  shape: string;
  cut: string;
  color: string;
  clarity: string;
  carat: number;
  basePrice: number;
  status: string;
  stockQty: number;
  images: DiamondImage[];
  [key: string]: any; // For additional properties
}

interface FilterOptions {
  priceRange: string[];
  shape: string[];
  cut: string[];
  color: string[];
  clarity: string[];
}

interface SelectedFilters {
  priceRange: string[];
  shape: string[];
  cut: string[];
  color: string[];
  clarity: string[];
}

interface CurrentImageIndex {
  [key: string]: number;
}

interface DiamondListProps {
  diamonds: Diamond[];
}

const DiamondList = ({ diamonds }: any) => {
  console.log("kya bolti bachuu", diamonds);
  const [filterOpen, setFilterOpen] = useState<boolean>(false);
  const [favorites, setFavorites] = useState<string[]>([]);
  const [selectedFilters, setSelectedFilters] = useState<SelectedFilters>({
    priceRange: [],
    shape: [],
    cut: [],
    color: [],
    clarity: [],
  });
  const [diamondData, setDiamondData] = useState<Diamond[]>([]);
  const [currentImageIndex, setCurrentImageIndex] = useState<CurrentImageIndex>(
    {}
  );
  const API_URL = import.meta.env.VITE_API_URL_API;

  const fetchDiamonds = async (): Promise<void> => {
    try {
      const res = await fetch(`${API_URL}/diamonds`, {
        method: "GET",
        credentials: "include",
      });
      const data = await res.json();

      if (data.success && data.data) {
        setDiamondData(data.data);

        // Initialize image indices for all diamonds
        const initialImageIndices: CurrentImageIndex = {};
        data.data.forEach((diamond: Diamond) => {
          initialImageIndices[diamond.id] = 0;
        });
        setCurrentImageIndex(initialImageIndices);

        console.log("Diamonds from backend:", data);
      }
    } catch (error) {
      console.error("Error fetching diamonds:", error);
    }
  };

  const filterOptions: FilterOptions = {
    priceRange: ["₹1L-₹5L", "₹5L-₹10L", "₹10L-₹25L", "₹25L-₹50L", "₹50L+"],
    shape: [
      "Round",
      "Princess",
      "Cushion",
      "Emerald",
      "Pear",
      "Oval",
      "Marquise",
      "Radiant",
    ],
    cut: ["Excellent", "Very Good", "Good", "Fair"],
    color: ["D", "E", "F", "G", "H", "I", "J"],
    clarity: ["FL", "IF", "VVS1", "VVS2", "VS1", "VS2", "SI1", "SI2"],
  };

  const toggleFavorite = (id: string): void => {
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((fav) => fav !== id) : [...prev, id]
    );
  };

  const toggleFilter = (
    category: keyof SelectedFilters,
    value: string
  ): void => {
    setSelectedFilters((prev) => ({
      ...prev,
      [category]: prev[category].includes(value)
        ? prev[category].filter((item) => item !== value)
        : [...prev[category], value],
    }));
  };

  const clearFilters = (): void => {
    setSelectedFilters({
      priceRange: [],
      shape: [],
      cut: [],
      color: [],
      clarity: [],
    });
  };

  // Get image URL - convert backend path to accessible URL
  // const getImageUrl = (filePath: string): string => {
  //   const filename = filePath.split("\\").pop().split("/").pop();
  //   return `http://localhost:5000/uploads/products/${filename}`;
  // };
  const getImageUrl = (filePath: string): string => {
    const filename = filePath.split("\\").pop()?.split("/").pop() ?? "";
    return `${API_URL}/uploads/products/${filename}`;
  };

  // Get all images for diamond
  const getDiamondImages = (diamond: Diamond): DiamondImage[] => {
    if (diamond.images && diamond.images.length > 0) {
      return diamond.images.sort((a, b) => a.imageOrder - b.imageOrder);
    }
    return [];
  };

  // Get current display image
  const getCurrentDisplayImage = (diamond: Diamond): string => {
    const images = getDiamondImages(diamond);
    if (images.length > 0) {
      const currentIndex = currentImageIndex[diamond.id] || 0;
      return getImageUrl(images[currentIndex].filePath);
    }
    return "/images/placeholder.png";
  };

  // Navigate to next image
  const handleNextImage = (
    e: React.MouseEvent<HTMLButtonElement>,
    diamondId: string
  ): void => {
    e.preventDefault();
    e.stopPropagation();
    const diamond = diamondData.find((d) => d.id === diamondId);
    if (!diamond) return;

    const images = getDiamondImages(diamond);
    const totalImages = images.length;

    setCurrentImageIndex((prev) => {
      const current = prev[diamondId] || 0;
      return {
        ...prev,
        [diamondId]: (current + 1) % totalImages,
      };
    });
  };

  // Navigate to previous image
  const handlePrevImage = (
    e: React.MouseEvent<HTMLButtonElement>,
    diamondId: string
  ): void => {
    e.preventDefault();
    e.stopPropagation();
    const diamond = diamondData.find((d) => d.id === diamondId);
    if (!diamond) return;

    const images = getDiamondImages(diamond);
    const totalImages = images.length;

    setCurrentImageIndex((prev) => {
      const current = prev[diamondId] || 0;
      return {
        ...prev,
        [diamondId]: current === 0 ? totalImages - 1 : current - 1,
      };
    });
  };

  // Format shape name
  const formatShape = (shape: string): string => {
    return shape.charAt(0).toUpperCase() + shape.slice(1);
  };

  // Format cut grade
  const formatCut = (cut: string): string => {
    return cut
      .split("-")
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(" ");
  };

  useEffect(() => {
    fetchDiamonds();
  }, []);

  return (
    <div className="min-h-screen px-4 md:px-8 lg:px-8 mb-20">
      {/* Breadcrumb */}

      {/* Page Title */}
      <div className="max-w-[1920px] mx-auto mb-2">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl md:text-3xl font-medium text-[#161C2D]">
              View All Natural Diamonds
            </h1>
            <p className="text-sm text-gray-600 mt-2">
              {diamondData.length} diamonds available
            </p>
          </div>
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-2">
              <span className="text-sm text-gray-600">Shipping Date By:</span>
              <select className="px-3 py-1.5 text-sm border border-gray-300 rounded-md">
                <option>Any Date</option>
              </select>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-sm text-gray-600">Sort By:</span>
              <select className="px-3 py-1.5 text-sm border border-gray-300 rounded-md">
                <option>Best Match</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Diamonds Grid */}
      <div className="max-w-[1920px] mx-auto">
        {diamondData.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-gray-500 text-lg">No diamonds found</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {diamonds.map((diamond: any) => {
              const images = getDiamondImages(diamond);
              const imagesCount = images.length;
              const currentIndex = currentImageIndex[diamond.id] || 0;

              return (
                <motion.div
                  key={diamond.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                  className="bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden group"
                >
                  {/* Diamond Image Container */}
                  <div className="relative bg-white aspect-square overflow-hidden">
                    {/* Navigation Arrows - Only show if multiple images */}
                    {imagesCount > 1 && (
                      <>
                        <button
                          onClick={(e) => handlePrevImage(e, diamond.id)}
                          className="absolute left-2 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity z-10 shadow-lg"
                        >
                          <AiOutlineLeft size={20} className="text-gray-700" />
                        </button>
                        <button
                          onClick={(e) => handleNextImage(e, diamond.id)}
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

                    {/* Carat Badge */}
                    <div className="absolute top-2 left-2 bg-[#d4af37] z-10 text-white text-xs px-2 py-1 rounded-full font-medium">
                      {diamond.carat} Carat
                    </div>

                    {/* Favorite Button */}
                    <button
                      onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        toggleFavorite(diamond.id);
                      }}
                      className="absolute top-2 right-2 bg-white/80 hover:bg-white p-2 rounded-full transition-all z-10 shadow-lg"
                    >
                      {favorites.includes(diamond.id) ? (
                        <AiFillHeart size={20} className="text-red-500" />
                      ) : (
                        <AiOutlineHeart size={20} className="text-gray-600" />
                      )}
                    </button>

                    {/* Diamond Image */}
                    <a href={`/diamonds/${diamond.id}`}>
                      <img
                        src={getCurrentDisplayImage(diamond)}
                        alt={diamond.name}
                        className="w-full h-full object-contain transition-opacity duration-300"
                      />
                    </a>
                  </div>

                  {/* Diamond Info */}
                  <div className="p-4 bg-neutral-50">
                    {/* Product Number */}
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded">
                        {diamond.productNo}
                      </span>
                    </div>

                    {/* Diamond Name */}
                    <a href={`/diamonds/${diamond.id}`}>
                      <h3 className="text-sm text-gray-700 hover:text-[#523A25] transition-colors cursor-pointer mb-2 line-clamp-2">
                        {diamond.name}
                      </h3>
                    </a>

                    {/* Price */}
                    <div className="flex items-center gap-2 mb-3">
                      <span className="text-md font-medium text-[#161C2D]">
                        ₹{diamond.basePrice.toLocaleString()}
                      </span>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}
      </div>

      {/* Filter Sidebar */}
      <AnimatePresence>
        {filterOpen && (
          <>
            {/* Overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="fixed inset-0 bg-black/50 z-[9998]"
              onClick={() => setFilterOpen(false)}
            />

            {/* Sidebar */}
            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ duration: 0.3, ease: "easeInOut" }}
              className="fixed top-0 left-0 h-screen w-[320px] bg-white z-[9999] shadow-2xl overflow-y-auto"
            >
              {/* Header */}
              <div className="flex items-center justify-between p-6 border-b border-gray-200 sticky top-0 bg-white z-10">
                <h2 className="text-xl font-bold text-[#161C2D]">Filters</h2>
                <button
                  onClick={() => setFilterOpen(false)}
                  className="p-2 hover:bg-gray-100 rounded-full transition-colors"
                >
                  <AiOutlineClose size={20} />
                </button>
              </div>

              {/* Filter Content */}
              <div className="p-6">
                {/* Price Range */}
                <div className="mb-8">
                  <h3 className="font-bold text-[#161C2D] mb-4">Price Range</h3>
                  <div className="flex flex-col gap-3">
                    {filterOptions.priceRange.map((range) => (
                      <label
                        key={range}
                        className="flex items-center gap-3 cursor-pointer group"
                      >
                        <input
                          type="checkbox"
                          checked={selectedFilters.priceRange.includes(range)}
                          onChange={() => toggleFilter("priceRange", range)}
                          className="w-4 h-4 accent-[#523A25] cursor-pointer"
                        />
                        <span className="text-gray-700 group-hover:text-[#523A25] transition-colors">
                          {range}
                        </span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Shape */}
                <div className="mb-8">
                  <h3 className="font-bold text-[#161C2D] mb-4">Shape</h3>
                  <div className="flex flex-col gap-3">
                    {filterOptions.shape.map((shape) => (
                      <label
                        key={shape}
                        className="flex items-center gap-3 cursor-pointer group"
                      >
                        <input
                          type="checkbox"
                          checked={selectedFilters.shape.includes(shape)}
                          onChange={() => toggleFilter("shape", shape)}
                          className="w-4 h-4 accent-[#523A25] cursor-pointer"
                        />
                        <span className="text-gray-700 group-hover:text-[#523A25] transition-colors">
                          {shape}
                        </span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Cut */}
                <div className="mb-8">
                  <h3 className="font-bold text-[#161C2D] mb-4">Cut Grade</h3>
                  <div className="flex flex-col gap-3">
                    {filterOptions.cut.map((cut) => (
                      <label
                        key={cut}
                        className="flex items-center gap-3 cursor-pointer group"
                      >
                        <input
                          type="checkbox"
                          checked={selectedFilters.cut.includes(cut)}
                          onChange={() => toggleFilter("cut", cut)}
                          className="w-4 h-4 accent-[#523A25] cursor-pointer"
                        />
                        <span className="text-gray-700 group-hover:text-[#523A25] transition-colors">
                          {cut}
                        </span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Color */}
                <div className="mb-8">
                  <h3 className="font-bold text-[#161C2D] mb-4">Color</h3>
                  <div className="flex flex-col gap-3">
                    {filterOptions.color.map((color) => (
                      <label
                        key={color}
                        className="flex items-center gap-3 cursor-pointer group"
                      >
                        <input
                          type="checkbox"
                          checked={selectedFilters.color.includes(color)}
                          onChange={() => toggleFilter("color", color)}
                          className="w-4 h-4 accent-[#523A25] cursor-pointer"
                        />
                        <span className="text-gray-700 group-hover:text-[#523A25] transition-colors">
                          {color}
                        </span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Clarity */}
                <div className="mb-8">
                  <h3 className="font-bold text-[#161C2D] mb-4">Clarity</h3>
                  <div className="flex flex-col gap-3">
                    {filterOptions.clarity.map((clarity) => (
                      <label
                        key={clarity}
                        className="flex items-center gap-3 cursor-pointer group"
                      >
                        <input
                          type="checkbox"
                          checked={selectedFilters.clarity.includes(clarity)}
                          onChange={() => toggleFilter("clarity", clarity)}
                          className="w-4 h-4 accent-[#523A25] cursor-pointer"
                        />
                        <span className="text-gray-700 group-hover:text-[#523A25] transition-colors">
                          {clarity}
                        </span>
                      </label>
                    ))}
                  </div>
                </div>
              </div>

              {/* Footer Buttons */}
              <div className="sticky bottom-0 bg-white border-t border-gray-200 p-6 flex gap-3">
                <button
                  onClick={clearFilters}
                  className="flex-1 py-3 border border-gray-300 rounded-lg font-medium hover:bg-gray-50 transition-colors"
                >
                  Clear All
                </button>
                <button
                  onClick={() => setFilterOpen(false)}
                  className="flex-1 py-3 bg-[#523A25] text-white rounded-lg font-medium hover:bg-[#6b4d30] transition-colors"
                >
                  Apply
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
};

export default DiamondList;
