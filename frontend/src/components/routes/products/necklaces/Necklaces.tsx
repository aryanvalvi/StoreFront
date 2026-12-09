// import { useEffect, useState } from "react";
// import type { MouseEvent, ChangeEvent } from "react";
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
// import { useSearchParams } from "react-router-dom";

import { useEffect, useRef, useState } from "react";
import ProductsDisplay from "../../../productDisplayComponent/ProductsDisplay";
import { useLocation, useNavigate, useSearchParams } from "react-router-dom";

// // Define TypeScript interfaces for data structures
// interface ProductImage {
//   id: string;
//   filePath: string;
//   filename: string;
//   imageOrder: number;
//   createdAt: string;
// }

// interface ProductVariant {
//   id: string;
//   skuNo: string;
//   metalType: string;
//   goldKt?: string;
//   goldWeight?: number;
//   heightMm?: number;
//   widthMm?: number;
//   lengthMm?: number;
//   chainLengthInch?: number;
//   ringSize?: string;
//   diamondCt?: number;
//   diamondCount?: number;
//   diamondQuality?: string;
//   diamondColor?: string;
//   minRingSizeMm?: number;
//   maxRingSizeMm?: number;
//   baseRingSizeMm?: number;
//   pricePerMmChange?: number;
//   price?: number;
//   stockQty?: number;
//   images?: ProductImage[];
//   [key: string]: any; // For additional properties
// }

// interface Category {
//   id: string;
//   name: string;
//   _count?: {
//     products: number;
//   };
// }

// interface Subcategory {
//   id: string;
//   name: string;
//   _count?: {
//     products: number;
//   };
// }

// interface Product {
//   id: string;
//   name: string;
//   description?: string;
//   category?: Category;
//   subcategory?: Subcategory;
//   basePrice?: number;
//   status?: string;
//   variants: ProductVariant[];
//   [key: string]: any; // For additional properties
// }

// interface SelectedFilters {
//   priceRange: string[];
//   category: string[];
//   material: string[];
//   occasion: string[];
// }

// interface CurrentImageIndex {
//   [productId: string]: number;
// }

// interface ActiveVariantIndex {
//   [productId: string]: number;
// }

// const Necklaces = () => {
//   const [filterOpen, setFilterOpen] = useState<boolean>(false);
//   const [favorites, setFavorites] = useState<string[]>([]);
//   const [selectedFilters, setSelectedFilters] = useState<SelectedFilters>({
//     priceRange: [],
//     category: [],
//     material: [],
//     occasion: [],
//   });
//   const [productData, setProductData] = useState<Product[]>([]);
//   const [currentImageIndex, setCurrentImageIndex] = useState<CurrentImageIndex>(
//     {}
//   );
//   const [activeVariantIndex, setActiveVariantIndex] =
//     useState<ActiveVariantIndex>({});
//   const API_URL = import.meta.env.VITE_API_URL_API;
//   // Correct
//   const [searchParams] = useSearchParams(); // Destructure to get the first element
//   const type = searchParams.get("type"); // This now works correctly!

//   const fetchDataAll = async (): Promise<void> => {
//     try {
//       const url = `${API_URL}/necklaces${
//         type ? `?type=${encodeURIComponent(type)}` : ""
//       }`;
//       const res = await fetch(url, {
//         method: "GET",
//         credentials: "include",
//       });
//       const data = await res.json();

//       if (data.success && data.data) {
//         setProductData(data.data);

//         // Initialize image indices and variant indices for all products
//         const initialImageIndices: CurrentImageIndex = {};
//         const initialVariantIndices: ActiveVariantIndex = {};
//         data.data.forEach((product: Product) => {
//           initialImageIndices[product.id] = 0;
//           initialVariantIndices[product.id] = 0; // Default to first variant
//         });
//         setCurrentImageIndex(initialImageIndices);
//         setActiveVariantIndex(initialVariantIndices);

//         console.log("data from backend", data);
//       }
//     } catch (error) {
//       console.error("Error fetching products:", error);
//     }
//   };

//   const filterOptions = {
//     priceRange: ["₹2000-₹5000", "₹5000-₹10000", "₹10000-₹20000", "₹20000+"],
//     category: ["Wedding Special", "Daily Wear", "Party Wear", "Festive"],
//     material: ["Gold", "Silver", "Platinum", "Diamond"],
//     occasion: ["Wedding", "Anniversary", "Birthday", "Casual"],
//   };

