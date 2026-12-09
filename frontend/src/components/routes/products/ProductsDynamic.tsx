import { useEffect, useState } from "react";
import type { MouseEvent, ChangeEvent } from "react";
import { motion } from "framer-motion";
import { AiOutlineLeft, AiOutlineShoppingCart } from "react-icons/ai";
import { useParams, useSearchParams } from "react-router-dom";
import {
  useAppDispatch,
  useAppSelector,
} from "../../../ReduxStore/hook/ReduxCustomHook";
import { addToCart } from "../../../ReduxStore/slices/cart";
import { useNavigate, useLocation } from "react-router-dom";
// Define TypeScript interfaces for data structures
interface ProductImage {
  id: string;
  filePath: string;
  filename: string;
  imageOrder: number;
  createdAt: string;
}

interface ProductVariant {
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

interface Category {
  id: string;
  name: string;
  _count?: {
    products: number;
  };
}

interface Subcategory {
  id: string;
  name: string;
  _count?: {
    products: number;
  };
}

interface Product {
  id: string;
  productNo?: string;
  name: string;
  description?: string;
  category?: Category;
  subcategory?: Subcategory;
  basePrice?: number;
  status?: string;
  variants: ProductVariant[];
  [key: string]: any;
}

interface CartItem {
  id: string;
  productId: string;
  name: string;
  category?: Category;
  subcategory?: Subcategory;
  description?: string;
  selectedVariant: {
    variantIndex: number;
    [key: string]: any;
  };
  images: string[];
  price: number;
  quantity: number;
  selectedVariantIndex: number;
  metalType?: string;
  goldKt?: string;
  selectedRingSize?: string;
  selectedRingSizeMm?: number;
  [key: string]: any;
}

interface MousePosition {
  x: number;
  y: number;
}

// Move the getMetalColor function here, before it's used
const getMetalColor = (metalType: string): string => {
  const metalLower = metalType?.toLowerCase() || "";

  if (metalLower.includes("rose") || metalLower === "rg") return "#B76E79";
  if (metalLower.includes("white") || metalLower === "wg") return "#E5E4E2";
  if (metalLower.includes("platinum")) return "#E5E4E2";
  if (metalLower.includes("silver")) return "#C0C0C0";
  if (metalLower.includes("yellow") || metalLower === "yg") return "#FFD700";

  return "#D4AF37"; // Default gold
};

const ProductsDynamic = () => {
  const params = useParams<{ id: string }>();
  const { id } = params;

  // ✅ Read variantId from URL
  const [searchParams] = useSearchParams();
  const variantIdFromUrl = searchParams.get("variantId");
  const authState = useAppSelector((state) => state.authReducer);
  const user = authState?.user?.data;

  const isLoggedIn = Boolean(user?.id);

  const [selectedImage, setSelectedImage] = useState<number>(0);
  const [selectedVariant, setSelectedVariant] = useState<number>(0);
  const [pendentSize, setPendentSize] = useState<number>(4);
  const [selectedRingUS, setSelectedRingUS] = useState<string | null>(null);
  const [selectedRingMm, setSelectedRingMm] = useState<number | null>(null);
  const [computedVariantPrice, setComputedVariantPrice] = useState<
    number | null
  >(null);
  const [mousePosition, setMousePosition] = useState<MousePosition>({
    x: 0,
    y: 0,
  });
  const [isHovering, setIsHovering] = useState<boolean>(false);
  const [productData, setProductData] = useState<Product | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const handleMouseMove = (e: MouseEvent<HTMLDivElement>): void => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setMousePosition({ x, y });
  };

  const API_URL = import.meta.env.VITE_API_URL_API;

