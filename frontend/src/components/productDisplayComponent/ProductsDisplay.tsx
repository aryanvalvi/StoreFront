import { useEffect, useState, useMemo, useCallback, useRef } from "react";
import type { MouseEvent, ChangeEvent } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { AiOutlineClose, AiOutlineSearch } from "react-icons/ai";
import { HiOutlineAdjustmentsHorizontal } from "react-icons/hi2";
import { MdKeyboardArrowRight } from "react-icons/md";
import {
  useAppDispatch,
  useAppSelector,
} from "../../ReduxStore/hook/ReduxCustomHook";
import { userLike } from "../../ReduxStore/slices/login/LoginSlice";
import { useNavigate, useLocation, useSearchParams } from "react-router-dom";

// Import child components
import ProductCard from "./ProductCard";
import LoadingState from "./LoadingState";
import ErrorState from "./ErrorState";
import EmptyState from "./EmptyState";
import Pagination from "./Pagination";
import FilterSidebar from "./FilterSidebar";

// Interfaces remain the same...
export interface ProductImage {
  id: string;
  filePath: string;
  filename: string;
  imageOrder: number;
  createdAt: string;
}

export interface ProductVariant {
  id: string;
  skuNo: string;
  metalType: string;
  goldKt?: string;
  goldWeight?: number;
  heightMm?: number;
  widthMm?: number;
  lengthMm?: number;
  chainLengthInch?: number;
  ringSize?: string;
  diamondCt?: number;
  diamondCount?: number;
  diamondQuality?: string;
  diamondColor?: string;
  minRingSizeMm?: number;
  maxRingSizeMm?: number;
  baseRingSizeMm?: number;
  pricePerMmChange?: number;
  price?: number;
  stockQty?: number;
  images?: ProductImage[];
  [key: string]: any;
}

export interface Category {
  id: string;
  name: string;
  _count: {
    products: number;
  };
}

export interface Subcategory {
  id: string;
  name: string;
  _count: {
    products: number;
  };
}

export interface Product {
  id: string;
  name: string;
  description?: string;
  category?: Category;
  subcategory?: Subcategory;
  basePrice?: number;
  status?: string;
  variants: ProductVariant[];
  [key: string]: any;
}

export interface FilterOptions {
  categories: Category[];
  subcategories: Subcategory[];
  metalTypes: string[];
  goldKarats: string[];
  priceRange: {
    min: number;
    max: number;
  };
}

export interface Filters {
  category: string;
  subcategory: string;
  metalType: string;
  goldKt: string;
  minPrice: string;
  maxPrice: string;
  search: string;
  sortBy: string;
  sortOrder: string;
  page: number;
  limit: number;
  inStock: boolean;
  hasDiamond: boolean;
}

export interface Pagination {
  currentPage: number;
  totalPages: number;
  totalItems: number;
  itemsPerPage: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
}

export interface User {
  id?: string;
  wishlist?: string[];
  data?: any;
  user?: any;
}

export interface CurrentImageIndex {
  [productId: string]: number;
}

export interface ActiveVariantIndex {
  [productId: string]: number;
}

const getDefaultVariantIndex = (product: Product): number => {
  const productName = product.name.trim().toLowerCase();
  const shouldAvoidRoseGold =
    productName.startsWith("oval bracelet") ||
    productName.startsWith("heart pendant") ||
    productName.startsWith("stud earrings") ||
    productName.startsWith("solitaire ring") ||
    productName.startsWith("bridal ring model 01") ||
    productName.startsWith("half necklace");

  if (!shouldAvoidRoseGold) return 0;

  const nonRoseGoldIndex = product.variants.findIndex((variant) => {
    const metalType = variant.metalType?.trim().toLowerCase();
    return metalType !== "rg" && !metalType?.includes("rose gold");
  });

  return nonRoseGoldIndex >= 0 ? nonRoseGoldIndex : 0;
};

