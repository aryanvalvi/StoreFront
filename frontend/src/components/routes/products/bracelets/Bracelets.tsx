// import { useEffect, useState } from "react";
// import type { MouseEvent, ChangeEvent } from "react";
// import { motion, AnimatePresence } from "framer-motion";
// import {
//   AiOutlineHeart,
//   AiFillHeart,
//   AiOutlineLeft,
//   AiOutlineRight,
//   AiOutlineClose,
//   AiOutlineSearch,
// } from "react-icons/ai";
// import { HiOutlineAdjustmentsHorizontal } from "react-icons/hi2";
// import { MdKeyboardArrowRight } from "react-icons/md";
// import { useSearchParams } from "react-router-dom";

import { useLocation, useNavigate, useSearchParams } from "react-router-dom";
import ProductsDisplay from "../../../productDisplayComponent/ProductsDisplay";
import { useEffect, useRef, useState } from "react";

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

// interface FilterOptions {
//   categories: Category[];
//   subcategories: Subcategory[];
//   metalTypes: string[];
//   goldKarats: string[];
//   priceRange: {
//     min: number;
//     max: number;
//   };
// }

// interface Filters {
//   category: string;
//   subcategory: string;
//   metalType: string;
//   goldKt: string;
//   minPrice: string;
//   maxPrice: string;
//   search: string;
//   sortBy: string;
//   sortOrder: string;
//   page: number;
//   limit: number;
//   inStock: boolean;
//   hasDiamond: boolean;
// }

// interface Pagination {
//   currentPage: number;
//   totalPages: number;
//   totalItems: number;
//   itemsPerPage: number;
//   hasNextPage: boolean;
//   hasPreviousPage: boolean;
// }

// interface CurrentImageIndex {
//   [productId: string]: number;
// }

// interface ActiveVariantIndex {
//   [productId: string]: number;
// }

// const Bracelets = () => {
//   const [filterOpen, setFilterOpen] = useState<boolean>(false);
//   const [favorites, setFavorites] = useState<string[]>([]);
//   const [productData, setProductData] = useState<Product[]>([]);
//   const [currentImageIndex, setCurrentImageIndex] = useState<CurrentImageIndex>(
//     {}
//   );
//   const [activeVariantIndex, setActiveVariantIndex] =
//     useState<ActiveVariantIndex>({});
//   const [loading, setLoading] = useState<boolean>(false);
//   const [error, setError] = useState<string | null>(null);
//   // Correct
//   const [searchParams] = useSearchParams(); // Destructure to get the first element
//   const type = searchParams.get("type"); // This now works correctly!

//   // Filter options from backend
//   const [filterOptions, setFilterOptions] = useState<FilterOptions>({
//     categories: [],
//     subcategories: [],
//     metalTypes: [],
//     goldKarats: [],
//     priceRange: { min: 0, max: 100000 },
//   });

//   // Selected filters
//   const [filters, setFilters] = useState<Filters>({
//     category: "",
//     subcategory: "",
//     metalType: "",
//     goldKt: "",
//     minPrice: "",
//     maxPrice: "",
//     search: "",
//     sortBy: "createdAt",
//     sortOrder: "desc",
//     page: 1,
//     limit: 20,
//     inStock: false,
//     hasDiamond: false,
//   });

//   // Pagination info
//   const [pagination, setPagination] = useState<Pagination>({
//     currentPage: 1,
//     totalPages: 1,
//     totalItems: 0,
//     itemsPerPage: 20,
//     hasNextPage: false,
//     hasPreviousPage: false,
//   });

//   const API_URL = import.meta.env.VITE_API_URL_API;

//   // Helper function to get metal color
//   const getMetalColor = (metalType: string): string => {
//     const metalLower = metalType?.toLowerCase() || "";

//     if (metalLower.includes("rose") || metalLower === "rg") return "#B76E79";
//     if (metalLower.includes("white") || metalLower === "wg") return "#E5E4E2";
//     if (metalLower.includes("platinum")) return "#E5E4E2";
//     if (metalLower.includes("silver")) return "#C0C0C0";
//     if (metalLower.includes("yellow") || metalLower === "yg") return "#FFD700";

//     return "#D4AF37"; // Default gold
//   };

//   // Helper function to format metal type for display
//   const formatMetalType = (metalType: string): string => {
//     const metalLower = metalType?.toLowerCase() || "";