//   const toggleFavorite = (id: string): void => {
//     setFavorites((prev) =>
//       prev.includes(id) ? prev.filter((fav) => fav !== id) : [...prev, id]
//     );
//   };

//   const toggleFilter = (
//     category: keyof SelectedFilters,
//     value: string
//   ): void => {
//     setSelectedFilters((prev) => ({
//       ...prev,
//       [category]: prev[category].includes(value)
//         ? prev[category].filter((item) => item !== value)
//         : [...prev[category], value],
//     }));
//   };

//   const clearFilters = (): void => {
//     setSelectedFilters({
//       priceRange: [],
//       category: [],
//       material: [],
//       occasion: [],
//     });
//   };

//   // Get active variant for a product
//   const getActiveVariant = (product: Product): ProductVariant | undefined => {
//     const variantIdx = activeVariantIndex[product.id] || 0;
//     return product.variants[variantIdx];
//   };

//   // Get image URL - convert backend path to accessible URL
//   // const getImageUrl = (filePath: string): string => {
//   //   const filename = filePath.split("\\").pop().split("/").pop();
//   //   return `http://localhost:5000/uploads/products/${filename}`;
//   // };
//   const getImageUrl = (filePath: string): string => {
//     const filename = filePath.split("\\").pop()?.split("/").pop() ?? "";
//     return `${API_URL}/uploads/products/${filename}`;
//   };

//   // Get all images for active variant
//   const getActiveVariantImages = (product: Product): ProductImage[] => {
//     const activeVariant = getActiveVariant(product);
//     if (activeVariant?.images?.length) {
//       return activeVariant.images.sort((a, b) => a.imageOrder - b.imageOrder);
//     }
//     return [];
//   };

//   // Get current display image
//   const getCurrentDisplayImage = (product: Product): string => {
//     const images = getActiveVariantImages(product);
//     if (images.length > 0) {
//       const currentIndex = currentImageIndex[product.id] || 0;
//       return getImageUrl(images[currentIndex].filePath);
//     }
//     return "/images/placeholder.png";
//   };

//   // Navigate to next image
//   const handleNextImage = (
//     e: MouseEvent<HTMLButtonElement>,
//     productId: string
//   ): void => {
//     e.preventDefault();
//     e.stopPropagation();
//     const product = productData.find((p) => p.id === productId);
//     if (!product) return;

//     const images = getActiveVariantImages(product);
//     const totalImages = images.length;

//     setCurrentImageIndex((prev) => {
//       const current = prev[productId] || 0;
//       return {
//         ...prev,
//         [productId]: (current + 1) % totalImages,
//       };
//     });
//   };

//   // Navigate to previous image
//   const handlePrevImage = (
//     e: MouseEvent<HTMLButtonElement>,
//     productId: string
//   ): void => {
//     e.preventDefault();
//     e.stopPropagation();
//     const product = productData.find((p) => p.id === productId);
//     if (!product) return;

//     const images = getActiveVariantImages(product);
//     const totalImages = images.length;

//     setCurrentImageIndex((prev) => {
//       const current = prev[productId] || 0;
//       return {
//         ...prev,
//         [productId]: current === 0 ? totalImages - 1 : current - 1,
//       };
//     });
//   };

//   // Switch variant
//   const handleVariantSwitch = (
//     e: MouseEvent<HTMLButtonElement>,
//     productId: string,
//     variantIndex: number
//   ): void => {
//     e.preventDefault();
//     e.stopPropagation();

//     setActiveVariantIndex((prev) => ({
//       ...prev,
//       [productId]: variantIndex,
//     }));
//     // Reset image index to 0 when switching variants
//     setCurrentImageIndex((prev) => ({
//       ...prev,
//       [productId]: 0,
//     }));
//   };

//   // Get product price (from active variant)
//   const getProductPrice = (product: Product): number => {
//     const activeVariant = getActiveVariant(product);
//     return activeVariant?.price || 0;
//   };

//   useEffect(() => {
//     fetchDataAll();
//   }, [type]);