interface ProductsDisplayProps {
  category: "products" | "rings" | "bracelets" | "necklaces";
  title?: string;
  apiEndpoint: string;
  filterOptionsEndpoint: string;
  urlParams?: Record<string, string>;
  searchParams?: any;
  isSearchMode?: boolean;
}

const ProductsDisplay = ({
  category,
  title = "All Products",
  apiEndpoint,
  filterOptionsEndpoint,
  urlParams = {},
  searchParams = {},
  isSearchMode = false,
}: ProductsDisplayProps) => {
  const navigate = useNavigate();
  const location = useLocation();
  const [urlSearchParams] = useSearchParams();

  // Use ref to track if we're updating URL from inside component
  const isUpdatingUrl = useRef(false);
  const previousFiltersRef = useRef<Filters | null>(null);

  // State management
  const [filterOpen, setFilterOpen] = useState<boolean>(false);
  const [productData, setProductData] = useState<Product[]>([]);
  const [currentImageIndex, setCurrentImageIndex] = useState<CurrentImageIndex>(
    {}
  );
  const [activeVariantIndex, setActiveVariantIndex] =
    useState<ActiveVariantIndex>({});
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [wishlistLoading, setWishlistLoading] = useState<{
    [key: string]: boolean;
  }>({});

  const dispatch = useAppDispatch();
  const authState = useAppSelector((state) => state.authReducer);

  const user = authState?.user?.data;
  const wishlist = useMemo(() => user?.wishlist || [], [user?.wishlist]);

  const [filterOptions, setFilterOptions] = useState<FilterOptions>({
    categories: [],
    subcategories: [],
    metalTypes: [],
    goldKarats: [],
    priceRange: { min: 0, max: 100000 },
  });

  // Get the search query from searchParams for search mode
  const searchQuery = useMemo(() => {
    if (isSearchMode && searchParams?.q) {
      return searchParams.q;
    }
    return "";
  }, [isSearchMode, searchParams]);

  // Initialize filters from URL search params ONCE
  const [filters, setFilters] = useState<Filters>(() => {
    const params = Object.fromEntries(urlSearchParams.entries());

    return {
      category: params.type || urlParams.type || "",
      subcategory: params.subcategory || urlParams.subcategory || "",
      metalType: params.metalType || urlParams.metalType || "",
      goldKt: params.goldKt || urlParams.goldKt || "",
      minPrice: params.minPrice || urlParams.minPrice || "",
      maxPrice: params.maxPrice || urlParams.maxPrice || "",
      search: params.search || urlParams.search || searchQuery || "",
      sortBy: params.sortBy || urlParams.sortBy || "createdAt",
      sortOrder: params.sortOrder || urlParams.sortOrder || "desc",
      page: parseInt(params.page || urlParams.page || "1"),
      limit: 20,
      inStock: (params.inStock || urlParams.inStock) === "true",
      hasDiamond: (params.hasDiamond || urlParams.hasDiamond) === "true",
    };
  });

  const [pagination, setPagination] = useState<Pagination>({
    currentPage: 1,
    totalPages: 1,
    totalItems: 0,
    itemsPerPage: 20,
    hasNextPage: false,
    hasPreviousPage: false,
  });

  const API_URL = import.meta.env.VITE_API_URL_API;

  // Memoized helper functions (keep all existing ones)
  const getMetalColor = useCallback((metalType: string): string => {
    const metalLower = metalType?.toLowerCase() || "";
    if (metalLower.includes("rose") || metalLower === "rg") return "#B76E79";
    if (metalLower.includes("white") || metalLower === "wg") return "#E5E4E2";
    if (metalLower.includes("platinum")) return "#E5E4E2";
    if (metalLower.includes("silver")) return "#C0C0C0";
    if (metalLower.includes("yellow") || metalLower === "yg") return "#FFD700";
    return "#D4AF37";
  }, []);

  const formatMetalType = useCallback((metalType: string): string => {
    const metalLower = metalType?.toLowerCase() || "";
    if (metalLower === "yg") return "Yellow Gold";
    if (metalLower === "wg") return "White Gold";
    if (metalLower === "rg") return "Rose Gold";
    return metalType;
  }, []);

  const getImageUrl = useCallback(
    (filePath: string): string => {
      const filename = filePath.split("\\").pop()?.split("/").pop() ?? "";
      return `${API_URL}/uploads/products/${filename}`;
    },
    [API_URL]
  );

  const getActiveVariant = useCallback(
    (product: Product): ProductVariant | undefined => {
      const variantIdx = activeVariantIndex[product.id] || 0;
      return product.variants[variantIdx];
    },
    [activeVariantIndex]
  );

  const getActiveVariantImages = useCallback(
    (product: Product): ProductImage[] => {
      const activeVariant = getActiveVariant(product);
      if (activeVariant?.images?.length) {
        return activeVariant.images.sort((a, b) => a.imageOrder - b.imageOrder);
      }
      return [];
    },
    [getActiveVariant]
  );

  const getCurrentDisplayImage = useCallback(
    (product: Product): string => {
      const images = getActiveVariantImages(product);
      if (images.length > 0) {
        const currentIndex = currentImageIndex[product.id] || 0;
        return getImageUrl(images[currentIndex].filePath);
      }
      return "/images/placeholder.png";
    },
    [getActiveVariantImages, currentImageIndex, getImageUrl]
  );

  const getProductPrice = useCallback(
    (product: Product): number => {
      const activeVariant = getActiveVariant(product);
      return activeVariant?.price || 0;
    },
    [getActiveVariant]
  );

  const getBreadcrumbText = useCallback(() => {
    switch (category) {
      case "rings":
        return "Rings";
      case "bracelets":
        return "Bracelets";
      case "necklaces":
        return "Necklaces";
      default:
        return "Products";
    }
  }, [category]);

  // Fetch filter options - only once on mount
  const fetchFilterOptions = useCallback(async (): Promise<void> => {
    try {
      const res = await fetch(`${API_URL}${filterOptionsEndpoint}`, {
        method: "GET",
        credentials: "include",
      });
      const data = await res.json();
      if (data.success && data.filters) {
        setFilterOptions(data.filters);
      }
    } catch (error) {
      console.error("Error fetching filter options:", error);
    }
  }, [API_URL, filterOptionsEndpoint]);

  // Create a stable query string from filters
  const filtersQueryString = useMemo(() => {
    const params = new URLSearchParams();

    if (isSearchMode && searchQuery) {
      params.append("q", searchQuery);
      if (filters.page) params.append("page", String(filters.page));
      if (filters.limit) params.append("limit", String(filters.limit));
    } else {
      Object.keys(filters).forEach((key) => {
        const value = filters[key as keyof Filters];
        if (value !== "" && value !== false) {
          if (key === "category") {
            params.append("type", String(value));
          } else {
            params.append(key, String(value));
          }
        }
      });
    }

    return params.toString();
  }, [filters, isSearchMode, searchQuery]);

  // Fetch products - memoize with proper dependencies
  const fetchProducts = useCallback(async (): Promise<void> => {
    setLoading(true);
    setError(null);

    try {
      const queryParams = new URLSearchParams();
      queryParams.append("_", Date.now().toString());

      if (isSearchMode && searchQuery) {
        queryParams.append("q", searchQuery);
        if (filters.page) queryParams.append("page", String(filters.page));
        if (filters.limit) queryParams.append("limit", String(filters.limit));
      } else {
        Object.keys(filters).forEach((key) => {
          const value = filters[key as keyof Filters];
          if (value !== "" && value !== false) {
            if (key === "category") {
              queryParams.append("type", String(value));
            } else {
              queryParams.append(key, String(value));
            }
          }
        });
      }

      const res = await fetch(`${API_URL}${apiEndpoint}?${queryParams}`, {
        method: "GET",
        credentials: "include",
      });

      if (!res.ok) {
        throw new Error(`HTTP error! status: ${res.status}`);
      }

      const data = await res.json();

      if (data.success && data.data) {
        setProductData(data.data);
        setPagination(data.pagination);

        const initialImageIndices: CurrentImageIndex = {};
        const initialVariantIndices: ActiveVariantIndex = {};
        data.data.forEach((product: Product) => {
          initialImageIndices[product.id] = 0;
          initialVariantIndices[product.id] = getDefaultVariantIndex(product);
        });
        setCurrentImageIndex(initialImageIndices);
        setActiveVariantIndex(initialVariantIndices);
      } else {
        throw new Error(data.message || "Failed to fetch products");
      }
    } catch (error) {
      console.error("Error fetching products:", error);
      setError((error as Error).message);
    } finally {
      setLoading(false);
    }
  }, [API_URL, apiEndpoint, filters, isSearchMode, searchQuery]);

  // Event handlers
  const handleFilterChange = useCallback(
    (key: keyof Filters, value: string | boolean): void => {
      setFilters((prev) => ({
        ...prev,
        [key]: value,
        page: 1,
      }));
    },
    []
  );

  const handleSortChange = useCallback(
    (sortBy: string, sortOrder = "desc"): void => {
      setFilters((prev) => ({
        ...prev,
        sortBy,
        sortOrder,
        page: 1,
      }));
    },
    []
  );

  const handlePageChange = useCallback((newPage: number): void => {
    setFilters((prev) => ({
      ...prev,
      page: newPage,
    }));
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  const clearFilters = useCallback((): void => {
    setFilters({
      category: "",
      subcategory: "",
      metalType: "",
      goldKt: "",
      minPrice: "",
      maxPrice: "",
      search: searchQuery || "", // Keep search query if in search mode
      sortBy: "createdAt",
      sortOrder: "desc",
      page: 1,
      limit: 20,
      inStock: false,
      hasDiamond: false,
    });
  }, [searchQuery]);

  // Image and variant handlers (keep existing ones)
  const handleNextImage = useCallback(
    (e: MouseEvent<HTMLButtonElement>, productId: string): void => {
      e.preventDefault();
      e.stopPropagation();
      const product = productData.find((p) => p.id === productId);
      if (!product) return;

      const images = getActiveVariantImages(product);
      const totalImages = images.length;

      setCurrentImageIndex((prev) => ({
        ...prev,
        [productId]: ((prev[productId] || 0) + 1) % totalImages,
      }));
    },
    [productData, getActiveVariantImages]
  );

  const handlePrevImage = useCallback(
    (e: MouseEvent<HTMLButtonElement>, productId: string): void => {
      e.preventDefault();
      e.stopPropagation();
      const product = productData.find((p) => p.id === productId);
      if (!product) return;

      const images = getActiveVariantImages(product);
      const totalImages = images.length;

      setCurrentImageIndex((prev) => ({
        ...prev,
        [productId]:
          prev[productId] === 0 ? totalImages - 1 : prev[productId] - 1,
      }));
    },
    [productData, getActiveVariantImages]
  );

  const handleVariantSwitch = useCallback(
    (
      e: MouseEvent<HTMLButtonElement>,
      productId: string,
      variantIndex: number
    ): void => {
      e.preventDefault();
      e.stopPropagation();

      const product = productData.find((p) => p.id === productId);
      if (!product) return;

      const currentImageIdx = currentImageIndex[product.id] || 0;
      const newVariant = product.variants[variantIndex];
      const newVariantImagesCount = newVariant?.images?.length || 0;

      setActiveVariantIndex((prev) => ({
        ...prev,
        [productId]: variantIndex,
      }));

      setCurrentImageIndex((prev) => ({
        ...prev,
        [productId]:
          currentImageIdx < newVariantImagesCount ? currentImageIdx : 0,
      }));
    },
    [productData, currentImageIndex]
  );

  const toggleFavorite = useCallback(
    async (id: string): Promise<void> => {
      if (!user) {
        alert("Please login to like products");
        return;
      }

      setWishlistLoading((prev) => ({ ...prev, [id]: true }));

      try {
        await dispatch(userLike(id)).unwrap();
      } catch (error) {
        console.error("Failed to update wishlist:", error);
      } finally {
        setWishlistLoading((prev) => ({ ...prev, [id]: false }));
      }
    },
    [user, dispatch]
  );

  // Effects

  // 1. Fetch filter options only once on mount
  useEffect(() => {
    fetchFilterOptions();
  }, [fetchFilterOptions]);

  // 2. Fetch products when filters change
  useEffect(() => {
    // Only fetch if filters have actually changed
    if (
      !previousFiltersRef.current ||
      JSON.stringify(filters) !== JSON.stringify(previousFiltersRef.current)
    ) {
      fetchProducts();
      previousFiltersRef.current = { ...filters };
    }
  }, [filtersQueryString, fetchProducts]);

  // 3. Update URL when filters change (but prevent infinite loop)
  useEffect(() => {
    if (isUpdatingUrl.current) {
      isUpdatingUrl.current = false;
      return;
    }

    const params = new URLSearchParams();

    if (filters.category) params.set("type", filters.category);
    if (filters.metalType) params.set("metalType", filters.metalType);
    if (filters.minPrice) params.set("minPrice", filters.minPrice);
    if (filters.maxPrice) params.set("maxPrice", filters.maxPrice);
    if (filters.goldKt) params.set("goldKt", filters.goldKt);
    if (filters.subcategory) params.set("subcategory", filters.subcategory);
    if (filters.inStock) params.set("inStock", "true");
    if (filters.hasDiamond) params.set("hasDiamond", "true");
    if (filters.search) params.set("search", filters.search);
    if (filters.sortBy !== "createdAt") params.set("sortBy", filters.sortBy);
    if (filters.sortOrder !== "desc")
      params.set("sortOrder", filters.sortOrder);
    if (filters.page !== 1) params.set("page", filters.page.toString());

    // For search mode, also include the search query as 'q'
    if (isSearchMode && searchQuery) {
      params.set("q", searchQuery);
    }

    const newUrl = `${location.pathname}${
      params.toString() ? `?${params.toString()}` : ""
    }`;

    // Only navigate if URL actually changed
    if (newUrl !== `${location.pathname}${location.search}`) {
      isUpdatingUrl.current = true;
      navigate(newUrl, { replace: true });
    }
  }, [filters, navigate, location.pathname, isSearchMode, searchQuery]);

  return (
    <div className="min-h-screen bg-gray-50 pt-32 px-4 md:px-8 lg:px-16 mb-20 mt-5">
      {/* Breadcrumb */}
      <div className="max-w-[1920px] mx-auto mb-6">
        <div className="flex items-center gap-2 text-sm text-gray-600">
          <span className="cursor-pointer hover:text-[#523A25] transition-colors">
            Home
          </span>
          <MdKeyboardArrowRight size={20} />
          <span className="text-[#523A25] font-medium">
            {getBreadcrumbText()}
          </span>
        </div>
      </div>

      {/* Page Title & Search */}
      <div className="max-w-[1920px] mx-auto mb-6">
        <div className="flex items-center justify-between gap-4 flex-wrap">
          <div>
            <h1 className="text-2xl md:text-3xl font-medium text-[#161C2D]">
              {title}
            </h1>
            <p className="text-sm text-gray-600 mt-2">
              {pagination?.totalItems} products found
            </p>
          </div>

          <div className="relative w-full md:w-96">
            <input
              type="text"
              placeholder="Search products..."
              value={filters.search}
              onChange={(e: ChangeEvent<HTMLInputElement>) =>
                handleFilterChange("search", e.target.value)
              }
              className="w-full px-4 py-2 pl-10 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#523A25]"
            />
            <AiOutlineSearch
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
              size={20}
            />
          </div>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="max-w-[1920px] mx-auto mb-8">
        <div className="flex items-center justify-between gap-4 flex-wrap">
          <div className="flex items-center gap-3 flex-wrap">
            <button
              onClick={() => setFilterOpen(true)}
              className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:border-[#523A25] transition-colors"
            >
              <HiOutlineAdjustmentsHorizontal size={20} />
              <span className="font-medium">FILTER</span>
            </button>

            {filters.category && (
              <span className="px-3 py-1 bg-[#523A25] text-white text-sm rounded-full flex items-center gap-2">
                {filters.category}
                <AiOutlineClose
                  className="cursor-pointer"
                  onClick={() => handleFilterChange("category", "")}
                  size={14}
                />
              </span>
            )}
            {filters.metalType && (
              <span className="px-3 py-1 bg-[#523A25] text-white text-sm rounded-full flex items-center gap-2">
                {filters.metalType}
                <AiOutlineClose
                  className="cursor-pointer"
                  onClick={() => handleFilterChange("metalType", "")}
                  size={14}
                />
              </span>
            )}
            {(filters.minPrice || filters.maxPrice) && (
              <span className="px-3 py-1 bg-[#523A25] text-white text-sm rounded-full flex items-center gap-2">
                ₹{filters.minPrice || 0} - ₹{filters.maxPrice || "∞"}
                <AiOutlineClose
                  className="cursor-pointer"
                  onClick={() => {
                    handleFilterChange("minPrice", "");
                    handleFilterChange("maxPrice", "");
                  }}
                  size={14}
                />
              </span>
            )}
          </div>

          <div className="flex items-center gap-2">
            <span className="text-md font-medium text-gray-600">Sort by</span>
            <select
              value={`${filters.sortBy}-${filters.sortOrder}`}
              onChange={(e: ChangeEvent<HTMLSelectElement>) => {
                const [sortBy, sortOrder] = e.target.value.split("-");
                handleSortChange(sortBy, sortOrder);
              }}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#523A25]"
            >
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="createdAt-desc">Newest First</option>
              <option value="createdAt-asc">Oldest First</option>
              <option value="name-asc">Name: A to Z</option>
              <option value="name-desc">Name: Z to A</option>
            </select>
          </div>
        </div>
      </div>

      {loading && <LoadingState />}
      {error && !loading && (
        <ErrorState error={error} onRetry={fetchProducts} />
      )}

      {!loading && !error && (
        <div className="max-w-[1920px] mx-auto">
          {productData.length === 0 ? (
            <EmptyState onClearFilters={clearFilters} />
          ) : (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {productData.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    currentImageIndex={currentImageIndex}
                    activeVariantIndex={activeVariantIndex}
                    wishlist={wishlist}
                    wishlistLoading={wishlistLoading}
                    toggleFavorite={toggleFavorite}
                    handlePrevImage={handlePrevImage}
                    handleNextImage={handleNextImage}
                    handleVariantSwitch={handleVariantSwitch}
                    getActiveVariant={getActiveVariant}
                    getActiveVariantImages={getActiveVariantImages}
                    getCurrentDisplayImage={getCurrentDisplayImage}
                    getMetalColor={getMetalColor}
                    formatMetalType={formatMetalType}
                    getProductPrice={getProductPrice}
                  />
                ))}
              </div>

              {pagination?.totalPages > 1 && (
                <Pagination
                  pagination={pagination}
                  onPageChange={handlePageChange}
                />
              )}
            </>
          )}
        </div>
      )}

      <FilterSidebar
        filterOpen={filterOpen}
        setFilterOpen={setFilterOpen}
        filterOptions={filterOptions}
        filters={filters}
        handleFilterChange={handleFilterChange}
        clearFilters={clearFilters}
        categoryType={category}
      />
    </div>
  );
};

export default ProductsDisplay;