//     if (metalLower === "yg") return "Yellow Gold";
//     if (metalLower === "wg") return "White Gold";
//     if (metalLower === "rg") return "Rose Gold";

//     return metalType;
//   };

//   // Fetch filter options on mount
//   const fetchFilterOptions = async (): Promise<void> => {
//     console.log("🔍 Fetching filter options..."); // Add this
//     console.log("API URL:", `${API_URL}/bracelets/filter-options`); // Add this

//     try {
//       const res = await fetch(`${API_URL}/bracelets/filter-options`, {
//         method: "GET",
//         credentials: "include",
//       });

//       console.log("Response status:", res.status); // Add this

//       const data = await res.json();
//       console.log("Filter options response:", data); // Add this

//       if (data.success && data.filters) {
//         console.log("✅ Setting filter options:", data.filters); // Add this
//         setFilterOptions(data.filters);
//       } else {
//         console.log("❌ Response doesn't have success/filters:", data); // Add this
//       }
//     } catch (error) {
//       console.error("❌ Error fetching filter options:", error);
//     }
//   };

//   // Fetch products with filters
//   const fetchProducts = async (): Promise<void> => {
//     setLoading(true);
//     setError(null);
//     try {
//       // Build query string
//       const queryParams = new URLSearchParams();

//       Object.keys(filters).forEach((key) => {
//         const value = filters[key as keyof Filters];
//         // Add to query if value is truthy (not empty string, not false, not 0)
//         if (
//           value !== "" &&
//           value !== false &&
//           value !== null &&
//           value !== undefined
//         ) {
//           queryParams.append(key, String(value));
//         }
//       });

//       if (type) {
//         queryParams.append("type", type);
//       }

//       const queryString = queryParams.toString();
//       console.log("Fetching with query:", queryString);
//       const res = await fetch(`${API_URL}/bracelets?${queryParams}`, {
//         method: "GET",
//         credentials: "include",
//       });

//       if (!res.ok) {
//         throw new Error(`HTTP error! status: ${res.status}`);
//       }

//       const data = await res.json();

//       if (data.success && data.data) {
//         setProductData(data.data);
//         setPagination(data.pagination);

//         // Initialize image indices and variant indices
//         const initialImageIndices: CurrentImageIndex = {};
//         const initialVariantIndices: ActiveVariantIndex = {};
//         data.data.forEach((product: Product) => {
//           initialImageIndices[product.id] = 0;
//           initialVariantIndices[product.id] = 0;
//         });
//         setCurrentImageIndex(initialImageIndices);
//         setActiveVariantIndex(initialVariantIndices);
//       } else {
//         throw new Error(data.message || "Failed to fetch products");
//       }
//     } catch (error) {
//       console.error("Error fetching products:", error);
//       setError((error as Error).message);
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     fetchFilterOptions();
//   }, []);

//   useEffect(() => {
//     fetchProducts();
//   }, [filters, type]);

//   // Filter handlers
//   const handleFilterChange = (
//     key: keyof Filters,
//     value: string | boolean
//   ): void => {
//     setFilters((prev) => ({
//       ...prev,
//       [key]: value,
//       page: 1, // Reset to first page when filters change
//     }));
//   };

//   const handleSortChange = (sortBy: string, sortOrder = "desc"): void => {
//     setFilters((prev) => ({
//       ...prev,
//       sortBy,
//       sortOrder,
//       page: 1,
//     }));
//   };

//   const handlePageChange = (newPage: number): void => {
//     setFilters((prev) => ({
//       ...prev,
//       page: newPage,
//     }));
//     window.scrollTo({ top: 0, behavior: "smooth" });
//   };

//   const clearFilters = (): void => {
//     setFilters({
//       category: "",
//       subcategory: "",
//       metalType: "",
//       goldKt: "",
//       minPrice: "",
//       maxPrice: "",
//       search: "",
//       sortBy: "createdAt",
//       sortOrder: "desc",
//       page: 1,
//       limit: 20,
//       inStock: false,
//       hasDiamond: false,
//     });
//   };

//   const toggleFavorite = (id: string): void => {
//     setFavorites((prev) =>
//       prev.includes(id) ? prev.filter((fav) => fav !== id) : [...prev, id]
//     );
//   };

