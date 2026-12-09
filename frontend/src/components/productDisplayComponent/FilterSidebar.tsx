import { motion, AnimatePresence } from "framer-motion";
import { AiOutlineClose } from "react-icons/ai";
import type { ChangeEvent } from "react";
import type { FilterOptions, Filters } from "./ProductsDisplay";

interface FilterSidebarProps {
  filterOpen: boolean;
  setFilterOpen: (open: boolean) => void;
  filterOptions: any;
  filters: any;
  handleFilterChange: any;
  clearFilters: () => void;
  categoryType: "rings" | "necklaces" | "bracelets" | "products"; // Add category type prop
}

const FilterSidebar = ({
  filterOpen,
  setFilterOpen,
  filterOptions,
  filters,
  handleFilterChange,
  clearFilters,
  categoryType,
}: FilterSidebarProps) => {
  console.log("filter options are", filterOptions);

  // Determine if we have ring or necklace types
  const hasRingTypes =
    filterOptions.ringTypes && filterOptions.ringTypes.length > 0;
  const hasNecklaceTypes =
    filterOptions.necklaceTypes && filterOptions.necklaceTypes.length > 0;
  const hasCategories =
    filterOptions.categories && filterOptions.categories.length > 0;

  // Get the appropriate types array
  const typesArray = hasRingTypes
    ? filterOptions.ringTypes
    : hasNecklaceTypes
    ? filterOptions.necklaceTypes
    : hasCategories
    ? filterOptions.categories
    : [];

  // Get the appropriate label
  const typeLabel =
    categoryType === "rings"
      ? "Ring Type"
      : categoryType === "necklaces"
      ? "Necklace Type"
      : categoryType === "bracelets"
      ? "Bracelet Type"
      : "Category";

  // Get the appropriate "all" label
  const allTypesLabel =
    categoryType === "rings"
      ? "All Ring Types"
      : categoryType === "necklaces"
      ? "All Necklace Types"
      : categoryType === "bracelets"
      ? "All Bracelet Types"
      : "All Categories";

  return (
    <AnimatePresence>
      {filterOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 bg-black/50 z-[9998]"
            onClick={() => setFilterOpen(false)}
          />

          <motion.div
            initial={{ x: "-100%" }}
            animate={{ x: 0 }}
            exit={{ x: "-100%" }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="fixed top-0 left-0 h-screen w-[320px] bg-white z-[9999] shadow-2xl overflow-y-auto"
          >
            <div className="flex items-center justify-between p-6 border-b border-gray-200 sticky top-0 bg-white z-10">
              <h2 className="text-xl font-bold text-[#161C2D]">Filters</h2>
              <button
                onClick={() => setFilterOpen(false)}
                className="p-2 hover:bg-gray-100 rounded-full transition-colors"
              >
                <AiOutlineClose size={20} />
              </button>
            </div>

            <div className="p-6">
              {/* Price Range */}
              <div className="mb-8">
                <h3 className="font-bold text-[#161C2D] mb-4">Price Range</h3>
                <div className="flex gap-2 mb-2">
                  <input
                    type="number"
                    placeholder="Min"
                    value={filters.minPrice}
                    onChange={(e: ChangeEvent<HTMLInputElement>) =>
                      handleFilterChange("minPrice", e.target.value)
                    }
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                  />
                  <input
                    type="number"
                    placeholder="Max"
                    value={filters.maxPrice}
                    onChange={(e: ChangeEvent<HTMLInputElement>) =>
                      handleFilterChange("maxPrice", e.target.value)
                    }
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                  />
                </div>
                <p className="text-xs text-gray-500">
                  Range: ₹{filterOptions.priceRange?.min?.toLocaleString() || 0}{" "}
                  - ₹{filterOptions.priceRange?.max?.toLocaleString() || 0}
                </p>
              </div>

              {/* Category/Type */}
              {typesArray.length > 0 && (
                <div className="mb-8">
                  <h3 className="font-bold text-[#161C2D] mb-4">{typeLabel}</h3>
                  <select
                    value={filters.category}
                    onChange={(e: ChangeEvent<HTMLSelectElement>) =>
                      handleFilterChange("type", e.target.value)
                    }
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                  >
                    <option value="">{allTypesLabel}</option>
                    {typesArray.map((type: any) => (
                      <option key={type.id} value={type.name}>
                        {type.name} (
                        {type.productCount || type._count?.products || 0})
                      </option>
                    ))}
                  </select>
                </div>
              )}

              {/* Subcategories (if available) */}
              {filterOptions.subcategories &&
                filterOptions.subcategories.length > 0 && (
                  <div className="mb-8">
                    <h3 className="font-bold text-[#161C2D] mb-4">
                      Subcategory
                    </h3>
                    <select
                      value={filters.subcategory}
                      onChange={(e: ChangeEvent<HTMLSelectElement>) =>
                        handleFilterChange("subcategory", e.target.value)
                      }
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                    >
                      <option value="">All Subcategories</option>
                      {filterOptions.subcategories.map((sub: any) => (
                        <option key={sub.id} value={sub.name}>
                          {sub.name} ({sub._count?.products || 0})
                        </option>
                      ))}
                    </select>
                  </div>
                )}

              {/* Metal Type */}
              {filterOptions.metalTypes &&
                filterOptions.metalTypes.length > 0 && (
                  <div className="mb-8">
                    <h3 className="font-bold text-[#161C2D] mb-4">
                      Metal Type
                    </h3>
                    <select
                      value={filters.metalType}
                      onChange={(e: ChangeEvent<HTMLSelectElement>) =>
                        handleFilterChange("metalType", e.target.value)
                      }
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                    >
                      <option value="">All Metals</option>
                      {filterOptions.metalTypes.map((metal: string) => (
                        <option key={metal} value={metal}>
                          {metal}
                        </option>
                      ))}
                    </select>
                  </div>
                )}

              {/* Gold Karat */}
              {filterOptions.goldKarats &&
                filterOptions.goldKarats.length > 0 && (
                  <div className="mb-8">
                    <h3 className="font-bold text-[#161C2D] mb-4">
                      Gold Karat
                    </h3>
                    <select
                      value={filters.goldKt}
                      onChange={(e: ChangeEvent<HTMLSelectElement>) =>
                        handleFilterChange("goldKt", e.target.value)
                      }
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                    >
                      <option value="">All Karats</option>
                      {filterOptions.goldKarats.map((kt: string) => (
                        <option key={kt} value={kt}>
                          {kt}
                        </option>
                      ))}
                    </select>
                  </div>
                )}

              {/* Weight Range */}
              {filterOptions.weightRange && (
                <div className="mb-8">
                  <h3 className="font-bold text-[#161C2D] mb-4">
                    Weight Range (g)
                  </h3>
                  <div className="flex gap-2 mb-2">
                    <input
                      type="number"
                      placeholder="Min"
                      value={filters.minWeight}
                      onChange={(e: ChangeEvent<HTMLInputElement>) =>
                        handleFilterChange("minWeight", e.target.value)
                      }
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                    />
                    <input
                      type="number"
                      placeholder="Max"
                      value={filters.maxWeight}
                      onChange={(e: ChangeEvent<HTMLInputElement>) =>
                        handleFilterChange("maxWeight", e.target.value)
                      }
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                    />
                  </div>
                  <p className="text-xs text-gray-500">
                    Range: {filterOptions.weightRange?.min || 0}g -{" "}
                    {filterOptions.weightRange?.max || 0}g
                  </p>
                </div>
              )}

              {/* Diamond Carat Range */}
              {filterOptions.diamondCtRange && (
                <div className="mb-8">
                  <h3 className="font-bold text-[#161C2D] mb-4">
                    Diamond Carat
                  </h3>
                  <div className="flex gap-2 mb-2">
                    <input
                      type="number"
                      placeholder="Min"
                      value={filters.minDiamondCt}
                      onChange={(e: ChangeEvent<HTMLInputElement>) =>
                        handleFilterChange("minDiamondCt", e.target.value)
                      }
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                    />
                    <input
                      type="number"
                      placeholder="Max"
                      value={filters.maxDiamondCt}
                      onChange={(e: ChangeEvent<HTMLInputElement>) =>
                        handleFilterChange("maxDiamondCt", e.target.value)
                      }
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                    />
                  </div>
                  <p className="text-xs text-gray-500">
                    Range: {filterOptions.diamondCtRange?.min || 0}ct -{" "}
                    {filterOptions.diamondCtRange?.max || 0}ct
                  </p>
                </div>
              )}

              {/* Additional Filters */}
              <div className="mb-8">
                <h3 className="font-bold text-[#161C2D] mb-4">Additional</h3>
                <label className="flex items-center gap-3 cursor-pointer mb-3">
                  <input
                    type="checkbox"
                    checked={filters.inStock}
                    onChange={(e: ChangeEvent<HTMLInputElement>) =>
                      handleFilterChange("inStock", e.target.checked)
                    }
                    className="w-4 h-4 accent-[#523A25]"
                  />
                  <span className="text-gray-700">In Stock Only</span>
                </label>
                <label className="flex items-center gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={filters.hasDiamond}
                    onChange={(e: ChangeEvent<HTMLInputElement>) =>
                      handleFilterChange("hasDiamond", e.target.checked)
                    }
                    className="w-4 h-4 accent-[#523A25]"
                  />
                  <span className="text-gray-700">Has Diamonds</span>
                </label>
              </div>
            </div>

            <div className="sticky bottom-0 bg-white border-t border-gray-200 p-6 flex gap-3">
              <button
                onClick={() => {
                  clearFilters();
                  setFilterOpen(false);
                }}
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
  );
};

export default FilterSidebar;