//   return (
//     <div className="min-h-screen bg-gray-50 pt-32 px-4 md:px-8 lg:px-16 mb-20">
//       {/* Breadcrumb */}
//       <div className="max-w-[1920px] mx-auto mb-6">
//         <div className="flex items-center gap-2 text-sm text-gray-600">
//           <span className="cursor-pointer hover:text-[#523A25] transition-colors">
//             Home
//           </span>
//           <MdKeyboardArrowRight size={20} />
//           <span className="text-[#523A25] font-medium">Products</span>
//         </div>
//       </div>

//       {/* Page Title */}
//       <div className="max-w-[1920px] mx-auto mb-2">
//         <h1 className="text-2xl md:text-3xl font-medium text-[#161C2D] ">
//           All Products
//         </h1>
//         <p className=" text-sm text-gray-600 mt-2">
//           {productData.length} products found
//         </p>
//       </div>

//       {/* Filter Bar */}
//       <div className="max-w-[1920px] mx-auto mb-8">
//         <div className="flex items-center justify-between gap-4 flex-wrap">
//           {/* Left Side Filters */}
//           <div className="flex items-center gap-3 flex-wrap">
//             <button
//               onClick={() => setFilterOpen(true)}
//               className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:border-[#523A25] transition-colors"
//             >
//               <HiOutlineAdjustmentsHorizontal size={20} />
//               <span className="font-medium">FILTER</span>
//             </button>

//             <button className="px-4 py-2 border text-sm border-gray-300 rounded-lg hover:border-[#523A25] hover:bg-[#523A25] hover:text-white transition-all">
//               ₹2000-₹5000
//             </button>

//             <button className="px-4 py-2 text-sm border border-gray-300 rounded-lg hover:border-[#523A25] hover:bg-[#523A25] hover:text-white transition-all">
//               Wedding Special
//             </button>
//             <button className="px-4 py-2 text-sm border border-gray-300 rounded-lg hover:border-[#523A25] hover:bg-[#523A25] hover:text-white transition-all">
//               Anniversary
//             </button>
//             <button className="px-4 py-2 text-sm border border-gray-300 rounded-lg hover:border-[#523A25] hover:bg-[#523A25] hover:text-white transition-all">
//               Tranding
//             </button>
//             <button className="px-4 py-2 text-sm border border-gray-300 rounded-lg hover:border-[#523A25] hover:bg-[#523A25] hover:text-white transition-all">
//               Bestsellers
//             </button>
//           </div>

//           {/* Right Side Sort */}
//           <div className="flex items-center gap-2">
//             <span className="text-md font-medium text-gray-600">Sort by</span>
//             <select className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#523A25]">
//               <option>Price: Low to High</option>
//               <option>Price: High to Low</option>
//               <option>Newest First</option>
//               <option>Most Popular</option>
//             </select>
//           </div>
//         </div>
//       </div>

//       {/* Products Grid */}
//       <div className="max-w-[1920px] mx-auto">
//         {productData.length === 0 ? (
//           <div className="text-center py-20">
//             <p className="text-gray-500 text-lg">No products found</p>
//           </div>
//         ) : (
//           <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
//             {productData.map((product) => {
//               const activeVariant = getActiveVariant(product);
//               const images = getActiveVariantImages(product);
//               const imagesCount = images.length;
//               const currentIndex = currentImageIndex[product.id] || 0;

//               return (
//                 <motion.div
//                   key={product.id}
//                   initial={{ opacity: 0, y: 20 }}
//                   animate={{ opacity: 1, y: 0 }}
//                   transition={{ duration: 0.3 }}
//                   className="bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden group"
//                 >
//                   {/* Product Image Container */}
//                   <div className="relative bg-white aspect-square overflow-hidden">
//                     {/* Navigation Arrows - Only show if multiple images */}
//                     {imagesCount > 1 && (
//                       <>
//                         <button
//                           onClick={(e) => handlePrevImage(e, product.id)}
//                           className="absolute left-2 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity z-10 shadow-lg"
//                         >
//                           <AiOutlineLeft size={20} className="text-gray-700" />
//                         </button>
//                         <button
//                           onClick={(e) => handleNextImage(e, product.id)}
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

//                     {/* Variant Badge */}
//                     {product.variants && product.variants.length > 1 && (
//                       <div className="absolute top-2 left-2 bg-[#d4af37] z-10 text-white text-xs px-2 py-1 rounded-full font-medium">
//                         {product.variants.length} Variants
//                       </div>
//                     )}

