import { useState, useEffect } from "react";
import {
  AsscherDiamond,
  CushionDiamond,
  Custom,
  EmeraldDiamond,
  HeartDiamond,
  MarquiseDiamond,
  OvalDiamond,
  PearDiamond,
  PrincessDiamond,
  RadiantDiamond,
  RoundDiamond,
} from "./utils/diamondsSvg";
import GemstoneList from "./GemstoneList";

const GemstoneFilter2 = () => {
  // Filter States
  const [gemstoneType, setGemstoneType] = useState("all");
  const [making, setMaking] = useState("natural");
  const [selectedShape, setSelectedShape] = useState("all");
  const [priceRange, setPriceRange] = useState({ min: 200, max: 5000000 });
  const [caratRange, setCaratRange] = useState({ min: 1.0, max: 30.0 });
  const [sortBy, setSortBy] = useState("basePrice");
  const [sortOrder, setSortOrder] = useState("asc");

  // API States
  const [gemstones, setGemstones] = useState([]);
  const [loading, setLoading] = useState(false);
  const [pagination, setPagination] = useState({
    currentPage: 1,
    totalPages: 0,
    totalCount: 0,
    limit: 20,
    hasNextPage: false,
    hasPrevPage: false,
  });
  const [currentPage, setCurrentPage] = useState(1);

  const shapes = [
    { name: "All Shapes", component: RoundDiamond, value: "all" },
    { name: "Round", component: RoundDiamond, value: "round" },
    { name: "Princess", component: PrincessDiamond, value: "princess" },
    { name: "Cushion", component: CushionDiamond, value: "cushion" },
    { name: "Emerald", component: EmeraldDiamond, value: "emerald" },
    { name: "Oval", component: OvalDiamond, value: "oval" },
    { name: "Radiant", component: RadiantDiamond, value: "radiant" },
    { name: "Asscher", component: AsscherDiamond, value: "asscher" },
    { name: "Marquise", component: MarquiseDiamond, value: "marquise" },
    { name: "Heart", component: HeartDiamond, value: "heart" },
    { name: "Pear", component: PearDiamond, value: "pear" },
  ];

  const gems = [
    {
      name: "Blue Sapphire",
      img: "/images/Gemstone_Icon/blue_Sapphire.png",
      value: "Blue Sapphire",
    },
    {
      name: "Pink Sapphire",
      img: "/images/Gemstone_Icon/pink_Sapphire.png",
      value: "Pink Sapphire",
    },
    {
      name: "Yellow Sapphire",
      img: "/images/Gemstone_Icon/yellow_Sapphire.png",
      value: "Yellow Sapphire",
    },
    {
      name: "Green Sapphire",
      img: "/images/Gemstone_Icon/green_Sapphire.png",
      value: "Green Sapphire",
    },
    {
      name: "Red Ruby",
      img: "/images/Gemstone_Icon/red_Ruby.png",
      value: "Red Ruby",
    },
    {
      name: "Green Emerald",
      img: "/images/Gemstone_Icon/green_Emerald.png",
      value: "Green Emerald",
    },
  ];

  // Fetch filtered gemstones from backend
  const fetchFilteredGemstones = async () => {
    setLoading(true);
    try {
      const API_URL =
        import.meta.env.VITE_API_URL_API || "http://localhost:5000/api";

      // Build query parameters - don't send shape if it's "all"
      const params = new URLSearchParams({
        priceMin: priceRange.min.toString(),
        priceMax: priceRange.max.toString(),
        caratMin: caratRange.min.toString(),
        caratMax: caratRange.max.toString(),
        page: currentPage.toString(),
        limit: "20",
        sortBy: sortBy,
        sortOrder: sortOrder,
      });

      // Only add gemstoneType if it's not "all"
      if (gemstoneType && gemstoneType !== "all") {
        params.append("gemstoneType", gemstoneType);
      }

      // Only add shape if it's not "all"
      if (selectedShape && selectedShape !== "all") {
        params.append("shape", selectedShape);
      }

      console.log("Fetching with params:", params.toString());
      console.log("Selected shape:", selectedShape);

      const response = await fetch(`${API_URL}/gemstones/filter?${params}`, {
        method: "GET",
        credentials: "include",
      });

      const data = await response.json();

      if (data.success) {
        setGemstones(data.data);
        setPagination(data.pagination);
        console.log("Filtered gemstones:", data);
        console.log("Found gemstones count:", data.data.length);
      } else {
        console.error("API Error:", data.message);
        setGemstones([]);
      }
    } catch (error) {
      console.error("Error fetching filtered gemstones:", error);
      setGemstones([]);
    } finally {
      setLoading(false);
    }
  };

  // Apply filters with Debounce
  useEffect(() => {
    const timer = setTimeout(() => {
      fetchFilteredGemstones();
    }, 500);

    return () => clearTimeout(timer);
  }, [
    gemstoneType,
    selectedShape,
    priceRange,
    caratRange,
    currentPage,
    sortBy,
    sortOrder,
  ]);

  // Reset to page 1 when filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [gemstoneType, selectedShape, priceRange, caratRange]);

  const resetFilters = () => {
    setGemstoneType("all");
    setSelectedShape("all");
    setPriceRange({ min: 200, max: 5000000 });
    setCaratRange({ min: 1.0, max: 30.0 });
    setSortBy("basePrice");
    setSortOrder("asc");
    setCurrentPage(1);
  };

  const handleSortChange = (field: any, order: any) => {
    setSortBy(field);
    setSortOrder(order);
    setCurrentPage(1); // Reset to page 1 when sorting changes
  };

  const clamp = (v: any, a: any, b: any) => Math.max(a, Math.min(b, v));

  return (
    <div className="min-h-screen bg-white pt-20">
      <div className="bg-white border-b"></div>

      <div className="max-w-[1700px] mx-auto px-6 py-8">
        <p className="text-3xl font-bold text-gray-900 text-center mb-3 px-6 py-8">
          Gemstone
        </p>

        {/* Gemstone Type Selection */}
        <div className="flex justify-center mb-10">
          <div className="inline-flex rounded-lg border border-gray-300 bg-white overflow-hidden">
            <button
              onClick={() => setMaking("natural")}
              className={`px-10 py-3 text-sm font-medium transition-all ${
                making === "natural"
                  ? "bg-[#0E333D] text-white"
                  : "text-gray-700 hover:bg-gray-50"
              }`}
            >
              Natural
            </button>
            <button
              onClick={() => setMaking("lab-grown")}
              className={`px-10 py-3 text-sm font-medium transition-all ${
                making === "lab-grown"
                  ? "bg-[#0E333D] text-white"
                  : "text-gray-700 hover:bg-gray-50"
              }`}
            >
              Lab-Grown
            </button>
          </div>
        </div>
        <div className="mb-12 flex items-center flex-col">
          <h3 className="text-base font-semibold text-gray-900 mb-4">
            Select Gemstone Type
          </h3>
          <div className="flex items-center justify-center gap-10 flex-wrap">
            {/* All Gemstones Option */}
            <button
              onClick={() => setGemstoneType("all")}
              className={`flex flex-col items-center gap-2 p-3 rounded-lg border transition-all ${
                gemstoneType === "all"
                  ? "border-gray-900 bg-gray-50 ring-2 ring-gray-900"
                  : "border-gray-200 hover:border-gray-400"
              }`}
            >
              <div className="h-10 w-10 flex items-center justify-center">
                <svg
                  className="w-8 h-8 text-gray-700"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z"
                  />
                </svg>
              </div>
              <span className="text-xs font-medium text-gray-700">
                All Gemstones
              </span>
            </button>

            {/* Individual Gemstone Types */}
            {gems.map((gem) => (
              <button
                key={gem.value}
                onClick={() => setGemstoneType(gem.value)}
                className={`flex flex-col items-center gap-2 p-3 rounded-lg border transition-all ${
                  gemstoneType === gem.value
                    ? "border-gray-900 bg-gray-50 ring-2 ring-gray-900"
                    : "border-gray-200 hover:border-gray-400"
                }`}
              >
                <img src={gem.img} alt={gem.name} className="h-10 w-10" />
                <span className="text-xs text-gray-700">{gem.name}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="flex gap-20">
          {/* Left Column - Shape Filter */}
          <div className="basis-2/3 mb-12">
            <div className="gap-2 mb-6">
              <h3 className="text-base font-semibold text-gray-900">Shape</h3>
            </div>
            <div className="grid grid-cols-5 md:grid-cols-4 gap-3">
              {shapes.map((shape) => (
                <button
                  key={shape.value}
                  onClick={() => setSelectedShape(shape.value)}
                  className={`flex flex-col items-center gap-2 p-3 rounded-lg border transition-all ${
                    selectedShape === shape.value
                      ? "border-gray-900 bg-gray-50"
                      : "border-gray-200 hover:border-gray-400"
                  }`}
                >
                  <shape.component size={36} />
                  <span className="text-xs text-gray-700">{shape.name}</span>
                </button>
              ))}
              {making === "lab-grown" && (
                <button
                  onClick={() => setSelectedShape("custom")}
                  className={`flex flex-col items-center gap-2 p-3 rounded-lg border transition-all ${
                    selectedShape === "custom"
                      ? "border-gray-900 bg-gray-50"
                      : "border-gray-200 hover:border-gray-400"
                  }`}
                >
                  <Custom size={36} />
                  <span className="text-xs text-gray-700">custom shape</span>
                </button>
              )}
            </div>
          </div>

          {/* Right Column - Carat and Price Filters */}
          <div className="basis-3/4">
            <div className="grid md:grid-cols-1 gap-8 mb-8">
              {/* Carat */}
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <h3 className="text-base font-semibold text-gray-900">
                    Carat
                  </h3>
                </div>
                <div className="space-y-4">
                  <div className="relative pt-6 pb-2">
                    <div className="absolute top-0 left-0 right-0 flex justify-between text-xs text-gray-500">
                      <span>Min Carat</span>
                      <span>Max Carat</span>
                    </div>
                    <div
                      className="relative h-4 flex items-center cursor-pointer"
                      onClick={(e) => {
                        const rect = e.currentTarget.getBoundingClientRect();
                        const percent = (e.clientX - rect.left) / rect.width;
                        const value = 1 + percent * 29;
                        const distToMin = Math.abs(value - caratRange.min);
                        const distToMax = Math.abs(value - caratRange.max);
                        if (distToMin < distToMax) {
                          const newMin = clamp(
                            Number(value.toFixed(1)),
                            1,
                            Number((caratRange.max - 0.1).toFixed(1))
                          );
                          setCaratRange({ ...caratRange, min: newMin });
                        } else {
                          const newMax = clamp(
                            Number(value.toFixed(1)),
                            Number((caratRange.min + 0.1).toFixed(1)),
                            30
                          );
                          setCaratRange({ ...caratRange, max: newMax });
                        }
                      }}
                    >
                      <div className="absolute w-full h-1 bg-gray-200 rounded-lg"></div>
                      <div
                        className="absolute h-px rounded-lg"
                        style={{
                          background: "#0E333D",
                          left: `${((caratRange.min - 1) / 29) * 100}%`,
                          right: `${100 - ((caratRange.max - 1) / 29) * 100}%`,
                        }}
                      ></div>
                      <input
                        type="range"
                        min="1"
                        max="30"
                        step="0.1"
                        value={caratRange.min}
                        onChange={(e) => {
                          const value = Number(e.target.value);
                          if (value < caratRange.max) {
                            setCaratRange({ ...caratRange, min: value });
                          }
                        }}
                        className="absolute w-full bg-transparent appearance-none cursor-pointer pointer-events-none [&::-webkit-slider-thumb]:pointer-events-auto [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:border [&::-webkit-slider-thumb]:border-gray-300 [&::-webkit-slider-thumb]:bg-[#ffffff] [&::-webkit-slider-thumb]:cursor-pointer"
                      />
                      <input
                        type="range"
                        min="1"
                        max="30"
                        step="0.1"
                        value={caratRange.max}
                        onChange={(e) => {
                          const value = Number(e.target.value);
                          if (value > caratRange.min) {
                            setCaratRange({ ...caratRange, max: value });
                          }
                        }}
                        className="absolute w-full bg-transparent appearance-none cursor-pointer pointer-events-none [&::-webkit-slider-thumb]:pointer-events-auto [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:border [&::-webkit-slider-thumb]:border-gray-300 [&::-webkit-slider-thumb]:bg-[#ffffff] [&::-webkit-slider-thumb]:cursor-pointer"
                      />
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <input
                      type="text"
                      value={caratRange.min.toFixed(2)}
                      readOnly
                      className="flex-1 px-3 py-2 text-sm border border-gray-300 rounded-md bg-gray-50"
                    />
                    <input
                      type="text"
                      value={caratRange.max.toFixed(2)}
                      readOnly
                      className="flex-1 px-3 py-2 text-sm border border-gray-300 rounded-md bg-gray-50"
                    />
                  </div>
                </div>
              </div>

              {/* Price */}
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <h3 className="text-base font-semibold text-gray-900">
                    Price
                  </h3>
                </div>
                <div className="space-y-4">
                  <div className="relative pt-6 pb-2">
                    <div className="absolute top-0 left-0 right-0 flex justify-between text-xs text-gray-500">
                      <span>Min Price</span>
                      <span>Max Price</span>
                    </div>
                    <div
                      className="relative h-4 flex items-center cursor-pointer"
                      onClick={(e) => {
                        const rect = e.currentTarget.getBoundingClientRect();
                        const percent = (e.clientX - rect.left) / rect.width;
                        const value = Math.round(percent * 5000000);
                        const distToMin = Math.abs(value - priceRange.min);
                        const distToMax = Math.abs(value - priceRange.max);
                        if (distToMin < distToMax) {
                          const newMin = clamp(
                            value,
                            200,
                            priceRange.max - 1000
                          );
                          setPriceRange({ ...priceRange, min: newMin });
                        } else {
                          const newMax = clamp(
                            value,
                            priceRange.min + 1000,
                            5000000
                          );
                          setPriceRange({ ...priceRange, max: newMax });
                        }
                      }}
                    >
                      <div className="absolute w-full h-1 bg-gray-200 rounded-lg"></div>
                      <div
                        className="absolute h-px rounded-lg"
                        style={{
                          background: "#0E333D",
                          left: `${(priceRange.min / 5000000) * 100}%`,
                          right: `${100 - (priceRange.max / 5000000) * 100}%`,
                        }}
                      ></div>
                      <input
                        type="range"
                        min="200"
                        max="5000000"
                        step="1000"
                        value={priceRange.min}
                        onChange={(e) => {
                          const value = Number(e.target.value);
                          if (value < priceRange.max) {
                            setPriceRange({ ...priceRange, min: value });
                          }
                        }}
                        className="absolute w-full bg-transparent appearance-none cursor-pointer pointer-events-none [&::-webkit-slider-thumb]:pointer-events-auto [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:border [&::-webkit-slider-thumb]:border-gray-300 [&::-webkit-slider-thumb]:bg-[#ffffff] [&::-webkit-slider-thumb]:cursor-pointer"
                      />
                      <input
                        type="range"
                        min="200"
                        max="5000000"
                        step="1000"
                        value={priceRange.max}
                        onChange={(e) => {
                          const value = Number(e.target.value);
                          if (value > priceRange.min) {
                            setPriceRange({ ...priceRange, max: value });
                          }
                        }}
                        className="absolute w-full bg-transparent appearance-none cursor-pointer pointer-events-none [&::-webkit-slider-thumb]:border [&::-webkit-slider-thumb]:border-gray-300 [&::-webkit-slider-thumb]:pointer-events-auto [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-[#ffffff] [&::-webkit-slider-thumb]:cursor-pointer"
                      />
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <input
                      type="text"
                      value={`₹${priceRange.min.toLocaleString()}`}
                      readOnly
                      className="flex-1 px-3 py-2 text-sm border border-gray-300 rounded-md bg-gray-50"
                    />
                    <input
                      type="text"
                      value={`₹${priceRange.max.toLocaleString()}`}
                      readOnly
                      className="flex-1 px-3 py-2 text-sm border border-gray-300 rounded-md bg-gray-50"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Actions */}
        <div className="flex items-center justify-between py-6 border-t">
          <div className="flex items-center gap-6">
            <button
              onClick={resetFilters}
              className="flex items-center gap-1 text-sm text-gray-600 hover:text-gray-900"
            >
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
                />
              </svg>
              Reset Filters
            </button>
            <div className="text-sm text-gray-600">
              {loading ? (
                "Loading..."
              ) : (
                <span>
                  Showing {gemstones.length} of {pagination.totalCount}{" "}
                  gemstones
                </span>
              )}
            </div>
          </div>
        </div>
      </div>

      <GemstoneList
        gemstones={gemstones}
        loading={loading}
        pagination={pagination}
        currentPage={currentPage}
        onPageChange={setCurrentPage}
        gemstoneType={gemstoneType}
        onSortChange={handleSortChange}
      />
    </div>
  );
};

export default GemstoneFilter2;
