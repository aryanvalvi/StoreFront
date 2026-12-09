// "use client";
// import { useState, useRef, useEffect } from "react";

// export default function Dropdown({ label, options, value, onChange }) {
//   const [open, setOpen] = useState(false);
//   const ref = useRef(null);

//   // Close when clicking outside
//   useEffect(() => {
//     function handleClickOutside(e) {
//       if (ref.current && !ref.current.contains(e.target)) {
//         setOpen(false);
//       }
//     }
//     document.addEventListener("mousedown", handleClickOutside);
//     return () => document.removeEventListener("mousedown", handleClickOutside);
//   }, []);

//   const selectedOption = options.find((opt) => opt.value === value);

//   return (
//     <div className="w-full max-w-xs" ref={ref}>
//       {label && (
//         <label className="block text-sm mb-1 text-gray-600">{label}</label>
//       )}

//       {/* Dropdown button */}
//       <button
//         type="button"
//         onClick={() => setOpen(!open)}
//         className="w-full px-4 py-3 bg-white border border-gray-300 rounded-lg shadow-sm flex justify-between items-center hover:border-gray-400 transition"
//       >
//         <span className="text-gray-800">
//           {selectedOption ? selectedOption.label : "Select an option"}
//         </span>

//         <svg
//           className={`w-5 h-5 text-gray-500 transition-transform ${
//             open ? "rotate-180" : ""
//           }`}
//           fill="none"
//           stroke="currentColor"
//           viewBox="0 0 24 24"
//         >
//           <path
//             strokeLinecap="round"
//             strokeLinejoin="round"
//             strokeWidth="2"
//             d="M19 9l-7 7-7-7"
//           />
//         </svg>
//       </button>

//       {/* Dropdown menu */}
//       {open && (
//         <div className="mt-1 w-full bg-white border border-gray-200 rounded-lg shadow-lg overflow-hidden">
//           {options.map((opt) => (
//             <div
//               key={opt.value}
//               onClick={() => {
//                 onChange(opt.value);
//                 setOpen(false);
//               }}
//               className="px-4 py-2 hover:bg-gray-100 cursor-pointer text-gray-800"
//             >
//               {opt.label}
//             </div>
//           ))}
//         </div>
//       )}
//     </div>
//   );
// }

import { useState, useRef, useEffect } from "react";
// import type { MouseEvent, ChangeEvent } from "react";

// Define TypeScript interfaces for the data structures
interface Option {
  value: string;
  label: string;
}

interface DropdownProps {
  label?: string;
  options: Option[];
  value: string;
  onChange: (value: string) => void;
  required?: boolean;
}

export default function Dropdown({
  label,
  options,
  value,
  onChange,
  required = false,
}: DropdownProps) {
  const [open, setOpen] = useState<boolean>(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(e: Event) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const selectedOption = options.find((opt) => opt.value === value);

  return (
    <div className="w-full" ref={ref}>
      {label && (
        <label className="block text-sm font-medium text-gray-700 mb-2">
          {label} {required && <span className="text-red-500">*</span>}
        </label>
      )}

      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="w-full px-3 py-2 bg-white border border-gray-300 rounded-lg flex justify-between items-center hover:border-gray-400 transition focus:outline-none focus:ring-2 focus:ring-gray-300 focus:border-gray-400"
      >
        <span className="text-gray-800">
          {selectedOption ? selectedOption.label : "Select an option"}
        </span>

        <svg
          className={`w-5 h-5 text-gray-500 transition-transform ${
            open ? "rotate-180" : ""
          }`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="M19 9l-7 7-7-7"
          />
        </svg>
      </button>

      {open && (
        <div className="absolute z-10 mt-1 w-full bg-white border border-gray-200 rounded-lg shadow-lg overflow-hidden max-h-60 overflow-y-auto">
          {options.map((opt) => (
            <div
              key={opt.value}
              onClick={() => {
                onChange(opt.value);
                setOpen(false);
              }}
              className="px-4 py-2 hover:bg-gray-100 cursor-pointer text-gray-800"
            >
              {opt.label}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
