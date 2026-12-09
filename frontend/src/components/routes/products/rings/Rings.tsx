// import React, { useState, useEffect } from "react";
// import type { MouseEvent, ChangeEvent } from "react";
// import { motion, AnimatePresence } from "motion/react";
// import { Link, useNavigate, useSearchParams } from "react-router-dom";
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

import { useLocation, useNavigate, useSearchParams } from "react-router-dom";
import ProductsDisplay from "../../../productDisplayComponent/ProductsDisplay";

// // Interfaces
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
//   price?: number;
//   stockQty?: number;
//   images?: ProductImage[];
//   [key: string]: any;
// }

// interface Category {
//   id: string;
//   name: string;
// }

// interface Subcategory {
//   id: string;
//   name: string;
// }

// interface Product {
//   id: string;
//   name: string;
//   description?: string;
//   category?: Category;
//   subcategory?: Subcategory;
//   basePrice?: number;
//   variants: ProductVariant[];
//   [key: string]: any;
// }

// interface Filters {
//   type: string;
//   metalType: string;
//   minPrice: string;
//   maxPrice: string;
//   goldKt: string;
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

// const Rings: React.FC = () => {
//   const navigate = useNavigate();
//   const [searchParams] = useSearchParams();
//   const typeFromUrl = searchParams.get("type");

//   const [filterOpen, setFilterOpen] = useState<boolean>(false);
//   const [favorites, setFavorites] = useState<string[]>([]);
//   const [productData, setProductData] = useState<Product[]>([]);
//   const [loading, setLoading] = useState<boolean>(false);
//   const [error, setError] = useState<string | null>(null);
//   const [currentImageIndex, setCurrentImageIndex] = useState<CurrentImageIndex>(
//     {}
//   );
//   const [activeVariantIndex, setActiveVariantIndex] =
//     useState<ActiveVariantIndex>({});

//   const [filters, setFilters] = useState<Filters>({
//     type: typeFromUrl || "",
//     metalType: "",
//     minPrice: "",
//     maxPrice: "",
//     goldKt: "",
//     search: "",
//     sortBy: "createdAt",
//     sortOrder: "desc",
//     page: 1,
//     limit: 20,
//     inStock: false,
//     hasDiamond: false,
//   });

//   const [pagination, setPagination] = useState<Pagination>({
//     currentPage: 1,
//     totalPages: 1,
//     totalItems: 0,
//     itemsPerPage: 20,
//     hasNextPage: false,
//     hasPreviousPage: false,
//   });

//   const [availableFilters, setAvailableFilters] = useState({
//     metalTypes: [] as string[],
//     goldKarats: [] as string[],
//     types: [] as any[],
//   });

//   const API_URL = import.meta.env.VITE_API_URL_API;

//   // Fetch products
//   const fetchProducts = async (): Promise<void> => {
//     setLoading(true);
//     setError(null);
//     try {
//       const queryParams = new URLSearchParams();

//       Object.keys(filters).forEach((key) => {
//         const value = filters[key as keyof Filters];
//         if (
//           value !== "" &&
//           value !== false &&
//           value !== null &&
//           value !== undefined
//         ) {
//           queryParams.append(key, String(value));
//         }
//       });

//       const res = await fetch(`${API_URL}/rings?${queryParams}`, {
//         method: "GET",
//         credentials: "include",
//       });

//       if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);

//       const data = await res.json();

//       if (data.success && data.data) {
//         setProductData(data.data);
//         setPagination(data.pagination);
//         setAvailableFilters(data.availableFilters);

//         // Initialize indices
//         const imageIndices: CurrentImageIndex = {};
//         const variantIndices: ActiveVariantIndex = {};
//         data.data.forEach((product: Product) => {
//           imageIndices[product.id] = 0;
//           variantIndices[product.id] = 0;
//         });
//         setCurrentImageIndex(imageIndices);
//         setActiveVariantIndex(variantIndices);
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
//     fetchProducts();
//   }, [filters]);

//   useEffect(() => {
//     if (typeFromUrl) {
//       setFilters((prev) => ({ ...prev, type: typeFromUrl, page: 1 }));
//     }
//   }, [typeFromUrl]);

//   const handleFilterChange = (
//     key: keyof Filters,
//     value: string | boolean
//   ): void => {
//     setFilters((prev) => ({ ...prev, [key]: value, page: 1 }));
//   };

//   const handleSortChange = (sortBy: string, sortOrder = "desc"): void => {
//     setFilters((prev) => ({ ...prev, sortBy, sortOrder, page: 1 }));
//   };

//   const handlePageChange = (newPage: number): void => {
//     setFilters((prev) => ({ ...prev, page: newPage }));
//     window.scrollTo({ top: 0, behavior: "smooth" });
//   };