//   // Image and variant handlers
//   const getActiveVariant = (product: Product): ProductVariant | undefined => {
//     const variantIdx = activeVariantIndex[product.id] || 0;
//     return product.variants[variantIdx];
//   };

//   // const getImageUrl = (filePath: string): string => {
//   //   const filename = filePath.split("\\").pop().split("/").pop();
//   //   return `http://localhost:5000/uploads/products/${filename}`;
//   // };

//   const getImageUrl = (filePath: string): string => {
//     const filename = filePath.split("\\").pop()?.split("/").pop() ?? "";
//     return `${API_URL}/uploads/products/${filename}`;
//   };

//   const getActiveVariantImages = (product: Product): ProductImage[] => {
//     const activeVariant = getActiveVariant(product);
//     if (activeVariant?.images?.length) {
//       return activeVariant.images.sort((a, b) => a.imageOrder - b.imageOrder);
//     }
//     return [];
//   };

//   const getCurrentDisplayImage = (product: Product): string => {
//     const images = getActiveVariantImages(product);
//     if (images.length > 0) {
//       const currentIndex = currentImageIndex[product.id] || 0;
//       return getImageUrl(images[currentIndex].filePath);
//     }
//     return "/images/placeholder.png";
//   };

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

//     setCurrentImageIndex((prev) => ({
//       ...prev,
//       [productId]: ((prev[productId] || 0) + 1) % totalImages,
//     }));
//   };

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

//     setCurrentImageIndex((prev) => ({
//       ...prev,
//       [productId]:
//         prev[productId] === 0 ? totalImages - 1 : prev[productId] - 1,
//     }));
//   };

//   const handleVariantSwitch = (
//     e: MouseEvent<HTMLButtonElement>,
//     productId: string,
//     variantIndex: number
//   ): void => {
//     e.preventDefault();
//     e.stopPropagation();

//     const product = productData.find((p) => p.id === productId);
//     if (!product) return;

//     const currentImageIdx = currentImageIndex[productId] || 0;
//     const newVariant = product.variants[variantIndex];
//     const newVariantImagesCount = newVariant?.images?.length || 0;

//     setActiveVariantIndex((prev) => ({
//       ...prev,
//       [productId]: variantIndex,
//     }));

//     // Keep same image index if it exists in new variant, otherwise reset to 0
//     setCurrentImageIndex((prev) => ({
//       ...prev,
//       [productId]:
//         currentImageIdx < newVariantImagesCount ? currentImageIdx : 0,
//     }));
//   };

//   const getProductPrice = (product: Product): number => {
//     const activeVariant = getActiveVariant(product);
//     return activeVariant?.price || 0;
//   };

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

//       {/* Page Title & Search */}
//       <div className="max-w-[1920px] mx-auto mb-6">
//         <div className="flex items-center justify-between gap-4 flex-wrap">
//           <div>
//             <h1 className="text-2xl md:text-3xl font-medium text-[#161C2D]">
//               All Products
//             </h1>
//             <p className="text-sm text-gray-600 mt-2">
//               {pagination.totalItems} products found
//             </p>
//           </div>

//           {/* Search Bar */}
//           <div className="relative w-full md:w-96">
//             <input
//               type="text"
//               placeholder="Search products..."
//               value={filters.search}
//               onChange={(e: ChangeEvent<HTMLInputElement>) =>
//                 handleFilterChange("search", e.target.value)
//               }
//               className="w-full px-4 py-2 pl-10 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#523A25]"
//             />
//             <AiOutlineSearch
//               className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
//               size={20}
//             />
//           </div>
//         </div>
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

//             {/* Active Filters Display */}
//             {filters.category && (
//               <span className="px-3 py-1 bg-[#523A25] text-white text-sm rounded-full flex items-center gap-2">
//                 {filters.category}
//                 <AiOutlineClose
//                   className="cursor-pointer"
//                   onClick={() => handleFilterChange("category", "")}
//                   size={14}
//                 />
//               </span>
//             )}
//             {filters.metalType && (
//               <span className="px-3 py-1 bg-[#523A25] text-white text-sm rounded-full flex items-center gap-2">
//                 {filters.metalType}
//                 <AiOutlineClose
//                   className="cursor-pointer"
//                   onClick={() => handleFilterChange("metalType", "")}
//                   size={14}
//                 />
//               </span>
//             )}
//             {(filters.minPrice || filters.maxPrice) && (
//               <span className="px-3 py-1 bg-[#523A25] text-white text-sm rounded-full flex items-center gap-2">
//                 ₹{filters.minPrice || 0} - ₹{filters.maxPrice || "∞"}
//                 <AiOutlineClose
//                   className="cursor-pointer"
//                   onClick={() => {
//                     handleFilterChange("minPrice", "");
//                     handleFilterChange("maxPrice", "");
//                   }}
//                   size={14}
//                 />
//               </span>
//             )}
//           </div>

