import { memo } from "react";
import { motion } from "framer-motion";
import {
  AiOutlineHeart,
  AiFillHeart,
  AiOutlineLeft,
  AiOutlineRight,
} from "react-icons/ai";
import type { MouseEvent } from "react";
import type {
  Product,
  ProductVariant,
  ProductImage,
  CurrentImageIndex,
  ActiveVariantIndex,
} from "./ProductsDisplay";

interface ProductCardProps {
  product: Product;
  currentImageIndex: CurrentImageIndex;
  activeVariantIndex: ActiveVariantIndex;
  wishlist: string[];
  wishlistLoading: { [key: string]: boolean };
  toggleFavorite: (id: string) => Promise<void>;
  handlePrevImage: (
    e: MouseEvent<HTMLButtonElement>,
    productId: string
  ) => void;
  handleNextImage: (
    e: MouseEvent<HTMLButtonElement>,
    productId: string
  ) => void;
  handleVariantSwitch: (
    e: MouseEvent<HTMLButtonElement>,
    productId: string,
    variantIndex: number
  ) => void;
  getActiveVariant: (product: Product) => ProductVariant | undefined;
  getActiveVariantImages: (product: Product) => ProductImage[];
  getCurrentDisplayImage: (product: Product) => string;
  getMetalColor: (metalType: string) => string;
  formatMetalType: (metalType: string) => string;
  getProductPrice: (product: Product) => number;
}

const ProductCard = memo(
  ({
    product,
    currentImageIndex,
    activeVariantIndex,
    wishlist,
    wishlistLoading,
    toggleFavorite,
    handlePrevImage,
    handleNextImage,
    handleVariantSwitch,
    getActiveVariant,
    getActiveVariantImages,
    getCurrentDisplayImage,
    getMetalColor,
    formatMetalType,
    getProductPrice,
  }: ProductCardProps) => {
    const activeVariant = getActiveVariant(product);
    const images = getActiveVariantImages(product);
    const imagesCount = images.length;
    const currentIndex = currentImageIndex[product.id] || 0;
    const isInWishlist = wishlist.includes(product.id);
    const isLoading = wishlistLoading[product.id] || false;

    // Get the current active variant index for this specific product
    const currentVariantIndex = activeVariantIndex[product.id] || 0;

    // Get the actual variant ID (not the index)
    const currentVariantId = product.variants?.[currentVariantIndex]?.id;

    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden group"
      >
        {/* Product Image Container */}
        <div className="relative bg-white aspect-square overflow-hidden">
          {imagesCount > 1 && (
            <>
              <button
                onClick={(e) => handlePrevImage(e, product.id)}
                className="absolute left-2 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity z-10 shadow-lg"
              >
                <AiOutlineLeft size={20} className="text-gray-700" />
              </button>
              <button
                onClick={(e) => handleNextImage(e, product.id)}
                className="absolute right-2 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity z-10 shadow-lg"
              >
                <AiOutlineRight size={20} className="text-gray-700" />
              </button>
            </>
          )}

          {imagesCount > 1 && (
            <div className="absolute bottom-2 left-1/2 -translate-x-1/2 z-10 bg-black/50 text-white text-xs px-3 py-1 rounded-full">
              {currentIndex + 1} / {imagesCount}
            </div>
          )}

          {product.variants?.length > 1 && (
            <div className="absolute top-2 left-2 bg-[#d4af37] z-10 text-white text-xs px-2 py-1 rounded-full font-medium">
              {product.variants.length} Variants
            </div>
          )}

          <button
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              toggleFavorite(product.id);
            }}
            className="absolute cursor-pointer top-4 right-4 bg-white/80 hover:bg-white p-2 rounded-full transition-all z-10 shadow-lg"
            disabled={isLoading}
          >
            {isLoading ? (
              <div className="animate-spin rounded-full h-5 w-5 border-2 border-gray-300 border-t-red-500"></div>
            ) : isInWishlist ? (
              <AiFillHeart size={20} className="text-red-500" />
            ) : (
              <AiOutlineHeart size={20} className="text-gray-600" />
            )}
          </button>

          {/* Pass variant ID in URL, not index */}
          <a
            href={`/products/${product.id}${
              currentVariantId ? `?variantId=${currentVariantId}` : ""
            }`}
            onClick={() => {
              sessionStorage.setItem(
                "productsScrollY",
                window.scrollY.toString()
              );
            }}
          >
            <img
              src={getCurrentDisplayImage(product)}
              alt={product.name}
              className="w-full h-full object-contain transition-opacity duration-300"
            />
          </a>
        </div>

        {/* Product Info */}
        <div className="p-4 bg-neutral-50">
          <div className="flex items-center gap-2 mb-2">
            {product.category && (
              <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded">
                {product.category.name}
              </span>
            )}
            {product.subcategory && (
              <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded">
                {product.subcategory.name}
              </span>
            )}
          </div>

          {/* Pass variant ID in URL, not index */}
          <a
            href={`/products/${product.id}${
              currentVariantId ? `?variantId=${currentVariantId}` : ""
            }`}
          >
            <h3 className="text-sm text-gray-700 hover:text-[#523A25] transition-colors cursor-pointer mb-2 line-clamp-2">
              {product.name}
            </h3>
          </a>

          <div className="flex items-center gap-2 mb-3">
            <span className="text-md font-medium text-[#161C2D]">
              ₹{getProductPrice(product).toLocaleString()}
            </span>
          </div>

          {product.variants?.length > 1 && (
            <div className="flex gap-2 items-center mb-2">
              {product.variants.map((variant, idx) => {
                const ringColor = getMetalColor(variant.metalType);

                return (
                  <button
                    key={variant.id}
                    onClick={(e) => handleVariantSwitch(e, product.id, idx)}
                    className={`w-6 h-6 rounded-full border-2 transition-all hover:scale-110 ${
                      currentVariantIndex === idx
                        ? "ring-2 ring-offset-2 ring-[#523A25]"
                        : ""
                    }`}
                    style={{
                      borderColor: ringColor,
                      backgroundColor: ringColor,
                    }}
                    title={`${formatMetalType(variant.metalType)} ${
                      variant.goldKt || ""
                    }`}
                  />
                );
              })}
            </div>
          )}

          {activeVariant && (
            <div className="text-xs text-gray-500">
              {formatMetalType(activeVariant.metalType)}
              {activeVariant.goldKt && ` • ${activeVariant.goldKt}`}
              {activeVariant.goldWeight && ` • ${activeVariant.goldWeight}g`}
            </div>
          )}
        </div>
      </motion.div>
    );
  }
);

ProductCard.displayName = "ProductCard";

export default ProductCard;