//   const clearFilters = (): void => {
//     setFilters({
//       type: "",
//       metalType: "",
//       minPrice: "",
//       maxPrice: "",
//       goldKt: "",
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

//   const getActiveVariant = (product: Product): ProductVariant | undefined => {
//     const variantIdx = activeVariantIndex[product.id] || 0;
//     return product.variants[variantIdx];
//   };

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

//     setActiveVariantIndex((prev) => ({ ...prev, [productId]: variantIndex }));
//     setCurrentImageIndex((prev) => ({ ...prev, [productId]: 0 }));
//   };

//   const getProductPrice = (product: Product): number => {
//     const activeVariant = getActiveVariant(product);
//     return activeVariant?.price || 0;
//   };

//   const getMetalColor = (metalType: string): string => {
//     const metalLower = metalType?.toLowerCase() || "";
//     if (metalLower.includes("rose")) return "#B76E79";
//     if (metalLower.includes("white")) return "#E5E4E2";
//     if (metalLower.includes("platinum")) return "#E5E4E2";
//     if (metalLower.includes("silver")) return "#C0C0C0";
//     if (metalLower.includes("yellow")) return "#FFD700";
//     return "#D4AF37";
//   };

//   // ✅ Handle product click with variant ID
//   const handleProductClick = (
//     e: MouseEvent<HTMLAnchorElement>,
//     productId: string,
//     product: Product
//   ): void => {
//     e.preventDefault();
//     const activeVariant = getActiveVariant(product);
//     const variantId = activeVariant?.id;

//     if (variantId) {
//       navigate(`/products/rings/${productId}?variant=${variantId}`);
//     } else {
//       navigate(`/products/rings/${productId}`);
//     }
//   };

//   if (loading) {
//     return (
//       <div className="min-h-screen bg-gray-50 pt-32 flex items-center justify-center">
//         <div className="text-xl text-gray-600">Loading products...</div>
//       </div>
//     );
//   }

//   return (
//     <div className="min-h-screen bg-gray-50 pt-32 px-4 md:px-8 lg:px-16 mb-20">
//       {/* Breadcrumb */}
//       <div className="max-w-[1920px] mx-auto mb-6">
//         <div className="flex items-center gap-2 text-sm text-gray-600">
//           <span className="cursor-pointer hover:text-[#523A25] transition-colors">
//             Home
//           </span>
//           <MdKeyboardArrowRight size={20} />
//           <span className="text-[#523A25] font-medium">Rings</span>
//         </div>
//       </div>

//       {/* Page Title & Search */}
//       <div className="max-w-[1920px] mx-auto mb-6">
//         <div className="flex items-center justify-between gap-4 flex-wrap">
//           <div>
//             <h1 className="text-2xl md:text-3xl font-medium text-[#161C2D]">
//               All Rings
//             </h1>
//             <p className="text-sm text-gray-600 mt-2">
//               {pagination.totalItems} products found
//             </p>
//           </div>

//           <div className="relative w-full md:w-96">
//             <input
//               type="text"
//               placeholder="Search rings..."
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
//           <div className="flex items-center gap-3 flex-wrap">
//             <button
//               onClick={() => setFilterOpen(true)}
//               className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:border-[#523A25] transition-colors"
//             >
//               <HiOutlineAdjustmentsHorizontal size={20} />
//               <span className="font-medium">FILTER</span>
//             </button>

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
//           </div>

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
//               <option value="name-asc">Name: A to Z</option>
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
//           <>
//             <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
//               {productData.map((product) => {
//                 const activeVariant = getActiveVariant(product);
//                 const images = getActiveVariantImages(product);
//                 const imagesCount = images.length;
//                 const currentIndex = currentImageIndex[product.id] || 0;

//                 return (
//                   <motion.div
//                     key={product.id}
//                     initial={{ opacity: 0, y: 20 }}
//                     animate={{ opacity: 1, y: 0 }}
//                     transition={{ duration: 0.3 }}
//                     className="bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden group"
//                   >
//                     <div className="relative bg-white aspect-square overflow-hidden">
//                       {imagesCount > 1 && (
//                         <>
//                           <button
//                             onClick={(e) => handlePrevImage(e, product.id)}
//                             className="absolute left-2 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity z-10 shadow-lg"
//                           >
//                             <AiOutlineLeft
//                               size={20}
//                               className="text-gray-700"
//                             />
//                           </button>
//                           <button
//                             onClick={(e) => handleNextImage(e, product.id)}
//                             className="absolute right-2 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity z-10 shadow-lg"
//                           >
//                             <AiOutlineRight
//                               size={20}
//                               className="text-gray-700"
//                             />
//                           </button>
//                         </>
//                       )}