//                     {/* Favorite Button */}
//                     <button
//                       onClick={(e) => {
//                         e.preventDefault();
//                         e.stopPropagation();
//                         toggleFavorite(product.id);
//                       }}
//                       className="absolute top-4 right-4 bg-white/80 hover:bg-white p-2 rounded-full transition-all z-10 shadow-lg"
//                     >
//                       {favorites.includes(product.id) ? (
//                         <AiFillHeart size={20} className="text-red-500" />
//                       ) : (
//                         <AiOutlineHeart size={20} className="text-gray-600" />
//                       )}
//                     </button>

//                     {/* Product Image */}
//                     <a href={`/products/${product.id}`}>
//                       <img
//                         src={getCurrentDisplayImage(product)}
//                         alt={product.name}
//                         className="w-full h-full object-contain transition-opacity duration-300"
//                       />
//                     </a>
//                   </div>

//                   {/* Product Info */}
//                   <div className="p-4 bg-neutral-50">
//                     {/* Category & Subcategory */}
//                     <div className="flex items-center gap-2 mb-2">
//                       <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded">
//                         {product.category?.name}
//                       </span>
//                       {product.subcategory && (
//                         <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded">
//                           {product.subcategory.name}
//                         </span>
//                       )}
//                     </div>

//                     {/* Product Name */}
//                     <a href={`/products/${product.id}`}>
//                       <h3 className="text-sm text-gray-700 hover:text-[#523A25] transition-colors cursor-pointer mb-2 line-clamp-2">
//                         {product.name}
//                       </h3>
//                     </a>

//                     {/* Price */}
//                     <div className="flex items-center gap-2">
//                       <span className="text-md font-medium text-[#161C2D]">
//                         ₹{getProductPrice(product).toLocaleString()}
//                       </span>
//                       {product.basePrice &&
//                         product.basePrice !== getProductPrice(product) && (
//                           <span className="text-sm text-gray-400 line-through">
//                             ₹{product.basePrice.toLocaleString()}
//                           </span>
//                         )}
//                     </div>
//                     {/* Metal Type Variants - Color Rings */}
//                     {product.variants && product.variants.length > 1 && (
//                       <div className="mb-3">
//                         <div className="flex gap-2 items-center">
//                           {product.variants.map((variant, idx) => {
//                             // Determine color based on metal type
//                             let ringColor = "#D4AF37"; // Default gold
//                             if (
//                               variant.metalType
//                                 ?.toLowerCase()
//                                 .includes("rose") ||
//                               variant.metalType?.toLowerCase().includes("rg") ||
//                               variant.metalType
//                                 ?.toLowerCase()
//                                 .includes("rose gold")
//                             ) {
//                               ringColor = "#B76E79";
//                             } else if (
//                               variant.metalType
//                                 ?.toLowerCase()
//                                 .includes("white") ||
//                               variant.metalType?.toLowerCase().includes("wg") ||
//                               variant.metalType
//                                 ?.toLowerCase()
//                                 .includes("white gold")
//                             ) {
//                               ringColor = "#E5E4E2";
//                             } else if (
//                               variant.metalType
//                                 ?.toLowerCase()
//                                 .includes("platinum")
//                             ) {
//                               ringColor = "#E5E4E2";
//                             } else if (
//                               variant.metalType
//                                 ?.toLowerCase()
//                                 .includes("silver")
//                             ) {
//                               ringColor = "#C0C0C0";
//                             } else if (
//                               variant.metalType
//                                 ?.toLowerCase()
//                                 .includes("yellow")
//                             ) {
//                               ringColor = "#FFD700";
//                             }

//                             const isActive =
//                               (activeVariantIndex[product.id] || 0) === idx;

//                             return (
//                               <button
//                                 key={variant.id}
//                                 onClick={(e) =>
//                                   handleVariantSwitch(e, product.id, idx)
//                                 }
//                                 className="w-6 h-6 rounded-full bg-white border-2 transition-all hover:scale-110"
//                                 style={{ borderColor: ringColor }}
//                                 title={`${variant.metalType} ${
//                                   variant.goldKt || ""
//                                 }`}
//                               />
//                             );
//                           })}
//                         </div>
//                       </div>
//                     )}