//           {/* Right Side Sort */}
//           <div className="flex items-center gap-2">
//             <span className="text-md font-medium text-gray-600">Sort by</span>
//             <select
//               value={`${filters.sortBy}-${filters.sortOrder}`}
//               onChange={(e: ChangeEvent<HTMLSelectElement>) => {
//                 const [sortBy, sortOrder] = e.target.value.split("-");
//                 handleSortChange(sortBy, sortOrder);
//               }}
//               className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#523A25]"
//             >
//               <option value="price-asc">Price: Low to High</option>
//               <option value="price-desc">Price: High to Low</option>
//               <option value="createdAt-desc">Newest First</option>
//               <option value="createdAt-asc">Oldest First</option>
//               <option value="name-asc">Name: A to Z</option>
//               <option value="name-desc">Name: Z to A</option>
//             </select>
//           </div>
//         </div>
//       </div>

//       {/* Loading State */}
//       {loading && (
//         <div className="max-w-[1920px] mx-auto text-center py-20">
//           <div className="inline-block animate-spin rounded-full h-12 w-12 border-4 border-gray-300 border-t-[#523A25]"></div>
//           <p className="mt-4 text-gray-600">Loading products...</p>
//         </div>
//       )}

//       {/* Error State */}
//       {error && !loading && (
//         <div className="max-w-[1920px] mx-auto text-center py-20">
//           <div className="text-red-500 mb-4">
//             <svg
//               className="w-16 h-16 mx-auto"
//               fill="none"
//               viewBox="0 0 24 24"
//               stroke="currentColor"
//             >
//               <path
//                 strokeLinecap="round"
//                 strokeLinejoin="round"
//                 strokeWidth={2}
//                 d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
//               />
//             </svg>
//           </div>
//           <p className="text-gray-700 text-lg mb-4">Error loading products</p>
//           <p className="text-gray-500 mb-6">{error}</p>
//           <button
//             onClick={fetchProducts}
//             className="px-6 py-2 bg-[#523A25] text-white rounded-lg hover:bg-[#6b4d30]"
//           >
//             Try Again
//           </button>
//         </div>
//       )}

//       {/* Products Grid */}
//       {!loading && !error && (
//         <div className="max-w-[1920px] mx-auto">
//           {productData.length === 0 ? (
//             <div className="text-center py-20">
//               <p className="text-gray-500 text-lg">No products found</p>
//               <button
//                 onClick={clearFilters}
//                 className="mt-4 px-6 py-2 bg-[#523A25] text-white rounded-lg hover:bg-[#6b4d30]"
//               >
//                 Clear Filters
//               </button>
//             </div>
//           ) : (
//             <>
//               <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
//                 {productData.map((product) => {
//                   const activeVariant = getActiveVariant(product);
//                   const images = getActiveVariantImages(product);
//                   const imagesCount = images.length;
//                   const currentIndex = currentImageIndex[product.id] || 0;

//                   return (
//                     <motion.div
//                       key={product.id}
//                       initial={{ opacity: 0, y: 20 }}
//                       animate={{ opacity: 1, y: 0 }}
//                       transition={{ duration: 0.3 }}
//                       className="bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden group"
//                     >
//                       {/* Product Image Container */}
//                       <div className="relative bg-white aspect-square overflow-hidden">
//                         {imagesCount > 1 && (
//                           <>
//                             <button
//                               onClick={(e) => handlePrevImage(e, product.id)}
//                               className="absolute left-2 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity z-10 shadow-lg"
//                             >
//                               <AiOutlineLeft
//                                 size={20}
//                                 className="text-gray-700"
//                               />
//                             </button>
//                             <button
//                               onClick={(e) => handleNextImage(e, product.id)}
//                               className="absolute right-2 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity z-10 shadow-lg"
//                             >
//                               <AiOutlineRight
//                                 size={20}
//                                 className="text-gray-700"
//                               />
//                             </button>
//                           </>
//                         )}