//                       {imagesCount > 1 && (
//                         <div className="absolute bottom-2 left-1/2 -translate-x-1/2 z-10 bg-black/50 text-white text-xs px-3 py-1 rounded-full">
//                           {currentIndex + 1} / {imagesCount}
//                         </div>
//                       )}

//                       {product.variants?.length > 1 && (
//                         <div className="absolute top-2 left-2 bg-[#d4af37] z-10 text-white text-xs px-2 py-1 rounded-full font-medium">
//                           {product.variants.length} Variants
//                         </div>
//                       )}

//                       <button
//                         onClick={(e) => {
//                           e.preventDefault();
//                           e.stopPropagation();
//                           toggleFavorite(product.id);
//                         }}
//                         className="absolute cursor-pointer top-4 right-4 bg-white/80 hover:bg-white p-2 rounded-full transition-all z-10 shadow-lg"
//                       >
//                         {favorites.includes(product.id) ? (
//                           <AiFillHeart size={20} className="text-red-500" />
//                         ) : (
//                           <AiOutlineHeart size={20} className="text-gray-600" />
//                         )}
//                       </button>

//                       <Link
//                         to={`/products/rings/${product.id}`}
//                         onClick={(e) =>
//                           handleProductClick(e, product.id, product)
//                         }
//                       >
//                         <img
//                           src={getCurrentDisplayImage(product)}
//                           alt={product.name}
//                           className="w-full h-full object-contain transition-opacity duration-300"
//                         />
//                       </Link>
//                     </div>

//                     <div className="p-4 bg-neutral-50">
//                       <div className="flex items-center gap-2 mb-2">
//                         {product.category && (
//                           <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded">
//                             {product.category.name}
//                           </span>
//                         )}
//                         {product.subcategory && (
//                           <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded">
//                             {product.subcategory.name}
//                           </span>
//                         )}
//                       </div>

//                       <a
//                         href={`/products/rings/${product.id}`}
//                         onClick={(e) =>
//                           handleProductClick(e, product.id, product)
//                         }
//                       >
//                         <h3 className="text-sm text-gray-700 hover:text-[#523A25] transition-colors cursor-pointer mb-2 line-clamp-2">
//                           {product.name}
//                         </h3>
//                       </a>

//                       <div className="flex items-center gap-2 mb-3">
//                         <span className="text-md font-medium text-[#161C2D]">
//                           ₹{getProductPrice(product).toLocaleString()}
//                         </span>
//                       </div>

//                       {product.variants?.length > 1 && (
//                         <div className="flex gap-2 items-center mb-2">
//                           {product.variants.map((variant, idx) => {
//                             const ringColor = getMetalColor(variant.metalType);
//                             const isActive =
//                               (activeVariantIndex[product.id] || 0) === idx;

//                             return (
//                               <button
//                                 key={variant.id}
//                                 onClick={(e) =>
//                                   handleVariantSwitch(e, product.id, idx)
//                                 }
//                                 className={`w-6 h-6 rounded-full border-2 transition-all hover:scale-110 ${
//                                   isActive
//                                     ? "ring-2 ring-offset-2 ring-[#523A25]"
//                                     : ""
//                                 }`}
//                                 style={{
//                                   borderColor: ringColor,
//                                   backgroundColor: ringColor,
//                                 }}
//                                 title={`${variant.metalType} ${
//                                   variant.goldKt || ""
//                                 }`}
//                               />
//                             );
//                           })}
//                         </div>
//                       )}

//                       {activeVariant && (
//                         <div className="text-xs text-gray-500">
//                           {activeVariant.metalType}
//                           {activeVariant.goldKt && ` • ${activeVariant.goldKt}`}
//                           {activeVariant.goldWeight &&
//                             ` • ${activeVariant.goldWeight}g`}
//                         </div>
//                       )}
//                     </div>
//                   </motion.div>
//                 );
//               })}
//             </div>

//             {/* Pagination */}
//             {pagination.totalPages > 1 && (
//               <div className="flex justify-center items-center gap-2 mt-12">
//                 <button
//                   onClick={() => handlePageChange(pagination.currentPage - 1)}
//                   disabled={!pagination.hasPreviousPage}
//                   className="px-4 py-2 border border-gray-300 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:border-[#523A25] transition-colors"
//                 >
//                   Previous
//                 </button>

//                 <div className="flex gap-2">
//                   {Array.from(
//                     { length: Math.min(5, pagination.totalPages) },
//                     (_, i) => {
//                       let pageNum: number;
//                       if (pagination.totalPages <= 5) {
//                         pageNum = i + 1;
//                       } else if (pagination.currentPage <= 3) {
//                         pageNum = i + 1;
//                       } else if (
//                         pagination.currentPage >=
//                         pagination.totalPages - 2
//                       ) {
//                         pageNum = pagination.totalPages - 4 + i;
//                       } else {
//                         pageNum = pagination.currentPage - 2 + i;
//                       }