  // Fetch single product data
  const fetchDataSingle = async (): Promise<void> => {
    try {
      setLoading(true);
      const res = await fetch(`${API_URL}/products/${id}`, {
        method: "GET",
        credentials: "include",
      });
      const data = await res.json();

      if (data.success && data.data) {
        setProductData(data.data);
        console.log("Product data from backend:", data.data);
      }
    } catch (error) {
      console.error("Error fetching product:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleAddToCart = (): void => {
    if (!isLoggedIn) {
      const currentPath = location.pathname + location.search;
      navigate(`/login?redirect=${encodeURIComponent(currentPath)}`);
      return;
    }
    if (!productData || selectedVariant === null) return;

    const finalPrice: number =
      computedVariantPrice !== null
        ? computedVariantPrice
        : productData.variants[selectedVariant]?.price ||
          productData.basePrice ||
          0;

    const cartItem: CartItem = {
      id: productData.id,
      productId: productData.productNo || productData.id,
      name: productData.name,
      category: productData.category,
      subcategory: productData.subcategory,
      description: productData.description,
      selectedVariant: {
        ...productData.variants[selectedVariant],
        variantIndex: selectedVariant,
      },
      images:
        productData.variants[selectedVariant]?.images?.map(
          (img: ProductImage) => getImageUrl(img.filePath)
        ) || [],
      price: finalPrice,
      quantity: 1,
      selectedVariantIndex: selectedVariant,
      metalType: productData.variants[selectedVariant]?.metalType,
      goldKt: productData.variants[selectedVariant]?.goldKt,
      selectedRingSize: selectedRingUS ?? undefined,
      selectedRingSizeMm: selectedRingMm ?? undefined,
    };

    dispatch(addToCart(cartItem));
  };

  useEffect(() => {
    fetchDataSingle();
  }, [id]);

  // ✅ Set initial variant based on URL parameter
  useEffect(() => {
    if (variantIdFromUrl && productData) {
      const variantsArray = getVariantsArray();
      const variantIndex = variantsArray.findIndex(
        (v) => v.id === variantIdFromUrl
      );

      if (variantIndex !== -1) {
        setSelectedVariant(variantIndex);
        setSelectedImage(0);
        console.log(
          `✅ Variant set from URL: ${variantIdFromUrl} at index ${variantIndex}`
        );
      }
    }
  }, [variantIdFromUrl, productData]);

  // Initialize ring sizing selection when variant changes
  useEffect(() => {
    const v = getCurrentVariant();
    if (!v) return;

    if (v.minRingSizeMm != null && v.maxRingSizeMm != null) {
      let initialUS: string | null = null;
      if (v.baseRingSizeMm) initialUS = mmToNearestUS(v.baseRingSizeMm);
      else if (v.ringSize) initialUS = String(v.ringSize);
      const available = getUSSizesInRange(v.minRingSizeMm, v.maxRingSizeMm);
      if (!initialUS || !available.includes(initialUS))
        initialUS = available[0] || null;

      const mm = initialUS ? ringSizeChart[initialUS] : null;
      setSelectedRingUS(initialUS);
      setSelectedRingMm(mm);
      setComputedVariantPrice(mm ? computeVariantPrice(v, mm) : null);
    } else {
      setSelectedRingUS(null);
      setSelectedRingMm(null);
      setComputedVariantPrice(null);
    }
  }, [selectedVariant, productData]);

  const getImageUrl = (filePath: string): string => {
    const filename = filePath.split("\\").pop()?.split("/").pop() ?? "";
    return `${API_URL}/uploads/products/${filename}`;
  };

  const ringSizeChart: Record<string, number> = {
    "3": 14.0,
    "3.5": 14.4,
    "4": 14.8,
    "4.5": 15.3,
    "5": 15.7,
    "5.5": 16.1,
    "6": 16.5,
    "6.5": 16.9,
    "7": 17.3,
    "7.5": 17.7,
    "8": 18.2,
    "8.5": 18.6,
    "9": 19.0,
    "9.5": 19.4,
    "10": 19.8,
    "10.5": 20.2,
    "11": 20.6,
    "11.5": 21.0,
    "12": 21.4,
    "12.5": 21.8,
    "13": 22.2,
  };

  const mmToNearestUS = (mm: number): string | null => {
    if (mm == null) return null;
    const entries = Object.entries(ringSizeChart);
    if (entries.length === 0) return null;
    let nearest = entries[0];
    entries.forEach((e) => {
      if (Math.abs(e[1] - mm) < Math.abs(nearest[1] - mm)) nearest = e;
    });
    return nearest[0];
  };

  const getUSSizesInRange = (minMm: number, maxMm: number): string[] => {
    return Object.keys(ringSizeChart).filter((k) => {
      const mm = ringSizeChart[k];
      return mm >= (minMm || -Infinity) && mm <= (maxMm || Infinity);
    });
  };

  const getVariantsArray = (): ProductVariant[] => {
    if (!productData?.variants) return [];
    return Array.isArray(productData.variants)
      ? productData.variants
      : Object.values(productData.variants);
  };

  const getCurrentVariantImages = (): string[] => {
    const variantsArray = getVariantsArray();
    if (variantsArray.length === 0 || !variantsArray[selectedVariant])
      return [];

    const currentVariantData = variantsArray[selectedVariant];
    if (
      !currentVariantData?.images ||
      !Array.isArray(currentVariantData.images)
    )
      return [];

    return [...currentVariantData.images]
      .sort((a, b) => (a.imageOrder || 0) - (b.imageOrder || 0))
      .map((img: ProductImage) => getImageUrl(img.filePath));
  };

  const getCurrentVariant = (): ProductVariant | null => {
    const variantsArray = getVariantsArray();
    return variantsArray[selectedVariant] || null;
  };

  const computeVariantPrice = (
    variant: ProductVariant,
    selectedMm: number
  ): number => {
    const basePrice = variant?.price || productData?.basePrice || 0;
    const baseMm = variant?.baseRingSizeMm || null;
    const perMm = variant?.pricePerMmChange || null;

    if (perMm == null || baseMm == null || selectedMm == null) return basePrice;

    const diff = selectedMm - baseMm;
    const adj = diff * perMm;
    const price = Math.round(basePrice + adj);
    return Math.max(0, price);
  };

  const getProductPrice = (): number => {
    const variant = getCurrentVariant();
    if (!variant) return productData?.basePrice || 0;

    if (computedVariantPrice !== null) return computedVariantPrice;

    return variant?.price || productData?.basePrice || 0;
  };
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);
  // ✅ Update URL when variant changes
  const handleVariantSwitch = (variantIndex: number): void => {
    setSelectedVariant(variantIndex);
    setSelectedImage(0);

    // Update URL with new variant ID
    const variantsArray = getVariantsArray();
    const newVariantId = variantsArray[variantIndex]?.id;
    if (newVariantId) {
      const newUrl = `${window.location.pathname}?variantId=${newVariantId}`;
      window.history.replaceState(null, "", newUrl);
    }
  };

  const handleThumbnailClick = (index: number): void => {
    setSelectedImage(index);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-white pt-32 flex items-center justify-center">
        <div className="text-xl text-gray-600">Loading product...</div>
      </div>
    );
  }