//                         {imagesCount > 1 && (
//                           <div className="absolute bottom-2 left-1/2 -translate-x-1/2 z-10 bg-black/50 text-white text-xs px-3 py-1 rounded-full">
//                             {currentIndex + 1} / {imagesCount}
//                           </div>
//                         )}

//                         {product.variants?.length > 1 && (
//                           <div className="absolute top-2 left-2 bg-[#d4af37] z-10 text-white text-xs px-2 py-1 rounded-full font-medium">
//                             {product.variants.length} Variants
//                           </div>
//                         )}

//                         <button
//                           onClick={(e) => {
//                             e.preventDefault();
//                             e.stopPropagation();
//                             toggleFavorite(product.id);
//                           }}
//                           className="absolute top-4 right-4 bg-white/80 hover:bg-white p-2 rounded-full transition-all z-10 shadow-lg"
//                         >
//                           {favorites.includes(product.id) ? (
//                             <AiFillHeart size={20} className="text-red-500" />
//                           ) : (
//                             <AiOutlineHeart
//                               size={20}
//                               className="text-gray-600"
//                             />
//                           )}
//                         </button>

//                         <a href={`/products/${product.id}`}>
//                           <img
//                             src={getCurrentDisplayImage(product)}
//                             alt={product.name}
//                             className="w-full h-full object-contain transition-opacity duration-300"
//                           />
//                         </a>
//                       </div>

//                       {/* Product Info */}
//                       <div className="p-4 bg-neutral-50">
//                         <div className="flex items-center gap-2 mb-2">
//                           {product.category && (
//                             <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded">
//                               {product.category.name}
//                             </span>
//                           )}
//                           {product.subcategory && (
//                             <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded">
//                               {product.subcategory.name}
//                             </span>
//                           )}
//                         </div>

//                         <a href={`/products/${product.id}`}>
//                           <h3 className="text-sm text-gray-700 hover:text-[#523A25] transition-colors cursor-pointer mb-2 line-clamp-2">
//                             {product.name}
//                           </h3>
//                         </a>

//                         <div className="flex items-center gap-2 mb-3">
//                           <span className="text-md font-medium text-[#161C2D]">
//                             ₹{getProductPrice(product).toLocaleString()}
//                           </span>
//                         </div>

//                         {product.variants?.length > 1 && (
//                           <div className="flex gap-2 items-center mb-2">
//                             {product.variants.map((variant, idx) => {
//                               const ringColor = getMetalColor(
//                                 variant.metalType
//                               );

//                               return (
//                                 <button
//                                   key={variant.id}
//                                   onClick={(e) =>
//                                     handleVariantSwitch(e, product.id, idx)
//                                   }
//                                   className={`w-6 h-6 rounded-full border-2 transition-all hover:scale-110 ${
//                                     (activeVariantIndex[product.id] || 0) ===
//                                     idx
//                                       ? "ring-2 ring-offset-2 ring-[#523A25]"
//                                       : ""
//                                   }`}
//                                   style={{
//                                     borderColor: ringColor,
//                                     backgroundColor: ringColor,
//                                   }}
//                                   title={`${formatMetalType(
//                                     variant.metalType
//                                   )} ${variant.goldKt || ""}`}
//                                 />
//                               );
//                             })}
//                           </div>
//                         )}

//                         {activeVariant && (
//                           <div className="text-xs text-gray-500">
//                             {formatMetalType(activeVariant.metalType)}
//                             {activeVariant.goldKt &&
//                               ` • ${activeVariant.goldKt}`}
//                             {activeVariant.goldWeight &&
//                               ` • ${activeVariant.goldWeight}g`}
//                           </div>
//                         )}
//                       </div>
//                     </motion.div>
//                   );
//                 })}
//               </div>

//               {/* Pagination */}
//               {pagination.totalPages > 1 && (
//                 <div className="flex justify-center items-center gap-2 mt-12">
//                   <button
//                     onClick={() => handlePageChange(pagination.currentPage - 1)}
//                     disabled={!pagination.hasPreviousPage}
//                     className="px-4 py-2 border border-gray-300 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:border-[#523A25] transition-colors"
//                   >
//                     Previous
//                   </button>

