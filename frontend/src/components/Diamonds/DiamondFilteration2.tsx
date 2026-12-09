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
import DiamondList from "./DiamondList";

const DiamondFilteration2 = () => {
  // Filter States
  const [diamondType, setDiamondType] = useState("natural");
  const [selectedShape, setSelectedShape] = useState("round");
  const [priceRange, setPriceRange] = useState({ min: 200, max: 5000000 });
  const [caratRange, setCaratRange] = useState({ min: 0, max: 30.0 });
  const [colorRange, setColorRange] = useState({ start: 0, end: 7 });
  const [clarityRange, setClarityRange] = useState({ start: 2, end: 7 });
  // const [cutRange, setCutRange] = useState({ start: 1, end: 3 });
  const [cutRange, setCutRange] = useState({ start: 0, end: 3 }); // 0 se start karo
  // API States
  const [diamonds, setDiamonds] = useState([]);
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

  const colors = ["K", "J", "I", "H", "G", "F", "E", "D"];
  const clarities = ["SI2", "SI1", "VS2", "VS1", "VVS2", "VVS1", "IF", "FL"];
  const cuts = ["Good", "Very Good", "Excellent", "Ideal"];

  // Fetch filtered diamonds from backend
  const fetchFilteredDiamonds = async () => {
    setLoading(true);
    try {
      const API_URL =
        import.meta.env.VITE_API_URL_API || "http://localhost:5000/api";

      // Build query parameters
      const params = new URLSearchParams({
        shape: selectedShape,
        priceMin: priceRange.min.toString(),
        priceMax: priceRange.max.toString(),
        caratMin: caratRange.min.toString(),
        caratMax: caratRange.max.toString(),
        cutStart: cutRange.start.toString(),
        cutEnd: cutRange.end.toString(),
        colorStart: colorRange.start.toString(),
        colorEnd: colorRange.end.toString(),
        clarityStart: clarityRange.start.toString(),
        clarityEnd: clarityRange.end.toString(),
        page: currentPage.toString(),
        limit: "20",
        sortBy: "basePrice",
        sortOrder: "asc",
      });

      const response = await fetch(`${API_URL}/diamonds/filter?${params}`, {
        method: "GET",
        credentials: "include",
      });

      const data = await response.json();

      if (data.success) {
        setDiamonds(data.data);
        setPagination(data.pagination);
        console.log("Filtered diamonds:", data);
      } else {
        console.error("API Error:", data.message);
      }
    } catch (error) {
      console.error("Error fetching filtered diamonds:", error);
    } finally {
      setLoading(false);
    }
  };

  // Apply filters when any filter changes
  // Apply filters with Debounce (Wait for user to stop changing values)
  useEffect(() => {
    // 1. Set a timer to fetch data after 500ms
    const timer = setTimeout(() => {
      fetchFilteredDiamonds();
    }, 500);

    // 2. If any filter changes before 500ms, this cleanup runs and cancels the previous timer
    return () => clearTimeout(timer);
  }, [
    selectedShape,
    priceRange,
    caratRange,
    colorRange,
    clarityRange,
    cutRange,
    currentPage,
    diamondType, // Added diamondType to dependencies so switching types refetches
  ]);

  const resetFilters = () => {
    setSelectedShape("round");
    setPriceRange({ min: 200, max: 5000000 });
    setCaratRange({ min: 0, max: 30.0 });
    setColorRange({ start: 0, end: 7 });
    setClarityRange({ start: 0, end: 7 });
    setCutRange({ start: 0, end: 3 });
    setCurrentPage(1);
  };

  // const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

  return (
    <div className="min-h-screen bg-white pt-20">
      <div className="bg-white border-b"></div>

      <div className="max-w-[1700px] mx-auto px-6 py-8">
        <p className="text-3xl font-bold text-gray-900 text-center mb-3 px-6 py-8">
          Diamond
        </p>

        <div className="flex justify-center mb-10">
          <div className="inline-flex rounded-lg border border-gray-300 bg-white overflow-hidden">
            <button
              onClick={() => setDiamondType("natural")}
              className={`px-10 py-3 text-sm font-medium transition-all ${
                diamondType === "natural"
                  ? "bg-[#0E333D] text-white"
                  : "text-gray-700 hover:bg-gray-50"
              }`}
            >
              Natural
            </button>
            <button
              onClick={() => setDiamondType("lab-grown")}
              className={`px-10 py-3 text-sm font-medium transition-all ${
                diamondType === "lab-grown"
                  ? "bg-[#0E333D] text-white"
                  : "text-gray-700 hover:bg-gray-50"
              }`}
            >
              Lab-Grown
            </button>
          </div>
        </div>

        <div className="flex gap-20">
          <div className="basis-1/3 mb-12">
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
              {diamondType === "lab-grown" && (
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

          <div className="basis-3/4">
            <div className="grid md:grid-cols-2 gap-8 mb-8">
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
                    <div className="relative h-4 flex items-center cursor-pointer">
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
                        className="absolute w-full bg-transparent appearance-none cursor-pointer pointer-events-none [&::-webkit-slider-thumb]:pointer-events-auto [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:border [&::-webkit-slider-thumb]:border-gray-300 [&::-webkit-slider-thumb]:bg-[#ffffff] [&::-webkit-slider-thumb]:cursor-pointer"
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
                    <div className="relative h-4 flex items-center cursor-pointer">
                      <div className="absolute w-full h-1 bg-gray-200 rounded-lg"></div>
                      <div
                        className="absolute h-px rounded-lg"
                        style={{
                          background: "#0E333D",
                          left: `${((caratRange.min - 0) / 29) * 100}%`,
                          right: `${100 - ((caratRange.max - 1) / 29) * 100}%`,
                        }}
                      ></div>
                      <input
                        type="range"
                        min="0"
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

              {/* Cut */}
              <div>
                <div className="flex items-center gap-2 mb-0">
                  <h3 className="text-base font-semibold text-gray-900">Cut</h3>
                </div>
                <div className="space-y-4">
                  <div className="relative pt-6">
                    <div className="flex justify-between text-xs text-gray-500 mb-2">
                      {cuts.map((cut, idx) => (
                        <span
                          key={idx}
                          className={
                            idx < cutRange.start || idx > cutRange.end
                              ? "opacity-40"
                              : ""
                          }
                        >
                          {cut}
                        </span>
                      ))}
                    </div>
                    <div className="relative cursor-pointer">
                      <div className="absolute w-full h-1 bg-gray-200 rounded-lg top-1/2 -translate-y-1/2"></div>
                      <div
                        className="absolute h-px rounded-lg top-1/2 -translate-y-1/2"
                        style={{
                          background: "#0E333D",
                          left: `${
                            (cutRange.start / (cuts.length - 1)) * 100
                          }%`,
                          right: `${
                            100 - (cutRange.end / (cuts.length - 1)) * 100
                          }%`,
                        }}
                      ></div>
                      <input
                        type="range"
                        min="0"
                        max={cuts.length - 1}
                        step="1"
                        value={cutRange.start}
                        onChange={(e) => {
                          const value = Number(e.target.value);
                          if (value < cutRange.end) {
                            setCutRange({ ...cutRange, start: value });
                          }
                        }}
                        className="absolute w-full h-1 bg-transparent appearance-none cursor-pointer pointer-events-none [&::-webkit-slider-thumb]:pointer-events-auto [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:border [&::-webkit-slider-thumb]:border-gray-300 [&::-webkit-slider-thumb]:bg-[#ffffff] [&::-webkit-slider-thumb]:cursor-pointer"
                      />
                      <input
                        type="range"
                        min="0"
                        max={cuts.length - 1}
                        step="1"
                        value={cutRange.end}
                        onChange={(e) => {
                          const value = Number(e.target.value);
                          if (value > cutRange.start) {
                            setCutRange({ ...cutRange, end: value });
                          }
                        }}
                        className="absolute w-full h-1 bg-transparent appearance-none cursor-pointer pointer-events-none [&::-webkit-slider-thumb]:pointer-events-auto [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:border [&::-webkit-slider-thumb]:border-gray-300 [&::-webkit-slider-thumb]:bg-[#ffffff] [&::-webkit-slider-thumb]:cursor-pointer"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Color */}
              <div>
                <div className="flex items-center gap-2 mb-4 mt-0">
                  <h3 className="text-base font-semibold text-gray-900">
                    Color
                  </h3>
                </div>
                <div className="space-y-4">
                  <div className="flex justify-between text-sm text-gray-700 mb-2">
                    {colors.map((color, idx) => (
                      <span
                        key={idx}
                        className={
                          idx < colorRange.start || idx > colorRange.end
                            ? "opacity-40"
                            : "font-medium"
                        }
                      >
                        {color}
                      </span>
                    ))}
                  </div>
                  <div className="relative cursor-pointer">
                    <div className="absolute w-full h-px bg-gray-200 rounded-lg top-1/2 -translate-y-1/2"></div>
                    <div
                      className="absolute h-px rounded-lg top-1/2 -translate-y-1/2"
                      style={{
                        background: "#0E333D",
                        left: `${
                          (colorRange.start / (colors.length - 1)) * 100
                        }%`,
                        right: `${
                          100 - (colorRange.end / (colors.length - 1)) * 100
                        }%`,
                      }}
                    ></div>
                    <input
                      type="range"
                      min="0"
                      max={colors.length - 1}
                      step="1"
                      value={colorRange.start}
                      onChange={(e) => {
                        const value = Number(e.target.value);
                        if (value < colorRange.end) {
                          setColorRange({ ...colorRange, start: value });
                        }
                      }}
                      className="absolute w-full h-1 bg-transparent appearance-none cursor-pointer pointer-events-none [&::-webkit-slider-thumb]:pointer-events-auto [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:border [&::-webkit-slider-thumb]:border-gray-300 [&::-webkit-slider-thumb]:bg-[#ffffff] [&::-webkit-slider-thumb]:cursor-pointer"
                    />
                    <input
                      type="range"
                      min="0"
                      max={colors.length - 1}
                      step="1"
                      value={colorRange.end}
                      onChange={(e) => {
                        const value = Number(e.target.value);
                        if (value > colorRange.start) {
                          setColorRange({ ...colorRange, end: value });
                        }
                      }}
                      className="absolute w-full h-1 bg-transparent appearance-none cursor-pointer pointer-events-none [&::-webkit-slider-thumb]:pointer-events-auto [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:border [&::-webkit-slider-thumb]:border-gray-300 [&::-webkit-slider-thumb]:bg-[#ffffff] [&::-webkit-slider-thumb]:cursor-pointer"
                    />
                  </div>
                </div>
              </div>

              {/* Clarity */}
              <div>
                <div className="flex items-center gap-2 mb-4 mt-4">
                  <h3 className="text-base font-semibold text-gray-900">
                    Clarity
                  </h3>
                </div>
                <div className="space-y-4">
                  <div className="flex justify-between text-sm text-gray-700 mb-2">
                    {clarities.map((clarity, idx) => (
                      <span
                        key={idx}
                        className={
                          idx < clarityRange.start || idx > clarityRange.end
                            ? "opacity-40"
                            : "font-medium"
                        }
                      >
                        {clarity}
                      </span>
                    ))}
                  </div>
                  <div className="relative cursor-pointer">
                    <div className="absolute w-full h-1 bg-gray-200 rounded-lg top-1/2 -translate-y-1/2"></div>
                    <div
                      className="absolute h-px rounded-lg top-1/2 -translate-y-1/2"
                      style={{
                        background: "#0E333D",
                        left: `${
                          (clarityRange.start / (clarities.length - 1)) * 100
                        }%`,
                        right: `${
                          100 -
                          (clarityRange.end / (clarities.length - 1)) * 100
                        }%`,
                      }}
                    ></div>
                    <input
                      type="range"
                      min="0"
                      max={clarities.length - 1}
                      step="1"
                      value={clarityRange.start}
                      onChange={(e) => {
                        const value = Number(e.target.value);
                        if (value < clarityRange.end) {
                          setClarityRange({ ...clarityRange, start: value });
                        }
                      }}
                      className="absolute w-full h-1 bg-transparent appearance-none cursor-pointer pointer-events-none [&::-webkit-slider-thumb]:pointer-events-auto [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:border [&::-webkit-slider-thumb]:border-gray-300 [&::-webkit-slider-thumb]:bg-[#ffffff] [&::-webkit-slider-thumb]:cursor-pointer"
                    />
                    <input
                      type="range"
                      min="0"
                      max={clarities.length - 1}
                      step="1"
                      value={clarityRange.end}
                      onChange={(e) => {
                        const value = Number(e.target.value);
                        if (value > clarityRange.start) {
                          setClarityRange({ ...clarityRange, end: value });
                        }
                      }}
                      className="absolute w-full h-1 bg-transparent appearance-none cursor-pointer pointer-events-none [&::-webkit-slider-thumb]:pointer-events-auto [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:border [&::-webkit-slider-thumb]:border-gray-300 [&::-webkit-slider-thumb]:bg-[#ffffff] [&::-webkit-slider-thumb]:cursor-pointer"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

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
          </div>
        </div>
      </div>

      {/* Pass props to DiamondList */}
      <DiamondList
        diamonds={diamonds}
        loading={loading}
        pagination={pagination}
        currentPage={currentPage}
        onPageChange={setCurrentPage}
        diamondType={diamondType}
      />
    </div>
  );
};

export default DiamondFilteration2;