  if (!productData) {
    return (
      <div className="min-h-screen bg-white pt-32 flex items-center justify-center">
        <div className="text-md text-gray-600">Product not found</div>
      </div>
    );
  }

  const productImages = getCurrentVariantImages();
  const currentVariant = getCurrentVariant();
  const availableVariants = getVariantsArray().map((variant, index) => {
    // Use the getMetalColor function directly
    const ringColor = getMetalColor(variant.metalType);

    return {
      name: variant.metalType || `Variant ${index + 1}`,
      goldKt: variant.goldKt,
      color: ringColor,
      index: index,
    };
  });

  return (
    <div className="min-h-screen bg-white pt-32 px-4 md:px-8 lg:px-16 mb-10">
      <div className="max-w-[1400px] mx-auto">
        {/* Back Button */}
        <a href="/products">
          <button className="flex items-center gap-2 text-gray-700 hover:text-[#523A25] transition-colors mb-8">
            <AiOutlineLeft size={16} />
            <span className="font-medium text-sm">Back to Products</span>
          </button>
        </a>

        <div className="grid grid-cols-1 lg:grid-cols-[60%_40%] gap-12">
          {/* Left Side - Images */}
          <div className="shadow-xl">
            {/* Main Image Display */}
            <div className="rounded-3xl overflow-hidden mb-6 bg-gray-50">
              <div
                onMouseMove={handleMouseMove}
                onMouseEnter={() => setIsHovering(true)}
                onMouseLeave={() => setIsHovering(false)}
                className="w-full h-[500px] flex items-center justify-center overflow-hidden relative"
              >
                {productImages.length > 0 ? (
                  <img
                    src={productImages[selectedImage] || "/placeholder.jpg"}
                    alt={`${productData.name} - Image ${selectedImage + 1}`}
                    className="w-full h-full object-contain p-4 transition-transform duration-300 ease-out"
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

            {/* Thumbnail Images */}
            {productImages.length > 1 && (
              <div className="flex gap-4 justify-center mb-10 flex-wrap">
                {productImages.map((img, index) => (
                  <button
                    key={index}
                    onClick={() => handleThumbnailClick(index)}
                    className={`w-20 h-20 rounded-xl overflow-hidden border-2 transition-all ${
                      selectedImage === index
                        ? "border-[#523A25] scale-105"
                        : "border-gray-200 hover:border-gray-400"
                    }`}
                  >
                    <img
                      src={img}
                      alt={`Thumbnail ${index + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right Side - Details */}
          <div>
            {/* Category & Subcategory Tags */}
            <div className="flex items-center gap-2 mb-3">
              {productData.category?.name && (
                <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded">
                  {productData.category.name}
                </span>
              )}
              {productData.subcategory?.name && (
                <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded">
                  {productData.subcategory.name}
                </span>
              )}
            </div>

            <h1 className="text-2xl font-semibold text-gray-800 mb-2">
              {productData.name || "Product"}
            </h1>

            <div className="flex items-center gap-3 mb-2">
              <span className="text-2xl font-medium text-[#161C2D]">
                ₹{getProductPrice().toLocaleString()}
              </span>
              {productData.basePrice &&
                productData.basePrice !== getProductPrice() && (
                  <span className="text-xl text-gray-400 line-through">
                    ₹{productData.basePrice.toLocaleString()}
                  </span>
                )}
            </div>

            <p className="text-sm text-[#523A25] mb-1">
              *MM Exclusive & Available
            </p>

            <div className="flex items-center gap-6 mb-6">
              <span className="text-sm text-gray-600">
                SKU: {currentVariant?.skuNo || productData?.productNo || "N/A"}
              </span>
              <span className="text-sm text-green-600">
                Availability:{" "}
                {(currentVariant?.stockQty || 0) > 0
                  ? "In Stock"
                  : "Out of Stock"}
              </span>
            </div>

            <div className="border-t border-gray-200 my-6"></div>

            {availableVariants.length > 1 && (
              <div className="mb-6">
                <h3 className="text-sm font-medium text-[#161C2D] mb-3">
                  Variant: {currentVariant?.metalType || "Select Variant"}
                  {currentVariant?.goldKt && ` (${currentVariant.goldKt})`}
                </h3>
                <div className="flex gap-3 flex-wrap">
                  {availableVariants.map((variant) => {
                    const isActive = selectedVariant === variant.index;
                    return (
                      <button
                        key={variant.index}
                        onClick={() => handleVariantSwitch(variant.index)}
                        className={`w-8 h-8 rounded-full bg-white border-2 transition-all hover:scale-110 ${
                          isActive
                            ? "scale-110 ring-2 ring-[#523A25] ring-offset-1"
                            : ""
                        }`}
                        style={{ borderColor: variant.color }}
                        title={`${variant.name} ${variant.goldKt || ""}`}
                      />
                    );
                  })}
                </div>
              </div>
            )}

            {productData.description && (
              <div className="mb-6">
                <h3 className="text-base font-medium text-[#161C2D] mb-2">
                  Description
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {productData.description}
                </p>
              </div>
            )}

            {/* Size Selector */}
            {(currentVariant?.ringSize ||
              currentVariant?.chainLengthInch ||
              currentVariant?.minRingSizeMm) && (
              <div className="mb-6">
                <div className="flex items-center gap-20 mb-3">
                  <h3 className="text-lg font-medium text-[#161C2D]">
                    {currentVariant?.minRingSizeMm ? (
                      <>
                        Size:{" "}
                        <span className="font-normal">
                          {selectedRingUS}{" "}
                          {selectedRingMm ? `(${selectedRingMm}mm)` : ""}
                        </span>
                      </>
                    ) : (
                      <>
                        Size: <span className="font-normal">{pendentSize}</span>
                      </>
                    )}
                  </h3>

                  <a href="/guide">
                    <button className="text-base text-[#523A25] cursor-pointer underline">
                      Size Guide
                    </button>
                  </a>
                </div>

                {/* Ring sizing selector (US sizes) + MM slider */}
                {typeof currentVariant?.minRingSizeMm === "number" &&
                typeof currentVariant?.maxRingSizeMm === "number" ? (
                  <div className="flex flex-col gap-3 w-full">
                    <div className="flex items-center gap-3">
                      <select
                        value={selectedRingUS ?? ""}
                        onChange={(e: ChangeEvent<HTMLSelectElement>) => {
                          const us = e.target.value;
                          setSelectedRingUS(us);

                          const mm = ringSizeChart[us];
                          if (typeof mm !== "number") return;

                          setSelectedRingMm(mm);
                          setComputedVariantPrice(
                            computeVariantPrice(currentVariant, mm)
                          );
                        }}
                        className="px-3 py-2 border rounded-lg"
                      >
                        <option value="">Select Size</option>
                        {getUSSizesInRange(
                          currentVariant.minRingSizeMm,
                          currentVariant.maxRingSizeMm
                        ).map((size) => (
                          <option key={size} value={size}>
                            Size {size} ({ringSizeChart[size]}mm)
                          </option>
                        ))}
                      </select>

                      {/* Price preview */}
                      <div className="ml-4 text-sm text-gray-700">
                        <div>
                          Price:{" "}
                          <span className="font-semibold">
                            ₹{getProductPrice().toLocaleString()}
                          </span>
                        </div>

                        {typeof currentVariant.pricePerMmChange === "number" &&
                          typeof selectedRingMm === "number" &&
                          typeof currentVariant.baseRingSizeMm === "number" && (
                            <div className="text-xs text-gray-500">
                              Adjustment:{" "}
                              {Math.abs(
                                selectedRingMm - currentVariant.baseRingSizeMm
                              )}{" "}
                              mm • ₹{currentVariant.pricePerMmChange}/mm
                            </div>
                          )}
                      </div>
                    </div>

                    {/* MM slider synced with select */}
                    <div className="flex items-center gap-3">
                      <input
                        type="range"
                        min={currentVariant.minRingSizeMm}
                        max={currentVariant.maxRingSizeMm}
                        step={0.1}
                        value={
                          selectedRingMm ??
                          currentVariant.baseRingSizeMm ??
                          currentVariant.minRingSizeMm
                        }
                        onChange={(e: ChangeEvent<HTMLInputElement>) => {
                          const mm = parseFloat(e.target.value);
                          if (Number.isNaN(mm)) return;

                          setSelectedRingMm(mm);
                          setSelectedRingUS(mmToNearestUS(mm));
                          setComputedVariantPrice(
                            computeVariantPrice(currentVariant, mm)
                          );
                        }}
                        className="w-full h-1 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-[#523A25]"
                      />

                      <div className="text-sm text-gray-700 w-44">
                        <div>
                          Selected:{" "}
                          <span className="font-semibold">
                            {selectedRingUS ??
                              mmToNearestUS(
                                currentVariant.baseRingSizeMm ??
                                  currentVariant.minRingSizeMm
                              )}{" "}
                            (
                            {(
                              selectedRingMm ??
                              currentVariant.baseRingSizeMm ??
                              currentVariant.minRingSizeMm
                            ).toFixed(1)}
                            mm)
                          </span>
                        </div>

                        <div className="text-xs text-gray-500">
                          Range: {currentVariant.minRingSizeMm.toFixed(1)}mm –{" "}
                          {currentVariant.maxRingSizeMm.toFixed(1)}mm
                        </div>
                      </div>
                    </div>
                  </div>
                ) : (
                  <input
                    type="range"
                    min={1}
                    max={10}
                    value={pendentSize}
                    onChange={(e: ChangeEvent<HTMLInputElement>) =>
                      setPendentSize(Number(e.target.value))
                    }
                    className="w-40 h-1 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-[#523A25]"
                  />
                )}
              </div>
            )}

            {currentVariant && (
              <div className="mb-6">
                <h3 className="text-base font-medium text-[#161C2D] mb-4">
                  Metal Detail
                </h3>
                <div className="grid grid-cols-2 gap-4">
                  {currentVariant.goldKt && (
                    <div>
                      <p className="text-lg font-medium text-[#161C2D]">
                        {currentVariant.goldKt}
                      </p>
                      <p className="text-xs text-gray-500">Karatage</p>
                    </div>
                  )}
                  {currentVariant.metalType && (
                    <div>
                      <p className="text-lg font-medium text-[#161C2D]">
                        {currentVariant.metalType}
                      </p>
                      <p className="text-xs text-gray-500">Metal Type</p>
                    </div>
                  )}
                  {currentVariant.goldWeight && (
                    <div>
                      <p className="text-lg font-medium text-[#161C2D]">
                        {currentVariant.goldWeight}g
                      </p>
                      <p className="text-xs text-gray-500">Gold Weight</p>
                    </div>
                  )}
                  {currentVariant.diamondCt && (
                    <div>
                      <p className="text-lg font-medium text-[#161C2D]">
                        {currentVariant.diamondCt}ct
                      </p>
                      <p className="text-xs text-gray-500">Diamond Weight</p>
                    </div>
                  )}
                  {currentVariant.diamondCount && (
                    <div>
                      <p className="text-lg font-medium text-[#161C2D]">
                        {currentVariant.diamondCount}
                      </p>
                      <p className="text-xs text-gray-500">Diamond Count</p>
                    </div>
                  )}
                  {currentVariant.ringSize && (
                    <div>
                      <p className="text-lg font-medium text-[#161C2D]">
                        {currentVariant.ringSize}
                      </p>
                      <p className="text-xs text-gray-500">Ring Size</p>
                    </div>
                  )}
                  {currentVariant.chainLengthInch && (
                    <div>
                      <p className="text-lg font-medium text-[#161C2D]">
                        {currentVariant.chainLengthInch}"
                      </p>
                      <p className="text-xs text-gray-500">Chain Length</p>
                    </div>
                  )}
                </div>
              </div>
            )}

            <motion.button
              whileHover={{ scale: 1.02 }}
              onClick={handleAddToCart}
              whileTap={{ scale: 0.98 }}
              className="w-full bg-[#0F3D3E] hover:bg-[#0a2d2e] text-white py-4 rounded-xl font-medium text-lg flex items-center justify-center gap-3 transition-all shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <AiOutlineShoppingCart size={24} />
              {(currentVariant?.stockQty || 0) > 0
                ? "ADD TO CART"
                : "OUT OF STOCK"}
            </motion.button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductsDynamic;