//                   <div className="flex gap-2">
//                     {Array.from(
//                       { length: Math.min(5, pagination.totalPages) },
//                       (_, i) => {
//                         let pageNum: number;
//                         if (pagination.totalPages <= 5) {
//                           pageNum = i + 1;
//                         } else if (pagination.currentPage <= 3) {
//                           pageNum = i + 1;
//                         } else if (
//                           pagination.currentPage >=
//                           pagination.totalPages - 2
//                         ) {
//                           pageNum = pagination.totalPages - 4 + i;
//                         } else {
//                           pageNum = pagination.currentPage - 2 + i;
//                         }

//                         return (
//                           <button
//                             key={pageNum}
//                             onClick={() => handlePageChange(pageNum)}
//                             className={`px-4 py-2 border rounded-lg transition-colors ${
//                               pagination.currentPage === pageNum
//                                 ? "bg-[#523A25] text-white border-[#523A25]"
//                                 : "border-gray-300 hover:border-[#523A25]"
//                             }`}
//                           >
//                             {pageNum}
//                           </button>
//                         );
//                       }
//                     )}
//                   </div>

//                   <button
//                     onClick={() => handlePageChange(pagination.currentPage + 1)}
//                     disabled={!pagination.hasNextPage}
//                     className="px-4 py-2 border border-gray-300 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:border-[#523A25] transition-colors"
//                   >
//                     Next
//                   </button>
//                 </div>
//               )}
//             </>
//           )}
//         </div>
//       )}

//       {/* Filter Sidebar */}
//       <AnimatePresence>
//         {filterOpen && (
//           <>
//             <motion.div
//               initial={{ opacity: 0 }}
//               animate={{ opacity: 1 }}
//               exit={{ opacity: 0 }}
//               transition={{ duration: 0.3 }}
//               className="fixed inset-0 bg-black/50 z-[9998]"
//               onClick={() => setFilterOpen(false)}
//             />

//             <motion.div
//               initial={{ x: "-100%" }}
//               animate={{ x: 0 }}
//               exit={{ x: "-100%" }}
//               transition={{ duration: 0.3, ease: "easeInOut" }}
//               className="fixed top-0 left-0 h-screen w-[320px] bg-white z-[9999] shadow-2xl overflow-y-auto"
//             >
//               <div className="flex items-center justify-between p-6 border-b border-gray-200 sticky top-0 bg-white z-10">
//                 <h2 className="text-xl font-bold text-[#161C2D]">Filters</h2>
//                 <button
//                   onClick={() => setFilterOpen(false)}
//                   className="p-2 hover:bg-gray-100 rounded-full transition-colors"
//                 >
//                   <AiOutlineClose size={20} />
//                 </button>
//               </div>

//               <div className="p-6">
//                 {/* Price Range */}
//                 <div className="mb-8">
//                   <h3 className="font-bold text-[#161C2D] mb-4">Price Range</h3>
//                   <div className="flex gap-2 mb-2">
//                     <input
//                       type="number"
//                       placeholder="Min"
//                       value={filters.minPrice}
//                       onChange={(e: ChangeEvent<HTMLInputElement>) =>
//                         handleFilterChange("minPrice", e.target.value)
//                       }
//                       className="w-full px-3 py-2 border border-gray-300 rounded-lg"
//                     />
//                     <input
//                       type="number"
//                       placeholder="Max"
//                       value={filters.maxPrice}
//                       onChange={(e: ChangeEvent<HTMLInputElement>) =>
//                         handleFilterChange("maxPrice", e.target.value)
//                       }
//                       className="w-full px-3 py-2 border border-gray-300 rounded-lg"
//                     />
//                   </div>
//                   <p className="text-xs text-gray-500">
//                     Range: ₹{filterOptions.priceRange.min.toLocaleString()} - ₹
//                     {filterOptions.priceRange.max.toLocaleString()}
//                   </p>
//                 </div>

//                 {/* Category */}
//                 <div className="mb-8">
//                   <h3 className="font-bold text-[#161C2D] mb-4">Category</h3>
//                   <select
//                     value={filters.category}
//                     onChange={(e: ChangeEvent<HTMLSelectElement>) =>
//                       handleFilterChange("category", e.target.value)
//                     }
//                     className="w-full px-3 py-2 border border-gray-300 rounded-lg"
//                   >
//                     <option value="">All Categories</option>
//                     {filterOptions?.categories?.map((cat) => (
//                       <option key={cat.id} value={cat.name}>
//                         {cat.name} ({cat._count?.products})
//                       </option>
//                     ))}
//                   </select>
//                 </div>

