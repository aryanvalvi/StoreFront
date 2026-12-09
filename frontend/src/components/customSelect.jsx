"use client";
import { useState, useRef, useEffect } from "react";
import { AiOutlineDown } from "react-icons/ai";

const CustomSelect = () => {
  const [open, setOpen] = useState(false);
  const [value, setValue] = useState("Best Sellers");
  const selectRef = useRef(null);

  const options = [
    "Best Sellers",
    "Price: Low to High",
    "Price: High to Low",
    "Newest First",
  ];

  // CLOSE WHEN CLICKING OUTSIDE
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (selectRef.current && !selectRef.current.contains(e.target)) {
        setOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="relative" ref={selectRef}>
      {/* Selected */}
      <button
        onClick={() => setOpen(!open)}
        className="px-4 py-2 border border-gray-300 rounded-lg flex items-center gap-2 text-gray-700 hover:border-[#523A25] text-sm transition"
      >
        <span>{value}</span>
        <AiOutlineDown
          className={`transition-transform ${open ? "rotate-180" : ""}`}
        />
      </button>

      {/* Dropdown menu */}
      {open && (
        <div className="absolute mt-2 w-full text-sm bg-white border border-gray-300 rounded-lg shadow-lg z-50">
          {options.map((option) => (
            <div
              key={option}
              onClick={() => {
                setValue(option);
                setOpen(false);
              }}
              className="px-4 py-2 cursor-pointer hover:bg-[#523A25] hover:text-white transition text-sm"
            >
              {option}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default CustomSelect;