//                       return (
//                         <button
//                           key={pageNum}
//                           onClick={() => handlePageChange(pageNum)}
//                           className={`px-4 py-2 border rounded-lg transition-colors ${
//                             pagination.currentPage === pageNum
//                               ? "bg-[#523A25] text-white border-[#523A25]"
//                               : "border-gray-300 hover:border-[#523A25]"
//                           }`}
//                         >
//                           {pageNum}
//                         </button>
//                       );
//                     }
//                   )}
//                 </div>

//                 <button
//                   onClick={() => handlePageChange(pagination.currentPage + 1)}
//                   disabled={!pagination.hasNextPage}
//                   className="px-4 py-2 border border-gray-300 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:border-[#523A25] transition-colors"
//                 >
//                   Next
//                 </button>
//               </div>
//             )}
//           </>
//         )}
//       </div>

//       {/* Filter Sidebar */}
//       <AnimatePresence>
//         {filterOpen && (
//           <>
//             <motion.div
//               initial={{ opacity: 0 }}
//               animate={{ opacity: 1 }}
//               exit={{ opacity: 0 }}
//               className="fixed inset-0 bg-black/50 z-[9998]"
//               onClick={() => setFilterOpen(false)}
//             />

//             <motion.div
//               initial={{ x: "-100%" }}
//               animate={{ x: 0 }}
//               exit={{ x: "-100%" }}
//               className="fixed top-0 left-0 h-screen w-[320px] bg-white z-[9999] shadow-2xl overflow-y-auto"
//             >
//               <div className="flex items-center justify-between p-6 border-b">
//                 <h2 className="text-xl font-bold">Filters</h2>
//                 <button onClick={() => setFilterOpen(false)}>
//                   <AiOutlineClose size={20} />
//                 </button>
//               </div>

//               <div className="p-6">
//                 <div className="mb-8">
//                   <h3 className="font-bold mb-4">Price Range</h3>
//                   <div className="flex gap-2">
//                     <input
//                       type="number"
//                       placeholder="Min"
//                       value={filters.minPrice}
//                       onChange={(e) =>
//                         handleFilterChange("minPrice", e.target.value)
//                       }
//                       className="w-full px-3 py-2 border rounded-lg"
//                     />
//                     <input
//                       type="number"
//                       placeholder="Max"
//                       value={filters.maxPrice}
//                       onChange={(e) =>
//                         handleFilterChange("maxPrice", e.target.value)
//                       }
//                       className="w-full px-3 py-2 border rounded-lg"
//                     />
//                   </div>
//                 </div>

//                 <div className="mb-8">
//                   <h3 className="font-bold mb-4">Metal Type</h3>
//                   <select
//                     value={filters.metalType}
//                     onChange={(e) =>
//                       handleFilterChange("metalType", e.target.value)
//                     }
//                     className="w-full px-3 py-2 border rounded-lg"
//                   >
//                     <option value="">All Metals</option>
//                     {availableFilters.metalTypes.map((metal) => (
//                       <option key={metal} value={metal}>
//                         {metal}
//                       </option>
//                     ))}
//                   </select>
//                 </div>

//                 <div className="mb-8">
//                   <h3 className="font-bold mb-4">Gold Karat</h3>
//                   <select
//                     value={filters.goldKt}
//                     onChange={(e) =>
//                       handleFilterChange("goldKt", e.target.value)
//                     }
//                     className="w-full px-3 py-2 border rounded-lg"
//                   >
//                     <option value="">All Karats</option>
//                     {availableFilters.goldKarats.map((kt) => (
//                       <option key={kt} value={kt}>
//                         {kt}
//                       </option>
//                     ))}
//                   </select>
//                 </div>
//               </div>

//               <div className="sticky bottom-0 bg-white border-t p-6 flex gap-3">
//                 <button
//                   onClick={() => {
//                     clearFilters();
//                     setFilterOpen(false);
//                   }}
//                   className="flex-1 py-3 border rounded-lg"
//                 >
//                   Clear All
//                 </button>
//                 <button
//                   onClick={() => setFilterOpen(false)}
//                   className="flex-1 py-3 bg-[#523A25] text-white rounded-lg"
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

// export default Rings;

// pages/Rings.tsx

import { useEffect, useRef, useState } from "react";

const Rings = () => {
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
      key={key} // Force re-render when key changes
      category="rings"
      title="All Rings"
      apiEndpoint="/rings"
      filterOptionsEndpoint="/rings/filter-options"
      urlParams={Object.fromEntries(searchParams.entries())} // Pass all URL params
    />
  );
};

export default Rings;