//                 {/* Subcategory */}
//                 <div className="mb-8">
//                   <h3 className="font-bold text-[#161C2D] mb-4">Subcategory</h3>
//                   <select
//                     value={filters.subcategory}
//                     onChange={(e: ChangeEvent<HTMLSelectElement>) =>
//                       handleFilterChange("subcategory", e.target.value)
//                     }
//                     className="w-full px-3 py-2 border border-gray-300 rounded-lg"
//                   >
//                     <option value="">All Subcategories</option>
//                     {filterOptions?.subcategories?.map((sub) => (
//                       <option key={sub.id} value={sub.name}>
//                         {sub.name} ({sub._count?.products})
//                       </option>
//                     ))}
//                   </select>
//                 </div>

//                 {/* Metal Type */}
//                 <div className="mb-8">
//                   <h3 className="font-bold text-[#161C2D] mb-4">Metal Type</h3>
//                   <select
//                     value={filters.metalType}
//                     onChange={(e: ChangeEvent<HTMLSelectElement>) =>
//                       handleFilterChange("metalType", e.target.value)
//                     }
//                     className="w-full px-3 py-2 border border-gray-300 rounded-lg"
//                   >
//                     <option value="">All Metals</option>
//                     {filterOptions.metalTypes.map((metal) => (
//                       <option key={metal} value={metal}>
//                         {metal}
//                       </option>
//                     ))}
//                   </select>
//                 </div>

//                 {/* Gold Karat */}
//                 <div className="mb-8">
//                   <h3 className="font-bold text-[#161C2D] mb-4">Gold Karat</h3>
//                   <select
//                     value={filters.goldKt}
//                     onChange={(e: ChangeEvent<HTMLSelectElement>) =>
//                       handleFilterChange("goldKt", e.target.value)
//                     }
//                     className="w-full px-3 py-2 border border-gray-300 rounded-lg"
//                   >
//                     <option value="">All Karats</option>
//                     {filterOptions.goldKarats.map((kt) => (
//                       <option key={kt} value={kt}>
//                         {kt}
//                       </option>
//                     ))}
//                   </select>
//                 </div>

//                 {/* Additional Filters */}
//                 <div className="mb-8">
//                   <h3 className="font-bold text-[#161C2D] mb-4">Additional</h3>
//                   <label className="flex items-center gap-3 cursor-pointer mb-3">
//                     <input
//                       type="checkbox"
//                       checked={filters.inStock}
//                       onChange={(e: ChangeEvent<HTMLInputElement>) =>
//                         handleFilterChange("inStock", e.target.checked)
//                       }
//                       className="w-4 h-4 accent-[#523A25]"
//                     />
//                     <span className="text-gray-700">In Stock Only</span>
//                   </label>
//                   <label className="flex items-center gap-3 cursor-pointer">
//                     <input
//                       type="checkbox"
//                       checked={filters.hasDiamond}
//                       onChange={(e: ChangeEvent<HTMLInputElement>) =>
//                         handleFilterChange("hasDiamond", e.target.checked)
//                       }
//                       className="w-4 h-4 accent-[#523A25]"
//                     />
//                     <span className="text-gray-700">Has Diamonds</span>
//                   </label>
//                 </div>
//               </div>

//               <div className="sticky bottom-0 bg-white border-t border-gray-200 p-6 flex gap-3">
//                 <button
//                   onClick={() => {
//                     clearFilters();
//                     setFilterOpen(false);
//                   }}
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

// export default Bracelets;
const Bracelets = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [key, setKey] = useState(0); // Used to force re-render
  const location = useLocation();
  const isFirst = searchParams.get("first");
  const hasRestoredScroll = useRef(false);

  // Get type parameter from URL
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
      category="bracelets"
      title="All Bracelets"
      apiEndpoint="/bracelets"
      filterOptionsEndpoint="/bracelets/filter-options"
      urlParams={Object.fromEntries(searchParams.entries())}
    />
  );
};

export default Bracelets;
