import { useState } from "react";
import {
  AsscherDiamond,
  CushionDiamond,
  EmeraldDiamond,
  HeartDiamond,
  MarquiseDiamond,
  OvalDiamond,
  PearDiamond,
  PrincessDiamond,
  RadiantDiamond,
  RoundDiamond,
} from "./utils/diamondsSvg";

const DiamondFilteration = () => {
  const [diamondType, setDiamondType] = useState<"natural" | "lab-grown">(
    "natural"
  );
  const [selectedShape, setSelectedShape] = useState<string>("round");
  const [priceRange, setPriceRange] = useState({ min: 200, max: 5000000 });
  const [caratRange, setCaratRange] = useState({ min: 1.0, max: 30.0 });
  const [colorRange, setColorRange] = useState({ start: 0, end: 7 });
  const [clarityRange, setClarityRange] = useState({ start: 2, end: 7 });
  const [cutRange, setCutRange] = useState({ start: 1, end: 3 });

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

  const resetFilters = () => {
    setSelectedShape("round");
    setPriceRange({ min: 200, max: 5000000 });
    setCaratRange({ min: 1.0, max: 30.0 });
    setColorRange({ start: 0, end: 7 });
    setClarityRange({ start: 2, end: 7 });
    setCutRange({ start: 1, end: 3 });
  };

  return (
    <div className="min-h-screen bg-white pt-20">
      {/* Header Section */}
      <div className="bg-white border-b">
        {/* <div className="max-w-7xl mx-auto px-6 py-8">
          <h1 className="text-3xl font-bold text-gray-900 text-center mb-3">
            {diamondType === "natural"
              ? "Natural Diamonds"
              : "Lab-Grown Diamonds"}
          </h1>
          <p className="text-center text-gray-600 max-w-3xl mx-auto">
            {diamondType === "natural"
              ? "Discover a more intelligent diamond experience with gemologist-level tools, advanced filtering, and 100x magnification of our premium natural diamond assortment."
              : "Intelligent value with undeniable shine. Discover your perfect lab-grown diamond with gemologist-level tools, advanced filtering, and 100x magnification."}
          </p>
        </div> */}
      </div>

      <div className="max-w-7xl mx-auto px-6 py-8">
        <p className=" text-3xl font-bold text-gray-900 text-center mb-3 px-6 py-8">
          Diamond
        </p>
        {/* Natural/Lab-Grown Toggle */}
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

        {/* Shape Filter */}
        <div className="mb-12">
          <div className="flex items-center gap-2 mb-6">
            <h3 className="text-base font-semibold text-gray-900">Shape</h3>
            <svg
              className="w-4 h-4 text-gray-400"
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path
                fillRule="evenodd"
                d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z"
                clipRule="evenodd"
              />
            </svg>
          </div>
          <div className="grid grid-cols-5 md:grid-cols-10 gap-3">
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
          </div>
        </div>

        {/* Three Column Filters */}
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {/* Price */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <h3 className="text-base font-semibold text-gray-900">Price</h3>
            </div>
            <div className="space-y-4">
              <div className="relative pt-6 pb-2">
                <div className="absolute top-0 left-0 right-0 flex justify-between text-xs text-gray-500">
                  <span>Min Price</span>
                  <span>Max Price</span>
                </div>
                <div className="relative h-4 flex items-center">
                  {/* Track background */}
                  <div className="absolute w-full h-1 bg-gray-200 rounded-lg"></div>
                  {/* Active track */}
                  <div
                    className="absolute h-[1px] rounded-lg"
                    style={{
                      background: "#0E333D",
                      left: `${(priceRange.min / 5000000) * 100}%`,
                      right: `${100 - (priceRange.max / 5000000) * 100}%`,
                    }}
                  ></div>
                  {/* Min slider */}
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
                    className="absolute w-full bg-transparent appearance-none cursor-pointer pointer-events-none [&::-webkit-slider-thumb]:pointer-events-auto [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:border
[&::-webkit-slider-thumb]:border-gray-300 [&::-webkit-slider-thumb]:bg-[#ffffff] [&::-webkit-slider-thumb]:cursor-pointer [&::-moz-range-thumb]:pointer-events-auto [&::-moz-range-thumb]:w-4 [&::-moz-range-thumb]:h-4 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:bg-[#0E333D] [&::-moz-range-thumb]:border-0 [&::-moz-range-thumb]:cursor-pointer"
                  />
                  {/* Max slider */}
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
                    className="absolute w-full bg-transparent appearance-none cursor-pointer pointer-events-none [&::-webkit-slider-thumb]:border
[&::-webkit-slider-thumb]:border-gray-300 [&::-webkit-slider-thumb]:pointer-events-auto [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-[#ffffff] [&::-webkit-slider-thumb]:cursor-pointer [&::-moz-range-thumb]:pointer-events-auto [&::-moz-range-thumb]:w-4 [&::-moz-range-thumb]:h-4 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:bg-[#0E333D] [&::-moz-range-thumb]:border-0 [&::-moz-range-thumb]:cursor-pointer"
                  />
                </div>
              </div>
              <div className="flex gap-3">
                <input
                  type="text"
                  value={`${priceRange.min.toLocaleString()}`}
                  readOnly
                  className="flex-1 px-3 py-2 text-sm border border-gray-300 rounded-md bg-gray-50"
                />
                <input
                  type="text"
                  value={`${priceRange.max.toLocaleString()}`}
                  readOnly
                  className="flex-1 px-3 py-2 text-sm border border-gray-300 rounded-md bg-gray-50"
                />
              </div>
            </div>
          </div>

          {/* Carat */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <h3 className="text-base font-semibold text-gray-900">Carat</h3>
              <svg
                className="w-4 h-4 text-gray-400"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path
                  fillRule="evenodd"
                  d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z"
                  clipRule="evenodd"
                />
              </svg>
            </div>
            <div className="space-y-4">
              <div className="relative pt-6 pb-2">
                <div className="absolute top-0 left-0 right-0 flex justify-between text-xs text-gray-500">
                  <span>Min Carat</span>
                  <span>Max Carat</span>
                </div>
                <div className="relative h-4 flex items-center">
                  {/* Track background */}
                  <div className="absolute w-full h-1 bg-gray-200 rounded-lg"></div>
                  {/* Active track */}
                  <div
                    className="absolute h-px rounded-lg"
                    style={{
                      background: "#0E333D",
                      left: `${((caratRange.min - 1) / 29) * 100}%`,
                      right: `${100 - ((caratRange.max - 1) / 29) * 100}%`,
                    }}
                  ></div>
                  {/* Min slider */}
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
                    className="absolute w-full bg-transparent appearance-none cursor-pointer pointer-events-none [&::-webkit-slider-thumb]:pointer-events-auto [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:border
[&::-webkit-slider-thumb]:border-gray-300 [&::-webkit-slider-thumb]:bg-[#ffffff] [&::-webkit-slider-thumb]:cursor-pointer [&::-moz-range-thumb]:pointer-events-auto [&::-moz-range-thumb]:w-4 [&::-moz-range-thumb]:h-4 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:bg-[#0E333D] [&::-moz-range-thumb]:border-0 [&::-moz-range-thumb]:cursor-pointer"
                  />
                  {/* Max slider */}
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
                    className="absolute w-full bg-transparent appearance-none cursor-pointer pointer-events-none [&::-webkit-slider-thumb]:pointer-events-auto [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:border
[&::-webkit-slider-thumb]:border-gray-300 [&::-webkit-slider-thumb]:bg-[#ffffff] [&::-webkit-slider-thumb]:cursor-pointer [&::-moz-range-thumb]:pointer-events-auto [&::-moz-range-thumb]:w-4 [&::-moz-range-thumb]:h-4 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:bg-[#0E333D] [&::-moz-range-thumb]:border-0 [&::-moz-range-thumb]:cursor-pointer"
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
              <svg
                className="w-4 h-4 text-gray-400"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path
                  fillRule="evenodd"
                  d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z"
                  clipRule="evenodd"
                />
              </svg>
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
                <div className="relative">
                  {/* Track background */}
                  <div className="absolute w-full h-1 bg-gray-200 rounded-lg top-1/2 -translate-y-1/2"></div>
                  {/* Active track */}
                  <div
                    className="absolute h-px rounded-lg top-1/2 -translate-y-1/2"
                    style={{
                      background: "#0E333D",
                      left: `${(cutRange.start / 3) * 100}%`,
                      right: `${100 - (cutRange.end / 3) * 100}%`,
                    }}
                  ></div>
                  {/* Min slider */}
                  <input
                    type="range"
                    min="0"
                    max="3"
                    step="1"
                    value={cutRange.start}
                    onChange={(e) => {
                      const value = Number(e.target.value);
                      if (value < cutRange.end) {
                        setCutRange({ ...cutRange, start: value });
                      }
                    }}
                    className="absolute w-full h-1 bg-transparent appearance-none cursor-pointer pointer-events-none [&::-webkit-slider-thumb]:pointer-events-auto [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:border
[&::-webkit-slider-thumb]:border-gray-300
 [&::-webkit-slider-thumb]:bg-[#ffffff] [&::-webkit-slider-thumb]:cursor-pointer [&::-moz-range-thumb]:pointer-events-auto [&::-moz-range-thumb]:w-4 [&::-moz-range-thumb]:h-4 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:bg-[#0E333D] [&::-moz-range-thumb]:border-0 [&::-moz-range-thumb]:cursor-pointer"
                  />
                  {/* Max slider */}
                  <input
                    type="range"
                    min="0"
                    max="3"
                    step="1"
                    value={cutRange.end}
                    onChange={(e) => {
                      const value = Number(e.target.value);
                      if (value > cutRange.start) {
                        setCutRange({ ...cutRange, end: value });
                      }
                    }}
                    className="absolute w-full h-1 bg-transparent appearance-none cursor-pointer pointer-events-none [&::-webkit-slider-thumb]:pointer-events-auto [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:border
[&::-webkit-slider-thumb]:border-gray-300
 [&::-webkit-slider-thumb]:bg-[#ffffff] [&::-webkit-slider-thumb]:cursor-pointer [&::-moz-range-thumb]:pointer-events-auto [&::-moz-range-thumb]:w-4 [&::-moz-range-thumb]:h-4 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:bg-[#0E333D] [&::-moz-range-thumb]:border-0 [&::-moz-range-thumb]:cursor-pointer"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Two Column Filters */}
        <div className="grid md:grid-cols-2 gap-8 mb-8">
          {/* Color */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <h3 className="text-base font-semibold text-gray-900">Color</h3>
              <svg
                className="w-4 h-4 text-gray-400"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path
                  fillRule="evenodd"
                  d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z"
                  clipRule="evenodd"
                />
              </svg>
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
              <div className="relative">
                {/* Track background */}
                <div className="absolute w-full h-1 bg-gray-200 rounded-lg top-1/2 -translate-y-1/2"></div>
                {/* Active track */}
                <div
                  className="absolute h-px rounded-lg top-1/2 -translate-y-1/2"
                  style={{
                    background: "#0E333D",
                    left: `${(colorRange.start / 7) * 100}%`,
                    right: `${100 - (colorRange.end / 7) * 100}%`,
                  }}
                ></div>
                {/* Min slider */}
                <input
                  type="range"
                  min="0"
                  max="7"
                  step="1"
                  value={colorRange.start}
                  onChange={(e) => {
                    const value = Number(e.target.value);
                    if (value < colorRange.end) {
                      setColorRange({ ...colorRange, start: value });
                    }
                  }}
                  className="absolute w-full h-1 bg-transparent appearance-none cursor-pointer pointer-events-none [&::-webkit-slider-thumb]:pointer-events-auto [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:border
[&::-webkit-slider-thumb]:border-gray-300
 [&::-webkit-slider-thumb]:bg-[#ffffff] [&::-webkit-slider-thumb]:cursor-pointer [&::-moz-range-thumb]:pointer-events-auto [&::-moz-range-thumb]:w-4 [&::-moz-range-thumb]:h-4 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:bg-[#0E333D] [&::-moz-range-thumb]:border-0 [&::-moz-range-thumb]:cursor-pointer"
                />
                {/* Max slider */}
                <input
                  type="range"
                  min="0"
                  max="7"
                  step="1"
                  value={colorRange.end}
                  onChange={(e) => {
                    const value = Number(e.target.value);
                    if (value > colorRange.start) {
                      setColorRange({ ...colorRange, end: value });
                    }
                  }}
                  className="absolute w-full h-1 bg-transparent appearance-none cursor-pointer pointer-events-none [&::-webkit-slider-thumb]:pointer-events-auto [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:border
[&::-webkit-slider-thumb]:border-gray-300
 [&::-webkit-slider-thumb]:bg-[#ffffff] [&::-webkit-slider-thumb]:cursor-pointer [&::-moz-range-thumb]:pointer-events-auto [&::-moz-range-thumb]:w-4 [&::-moz-range-thumb]:h-4 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:bg-[#0E333D] [&::-moz-range-thumb]:border-0 [&::-moz-range-thumb]:cursor-pointer"
                />
              </div>
            </div>
          </div>

          {/* Clarity */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <h3 className="text-base font-semibold text-gray-900">Clarity</h3>
              <svg
                className="w-4 h-4 text-gray-400"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path
                  fillRule="evenodd"
                  d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z"
                  clipRule="evenodd"
                />
              </svg>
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
              <div className="relative">
                {/* Track background */}
                <div className="absolute w-full h-1 bg-gray-200 rounded-lg top-1/2 -translate-y-1/2"></div>
                {/* Active track */}
                <div
                  className="absolute h-px rounded-lg top-1/2 -translate-y-1/2"
                  style={{
                    background: "#0E333D",
                    left: `${(clarityRange.start / 7) * 100}%`,
                    right: `${100 - (clarityRange.end / 7) * 100}%`,
                  }}
                ></div>
                {/* Min slider */}
                <input
                  type="range"
                  min="0"
                  max="7"
                  step="1"
                  value={clarityRange.start}
                  onChange={(e) => {
                    const value = Number(e.target.value);
                    if (value < clarityRange.end) {
                      setClarityRange({ ...clarityRange, start: value });
                    }
                  }}
                  className="absolute w-full h-1 bg-transparent appearance-none cursor-pointer pointer-events-none [&::-webkit-slider-thumb]:pointer-events-auto [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:border
[&::-webkit-slider-thumb]:border-gray-300
 [&::-webkit-slider-thumb]:bg-[#ffffff] [&::-webkit-slider-thumb]:cursor-pointer [&::-moz-range-thumb]:pointer-events-auto [&::-moz-range-thumb]:w-4 [&::-moz-range-thumb]:h-4 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:bg-[#0E333D] [&::-moz-range-thumb]:border-0 [&::-moz-range-thumb]:cursor-pointer"
                />
                {/* Max slider */}
                <input
                  type="range"
                  min="0"
                  max="7"
                  step="1"
                  value={clarityRange.end}
                  onChange={(e) => {
                    const value = Number(e.target.value);
                    if (value > clarityRange.start) {
                      setClarityRange({ ...clarityRange, end: value });
                    }
                  }}
                  className="absolute w-full h-1 bg-transparent appearance-none cursor-pointer pointer-events-none [&::-webkit-slider-thumb]:pointer-events-auto [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:border
[&::-webkit-slider-thumb]:border-gray-300
 [&::-webkit-slider-thumb]:bg-[#ffffff] [&::-webkit-slider-thumb]:cursor-pointer [&::-moz-range-thumb]:pointer-events-auto [&::-moz-range-thumb]:w-4 [&::-moz-range-thumb]:h-4 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:bg-[#0E333D] [&::-moz-range-thumb]:border-0 [&::-moz-range-thumb]:cursor-pointer"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Actions */}
        <div className="flex items-center justify-between py-6 border-t">
          <div className="flex items-center gap-6">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                className="w-4 h-4 rounded border-gray-300"
              />
              <span className="text-sm text-gray-700">On Sale</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                className="w-4 h-4 rounded border-gray-300"
              />
              <span className="text-sm text-gray-700">Fast Shipping</span>
            </label>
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
          <button className="px-6 py-2 text-sm font-medium text-gray-700 border border-gray-300 rounded-md hover:bg-gray-50">
            Advanced Filters +
          </button>
        </div>

        {/* Results Summary */}
        <div className="py-6 border-t">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold text-gray-900">
              View All {diamondType === "natural" ? "Natural" : "Lab-Grown"}{" "}
              Diamonds{" "}
              <span className="text-gray-500 font-normal">
                (18,242 of 112,735)
              </span>
            </h2>
            <div className="flex items-center gap-4">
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
              <div className="flex gap-2">
                <button className="p-2 border border-gray-300 rounded hover:bg-gray-50">
                  <svg
                    className="w-5 h-5"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path d="M5 3a2 2 0 00-2 2v2a2 2 0 002 2h2a2 2 0 002-2V5a2 2 0 00-2-2H5zM5 11a2 2 0 00-2 2v2a2 2 0 002 2h2a2 2 0 002-2v-2a2 2 0 00-2-2H5zM11 5a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V5zM11 13a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
                  </svg>
                </button>
                <button className="p-2 border border-gray-300 rounded hover:bg-gray-50">
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M4 6h16M4 12h16M4 18h16"
                    />
                  </svg>
                </button>
              </div>
            </div>
          </div>
          <p className="text-sm text-gray-600">
            Marvel at the undeniable value of lab-grown diamonds with
            gemologist-level tools, advanced filtering, and 100x magnification
            that give clarity and confidence.
          </p>
        </div>
      </div>
    </div>
  );
};

export default DiamondFilteration;
