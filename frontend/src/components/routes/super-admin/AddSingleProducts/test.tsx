// // Updated AddProduct component with per-color image upload functionality

// "use client";

// import React, { useState } from "react";
// import { MdUpload, MdClose, MdAdd } from "react-icons/md";

// const AddProduct = () => {
//   const [formData, setFormData] = useState({
//     sku: "",
//     name: "",
//     description: "",
//     category_id: "",
//     subcategory: "",
//     metal_type: "",
//     purity: "",
//     material_color: "",
//     weight: "",
//     price: "",
//     original_price: "",
//     show_price_cut: false,
//     stock_qty: "",
//     status: "active",
//     pendant_height: "",
//     pendant_width: "",
//     chain_length: "",
//     ring_size: "",
//     earring_weight: "",
//     bangle_size: "",
//   });

//   const [images, setImages] = useState([]);
//   const [selectedColors, setSelectedColors] = useState([]);

//   // NEW: Store images per color
//   const [colorImages, setColorImages] = useState({});

//   const categories = [
//     {
//       id: 1,
//       name: "Rings",
//       subcategories: [
//         "Engagement Rings",
//         "Wedding Bands",
//         "Fashion Rings",
//         "Couple Rings",
//       ],
//     },
//     {
//       id: 2,
//       name: "Necklaces",
//       subcategories: ["Chains", "Pendants", "Chokers", "Statement Necklaces"],
//     },
//     {
//       id: 3,
//       name: "Earrings",
//       subcategories: ["Studs", "Hoops", "Drops", "Jhumkas"],
//     },
//     {
//       id: 4,
//       name: "Bracelets",
//       subcategories: ["Chain Bracelets", "Bangles", "Cuffs", "Charm Bracelets"],
//     },
//     {
//       id: 5,
//       name: "Bangles",
//       subcategories: [
//         "Plain Bangles",
//         "Designer Bangles",
//         "Stone Bangles",
//         "Kada",
//       ],
//     },
//     {
//       id: 6,
//       name: "Mangalsutras",
//       subcategories: ["Traditional", "Modern", "Designer"],
//     },
//     {
//       id: 7,
//       name: "Nose Pins",
//       subcategories: ["Studs", "Nose Rings", "Traditional"],
//     },
//   ];

//   const metalTypes = [
//     "Gold",
//     "Silver",
//     "Diamond",
//     "Platinum",
//     "Rose Gold",
//     "White Gold",
//   ];
//   const purityOptions = [
//     "18K",
//     "22K",
//     "24K",
//     "916",
//     "925 Silver",
//     "950 Platinum",
//   ];
//   const materialColors = [
//     "Yellow Gold",
//     "Rose Gold",
//     "White Gold",
//     "Silver",
//     "Platinum",
//     "Two-Tone",
//   ];
//   const availableColors = [
//     "Yellow Gold",
//     "Rose Gold",
//     "White Gold",
//     "Platinum",
//   ];

//   const handleInputChange = (e) => {
//     const { name, value, type, checked } = e.target;
//     setFormData({ ...formData, [name]: type === "checkbox" ? checked : value });
//   };

//   const handleImageUpload = (e) => {
//     const files = Array.from(e.target.files);
//     const newImgs = files.map((file) => ({
//       file,
//       preview: URL.createObjectURL(file),
//     }));
//     setImages([...images, ...newImgs]);
//   };

//   // NEW: Upload images for selected color
//   const handleColorImageUpload = (e, color) => {
//     const files = Array.from(e.target.files);
//     const newImgs = files.map((file) => ({
//       file,
//       preview: URL.createObjectURL(file),
//     }));

//     setColorImages((prev) => ({
//       ...prev,
//       [color]: prev[color] ? [...prev[color], ...newImgs] : newImgs,
//     }));
//   };

//   const removeImage = (index) => {
//     setImages(images.filter((_, i) => i !== index));
//   };

//   // NEW: Remove color image
//   const removeColorImage = (color, index) => {
//     setColorImages((prev) => ({
//       ...prev,
//       [color]: prev[color].filter((_, i) => i !== index),
//     }));
//   };

//   const toggleColor = (color) => {
//     if (selectedColors.includes(color)) {
//       setSelectedColors(selectedColors.filter((c) => c !== color));
//     } else {
//       setSelectedColors([...selectedColors, color]);
//     }
//   };

//   const handleSubmit = () => {
//     console.log("Form Data:", formData);
//     console.log("Main Images:", images);
//     console.log("Available Colors:", selectedColors);
//     console.log("Color Images:", colorImages);
//     alert("Product added successfully!");
//   };

//   const selectedCategory = categories.find(
//     (cat) => cat.id === parseInt(formData.category_id)
//   );

//   return (
//     <div className="ml-64 p-8 bg-gray-50 min-h-screen">
//       <div className="mx-auto space-y-6">
//         {/* Existing UI ABOVE unchanged */}

//         {/* AVAILABLE COLORS SECTION */}
//         <div className="bg-white rounded-lg shadow-md p-6">
//           <h2 className="text-xl font-bold text-gray-800 mb-4">
//             Available Colors (with Image Upload)
//           </h2>
//           <p className="text-sm text-gray-600 mb-4">
//             Click a color to enable its image upload options
//           </p>

//           <div className="flex flex-wrap gap-3 mb-6">
//             {availableColors.map((color) => (
//               <button
//                 key={color}
//                 type="button"
//                 onClick={() => toggleColor(color)}
//                 className={`px-4 py-2 rounded-lg border-2 transition-all ${
//                   selectedColors.includes(color)
//                     ? "border-[#d4af37] bg-[#f4e5c3]/20 font-semibold"
//                     : "border-gray-300 bg-white text-gray-700 hover:border-[#d4af37]"
//                 }`}
//               >
//                 {color}
//               </button>
//             ))}
//           </div>

//           {/* COLOR-WISE IMAGE UPLOAD AND PREVIEWS */}
//           {selectedColors.map((color) => (
//             <div key={color} className="mb-8 border rounded-lg p-4 bg-gray-50">
//               <h3 className="text-lg font-bold text-gray-800 mb-3">
//                 {color} Images
//               </h3>

//               {/* Upload Area */}
//               <label className="flex items-center justify-center w-full px-4 py-6 border-2 border-dashed border-gray-300 rounded-lg cursor-pointer hover:border-[#d4af37] hover:bg-[#f4e5c3]/5 transition-all mb-4">
//                 <div className="text-center">
//                   <MdUpload className="mx-auto text-4xl text-gray-400 mb-2" />
//                   <span className="text-sm text-gray-600">
//                     Click to upload {color} images
//                   </span>
//                 </div>
//                 <input
//                   type="file"
//                   multiple
//                   accept="image/*"
//                   onChange={(e) => handleColorImageUpload(e, color)}
//                   className="hidden"
//                 />
//               </label>

//               {/* Preview Grid */}
//               {colorImages[color] && colorImages[color].length > 0 && (
//                 <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
//                   {colorImages[color].map((img, index) => (
//                     <div key={index} className="relative group">
//                       <img
//                         src={img.preview}
//                         className="w-full h-40 object-cover rounded-lg border"
//                       />
//                       <button
//                         type="button"
//                         onClick={() => removeColorImage(color, index)}
//                         className="absolute top-2 right-2 bg-red-500 text-white p-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
//                       >
//                         <MdClose size={20} />
//                       </button>
//                     </div>
//                   ))}
//                 </div>
//               )}
//             </div>
//           ))}
//         </div>

//         {/* The rest of your original component remains unchanged */}
//       </div>
//     </div>
//   );
// };

// export default AddProduct;