//                     {/* Active Variant Info */}
//                     {activeVariant && (
//                       <div className="mt-2 text-xs text-gray-500">
//                         {activeVariant.metalType}
//                         {activeVariant.goldKt && ` • ${activeVariant.goldKt}`}
//                         {activeVariant.goldWeight &&
//                           ` • ${activeVariant.goldWeight}g`}
//                       </div>
//                     )}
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

//                 {/* Category */}
//                 <div className="mb-8">
//                   <h3 className="font-bold text-[#161C2D] mb-4">Category</h3>
//                   <div className="flex flex-col gap-3">
//                     {filterOptions.category.map((cat) => (
//                       <label
//                         key={cat}
//                         className="flex items-center gap-3 cursor-pointer group"
//                       >
//                         <input
//                           type="checkbox"
//                           checked={selectedFilters.category.includes(cat)}
//                           onChange={() => toggleFilter("category", cat)}
//                           className="w-4 h-4 accent-[#523A25] cursor-pointer"
//                         />
//                         <span className="text-gray-700 group-hover:text-[#523A25] transition-colors">
//                           {cat}
//                         </span>
//                       </label>
//                     ))}
//                   </div>
//                 </div>

//                 {/* Material */}
//                 <div className="mb-8">
//                   <h3 className="font-bold text-[#161C2D] mb-4">Material</h3>
//                   <div className="flex flex-col gap-3">
//                     {filterOptions.material.map((mat) => (
//                       <label
//                         key={mat}
//                         className="flex items-center gap-3 cursor-pointer group"
//                       >
//                         <input
//                           type="checkbox"
//                           checked={selectedFilters.material.includes(mat)}
//                           onChange={() => toggleFilter("material", mat)}
//                           className="w-4 h-4 accent-[#523A25] cursor-pointer"
//                         />
//                         <span className="text-gray-700 group-hover:text-[#523A25] transition-colors">
//                           {mat}
//                         </span>
//                       </label>
//                     ))}
//                   </div>
//                 </div>

//                 {/* Occasion */}
//                 <div className="mb-8">
//                   <h3 className="font-bold text-[#161C2D] mb-4">Occasion</h3>
//                   <div className="flex flex-col gap-3">
//                     {filterOptions.occasion.map((occ) => (
//                       <label
//                         key={occ}
//                         className="flex items-center gap-3 cursor-pointer group"
//                       >
//                         <input
//                           type="checkbox"
//                           checked={selectedFilters.occasion.includes(occ)}
//                           onChange={() => toggleFilter("occasion", occ)}
//                           className="w-4 h-4 accent-[#523A25] cursor-pointer"
//                         />
//                         <span className="text-gray-700 group-hover:text-[#523A25] transition-colors">
//                           {occ}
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

// export default Necklaces;

// pages/Necklaces.tsx

const Necklaces = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [key, setKey] = useState(0); // Used to force re-render
  const location = useLocation();
  const isFirst = searchParams.get("first");
  const hasRestoredScroll = useRef(false);

  const typeParam = searchParams.get("type");
  useEffect(() => {
    // Force re-render when URL parameters change
    setKey((prev) => prev + 1);
  }, [searchParams]);
  useEffect(() => {
    // If it's a fresh visit (first=yes), scroll to top
    if (isFirst === "yes") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      sessionStorage.removeItem("productsScrollY");
      hasRestoredScroll.current = true;
      return;
    }

    // Restore scroll position when navigating back
    if (!hasRestoredScroll.current) {
      const savedScroll = sessionStorage.getItem("productsScrollY");
      if (savedScroll) {
        // Use setTimeout to ensure DOM is fully rendered
        setTimeout(() => {
          window.scrollTo({ top: Number(savedScroll), behavior: "auto" });
          hasRestoredScroll.current = true;
        }, 100);
      }
    }
  }, [isFirst]);
  useEffect(() => {
    return () => {
      // Don't clear if we're navigating to a product detail page
      if (!location.pathname.includes("/products/")) {
        sessionStorage.removeItem("productsScrollY");
      }
    };
  }, [location.pathname]);
  return (
    <ProductsDisplay
      key={key}
      category="necklaces"
      title="All Necklaces"
      apiEndpoint="/necklaces"
      filterOptionsEndpoint="/necklaces/filter-options"
      urlParams={Object.fromEntries(searchParams.entries())}
    />
  );
};

export default Necklaces;
