// import React, { useState, useEffect } from "react";
// import { MdCheckCircle, MdImage } from "react-icons/md";

// const BulkGemstone3 = ({ csvData, productImages, setCurrentStep }) => {
//   const [loading, setLoading] = useState(false);
//   const [groupedData, setGroupedData] = useState([]);
//   const API_URL =     import.meta.env.VITE_API_URL_API;

//   // Group CSV data by product_no
//   useEffect(() => {
//     const grouped = {};

//     csvData.forEach((row, index) => {
//       if (!grouped[row.product_no]) {
//         grouped[row.product_no] = {
//           id: row.id, // Keep the temporary ID for image mapping
//           product_no: row.product_no,
//           product_name: row.product_name, // Changed from 'name' to 'product_name'
//           description: row.description || "",
//           gemstone: row.gemstone,
//           shape: row.shape,
//           carat: row.carat,
//           base_price: row.base_price,
//           stock_qty: row.stock_qty || "1",
//           status: row.status || "Active",
//         };
//       }
//     });

//     setGroupedData(Object.values(grouped));
//   }, [csvData]);

//   const handleSubmit = async () => {
//     setLoading(true);

//     const successfulGemstones = [];
//     const failedGemstones = [];

//     try {
//       for (const gemstone of groupedData) {
//         const formData = new FormData();

//         // Required fields - FIXED: Using correct field names
//         formData.append("productNo", gemstone.product_no);
//         formData.append("productName", gemstone.product_name); // FIXED: Changed from 'name'
//         formData.append("gemstone", gemstone.gemstone);
//         formData.append("shape", gemstone.shape);
//         formData.append("carat", gemstone.carat);
//         formData.append("basePrice", gemstone.base_price);

//         // Optional fields
//         formData.append("status", gemstone.status);
//         formData.append("description", gemstone.description);
//         formData.append("stockQty", gemstone.stock_qty);

//         // Attach images (max 4)
//         const images = productImages[gemstone.id] || [];
//         if (images.length === 0) {
//           failedGemstones.push({
//             productNo: gemstone.product_no,
//             reason: "No images provided",
//           });
//           continue;
//         }

//         // FIXED: Append images with proper field names
//         images.slice(0, 4).forEach((file) => {
//           formData.append("images", file); // Backend expects 'images' field
//         });

//         console.log(`📤 Uploading ${gemstone.product_name} with ${images.length} images`);

//         // Submit to API
//         try {
//           const response = await fetch(`${API_URL}/gemstones/add`, {
//             method: "POST",
//             body: formData,
//           });

//           const result = await response.json();

//           if (result.success) {
//             successfulGemstones.push(result.data);
//             console.log(`✅ Success: ${gemstone.product_name}`);
//           } else {
//             failedGemstones.push({
//               productNo: gemstone.product_no,
//               reason: result.message,
//             });
//             console.error(`❌ Failed: ${gemstone.product_name} - ${result.message}`);
//           }
//         } catch (err) {
//           failedGemstones.push({
//             productNo: gemstone.product_no,
//             reason: err.message,
//           });
//           console.error(`❌ Error: ${gemstone.product_name}`, err);
//         }
//       }

//       // Alerts
//       if (successfulGemstones.length > 0) {
//         alert(`✅ Successfully created ${successfulGemstones.length} gemstones!`);
//       }

//       if (failedGemstones.length > 0) {
//         let failedMsg = "⚠️ Failed items:\n";
//         failedGemstones.forEach((item) => {
//           failedMsg += `• ${item.productNo} - ${item.reason}\n`;
//         });
//         alert(failedMsg);
//       }

//       if (successfulGemstones.length > 0) {
//         window.location.reload();
//       }
//     } catch (error) {
//       console.error("❌ Upload error:", error);
//       alert("Failed to upload gemstones. Check console for details.");
//     } finally {
//       setLoading(false);
//     }
//   };

//   // Calculate total images per gemstone
//   const getTotalImages = (gemstone) => {
//     return (productImages[gemstone.id] || []).length;
//   };

//   return (
//     <div className="space-y-6">
//       <div className="bg-white rounded-lg shadow-md p-6">
//         <h2 className="text-xl font-bold text-gray-800 mb-4">
//           Step 3: Review & Submit
//         </h2>

//         <div className="space-y-6">
//           {groupedData.map((gemstone, index) => {
//             const images = productImages[gemstone.id] || [];
//             const totalImages = getTotalImages(gemstone);

//             return (
//               <div
//                 key={gemstone.id}
//                 className="border-2 border-gray-200 rounded-lg p-5 bg-gray-50"
//               >
//                 <div className="flex items-start justify-between mb-4">
//                   <div className="flex-1">
//                     <h3 className="font-bold text-gray-800 text-lg mb-2">
//                       {index + 1}. {gemstone.product_name}
//                     </h3>

//                     <div className="grid grid-cols-2 md:grid-cols-4 gap-2 text-sm text-gray-600 mb-3">
//                       <div>
//                         <strong>Product No:</strong> {gemstone.product_no}
//                       </div>
//                       <div>
//                         <strong>Gemstone:</strong> {gemstone.gemstone}
//                       </div>
//                       <div>
//                         <strong>Shape:</strong> {gemstone.shape}
//                       </div>
//                       <div>
//                         <strong>Carat:</strong> {gemstone.carat}
//                       </div>
//                       <div>
//                         <strong>Base Price:</strong> ₹{gemstone.base_price}
//                       </div>
//                       <div>
//                         <strong>Stock:</strong> {gemstone.stock_qty}
//                       </div>
//                       <div>
//                         <strong>Status:</strong> {gemstone.status}
//                       </div>
//                     </div>

//                     {gemstone.description && (
//                       <div className="text-xs text-gray-500 mt-2 bg-white p-2 rounded">
//                         <strong>Description:</strong> {gemstone.description}
//                       </div>
//                     )}

//                     {/* Image Preview */}
//                     {images.length > 0 && (
//                       <div className="mt-3 flex gap-2">
//                         {images.map((file, imgIdx) => (
//                           <div
//                             key={imgIdx}
//                             className="relative w-16 h-16 rounded border"
//                           >
//                             <img
//                               src={URL.createObjectURL(file)}
//                               alt={`Preview ${imgIdx + 1}`}
//                               className="w-full h-full object-cover rounded"
//                             />
//                             <div className="absolute -top-1 -right-1 bg-[#d4af37] text-white text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center">
//                               {imgIdx + 1}
//                             </div>
//                           </div>
//                         ))}
//                       </div>
//                     )}
//                   </div>

//                   <div className="flex items-center gap-2 ml-4">
//                     <MdCheckCircle
//                       className={`text-2xl ${
//                         totalImages > 0 ? "text-green-500" : "text-gray-300"
//                       }`}
//                     />
//                     <MdImage className="text-gray-400" />
//                     <span className="text-sm font-medium">{totalImages} images</span>
//                   </div>
//                 </div>
//               </div>
//             );
//           })}
//         </div>
//       </div>

//       {/* Summary Stats */}
//       <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
//         <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
//           <div className="text-2xl font-bold text-blue-900">{groupedData.length}</div>
//           <div className="text-sm text-blue-700">Total Gemstones</div>
//         </div>
//         <div className="bg-green-50 border border-green-200 rounded-lg p-4">
//           <div className="text-2xl font-bold text-green-900">
//             {groupedData.reduce((sum, g) => sum + getTotalImages(g), 0)}
//           </div>
//           <div className="text-sm text-green-700">Total Images</div>
//         </div>
//         <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
//           <div className="text-2xl font-bold text-purple-900">
//             {groupedData.filter(g => getTotalImages(g) > 0).length}
//           </div>
//           <div className="text-sm text-purple-700">Ready to Submit</div>
//         </div>
//       </div>

//       {/* Submit Buttons */}
//       <div className="flex gap-4">
//         <button
//           onClick={() => setCurrentStep(2)}
//           className="px-6 py-3 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors font-medium"
//           disabled={loading}
//         >
//           ← Back
//         </button>
//         <button
//           onClick={handleSubmit}
//           disabled={loading}
//           className="flex items-center gap-2 px-8 py-3 bg-gradient-to-r from-[#d4af37] to-[#f4e5c3] text-[#1a2332] font-semibold rounded-lg hover:from-[#c49b2d] hover:to-[#d4af37] transition-all shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
//         >
//           <MdCheckCircle size={20} />
//           {loading
//             ? "Submitting..."
//             : `Submit All (${groupedData.length} gemstones)`}
//         </button>
//       </div>
//     </div>
//   );
// };

// export default BulkGemstone3;

import { useState, useEffect } from "react";
import type { ChangeEvent } from "react";
import { MdCheckCircle, MdImage } from "react-icons/md";

// Define TypeScript interfaces for data structures
interface GemstoneData {
  id: string;
  product_no: string;
  product_name: string;
  description?: string;
  gemstone: string;
  shape: string;
  carat: string;
  base_price: number;
  stock_qty?: string;
  status?: string;
  [key: string]: any; // For additional properties
}

interface ProductImage {
  id: string;
  filePath: string;
  filename: string;
  imageOrder: number;
  createdAt: string;
  file?: File; // Added file property for actual file data
}

interface CartItem {
  id: string;
  productNo: string;
  name: string;
  category?: any;
  subcategory?: any;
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
  [key: string]: any; // For additional properties
}

interface BulkGemstone3Props {
  csvData: GemstoneData[];
  productImages: { [key: string]: ProductImage[] };
  setCurrentStep: (step: number) => void;
}

const BulkGemstone3 = ({ csvData, productImages, setCurrentStep }: any) => {
  const [loading, setLoading] = useState<boolean>(false);
  // Changed from GroupedData to GemstoneData[] to fix the type error
  const [groupedData, setGroupedData] = useState<GemstoneData[]>([]);
  const API_URL = import.meta.env.VITE_API_URL_API;

  // Group CSV data by product_no
  useEffect(() => {
    const grouped: { [key: string]: GemstoneData } = {};

    csvData.forEach((row: GemstoneData, index: number) => {
      if (!grouped[row.product_no]) {
        grouped[row.product_no] = {
          id: row.id, // Keep the temporary ID for image mapping
          product_no: row.product_no,
          product_name: row.product_name, // Changed from 'name' to 'product_name'
          description: row.description || "",
          gemstone: row.gemstone,
          shape: row.shape,
          carat: row.carat,
          base_price: row.base_price,
          stock_qty: row.stock_qty || "1",
          status: row.status || "Active",
        };
      }
    });

    // Convert to array instead of using Object.values on the grouped object
    setGroupedData(Object.values(grouped));
  }, [csvData]);

  const handleSubmit = async (): Promise<void> => {
    setLoading(true);

    const successfulGemstones: string[] = [];
    const failedGemstones: Array<{ productNo: string; reason: string }> = [];

    try {
      for (const gemstone of groupedData) {
        const formData = new FormData();

        // Required fields - Using correct field names and converting to strings
        formData.append("productNo", gemstone.product_no);
        formData.append("productName", gemstone.product_name); // Using productName instead of name
        formData.append("gemstone", gemstone.gemstone);
        formData.append("shape", gemstone.shape);
        formData.append("carat", gemstone.carat);
        formData.append("basePrice", gemstone.base_price.toString()); // Convert number to string

        // Optional fields - handling undefined values
        formData.append("status", gemstone.status || "Active");
        formData.append("description", gemstone.description || ""); // Handle undefined
        formData.append("stockQty", gemstone.stock_qty || "1"); // Handle undefined

        // Attach images (max 4)
        const images = productImages[gemstone.id] || [];
        if (images.length === 0) {
          failedGemstones.push({
            productNo: gemstone.product_no,
            reason: "No images provided",
          });
          continue;
        }

        // Append images with proper field names
        // Assuming ProductImage has a file property with the actual File object
        images.slice(0, 4).forEach((image: ProductImage, index: number) => {
          if (image.file) {
            formData.append("images", image.file); // Using the actual file object
          } else {
            // If file is not available, try to create a blob from the filePath
            // This is a fallback and might not work in all cases
            fetch(image.filePath)
              .then((res) => res.blob())
              .then((blob) => {
                formData.append("images", blob, image.filename);
              })
              .catch((err) => {
                console.error("Failed to fetch image:", err);
              });
          }
        });

        console.log(
          `📤 Uploading ${gemstone.product_name} with ${images.length} images`
        );

        // Submit to API
        try {
          const response = await fetch(`${API_URL}/gemstones/add`, {
            method: "POST",
            body: formData,
          });

          const result = await response.json();

          if (result.success) {
            successfulGemstones.push(result.data);
            console.log(`✅ Success: ${gemstone.product_name}`);
          } else {
            failedGemstones.push({
              productNo: gemstone.product_no,
              reason: result.message,
            });
            console.error(
              `❌ Failed: ${gemstone.product_name} - ${result.message}`
            );
          }
        } catch (err) {
          failedGemstones.push({
            productNo: gemstone.product_no,
            reason: err instanceof Error ? err.message : "Unknown error",
          });
          console.error(`❌ Error: ${gemstone.product_name}`, err);
        }
      }

      // Alerts
      if (successfulGemstones.length > 0) {
        alert(
          `✅ Successfully created ${successfulGemstones.length} gemstones!`
        );
      }

      if (failedGemstones.length > 0) {
        let failedMsg = "⚠️ Failed items:\n";
        failedGemstones.forEach((item) => {
          failedMsg += `• ${item.productNo} - ${item.reason}\n`;
        });
        alert(failedMsg);
      }

      if (successfulGemstones.length > 0) {
        window.location.reload();
      }
    } catch (error) {
      console.error("❌ Upload error:", error);
      alert("Failed to upload gemstones. Check console for details.");
    } finally {
      setLoading(false);
    }
  };

  // Calculate total images per gemstone
  const getTotalImages = (gemstone: GemstoneData): number => {
    return (productImages[gemstone.id] || []).length;
  };

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-xl font-bold text-gray-800 mb-4">
          Step 3: Review & Submit
        </h2>

        <div className="space-y-6">
          {groupedData.map((gemstone: GemstoneData, index: number) => {
            const images = productImages[gemstone.id] || [];
            const totalImages = getTotalImages(gemstone);

            return (
              <div
                key={gemstone.id}
                className="border-2 border-gray-200 rounded-lg p-5 bg-gray-50"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <h3 className="font-bold text-gray-800 text-lg mb-2">
                      {index + 1}. {gemstone.product_name}
                    </h3>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-2 text-sm text-gray-600 mb-3">
                      <div>
                        <strong>Product No:</strong> {gemstone.product_no}
                      </div>
                      <div>
                        <strong>Gemstone:</strong> {gemstone.gemstone}
                      </div>
                      <div>
                        <strong>Shape:</strong> {gemstone.shape}
                      </div>
                      <div>
                        <strong>Carat:</strong> {gemstone.carat}
                      </div>
                      <div>
                        <strong>Base Price:</strong> ₹{gemstone.base_price}
                      </div>
                      <div>
                        <strong>Stock:</strong> {gemstone.stock_qty}
                      </div>
                      <div>
                        <strong>Status:</strong> {gemstone.status}
                      </div>
                    </div>

                    {gemstone.description && (
                      <div className="text-xs text-gray-500 mt-2 bg-white p-2 rounded">
                        <strong>Description:</strong> {gemstone.description}
                      </div>
                    )}
                  </div>

                  <div className="flex items-center gap-2 ml-4">
                    {images.length > 0 && (
                      <div className="relative w-16 h-16 rounded border">
                        <img
                          src={images[0].filePath}
                          alt={`${gemstone.product_name} - Image 1`}
                          className="w-full h-full object-cover rounded"
                        />
                        <div className="absolute -top-1 -right-1 bg-[#d4af37] text-white text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center">
                          {images.length}
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="flex items-center gap-2">
                    <MdCheckCircle
                      className={`text-2xl ${
                        totalImages > 0 ? "text-green-500" : "text-gray-300"
                      }`}
                    />
                    <MdImage className="text-gray-400" />
                    <span className="text-sm font-medium">
                      {totalImages} images
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <div className="text-2xl font-bold text-blue-900">
            {groupedData.length}
          </div>
          <div className="text-sm text-blue-700">Total Gemstones</div>
        </div>
        <div className="bg-green-50 border border-green-200 rounded-lg p-4">
          <div className="text-2xl font-bold text-green-900">
            {groupedData.reduce((sum, g) => sum + getTotalImages(g), 0)}
          </div>
          <div className="text-sm text-green-700">Total Images</div>
        </div>
        <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
          <div className="text-2xl font-bold text-purple-900">
            {groupedData.filter((g) => getTotalImages(g) > 0).length}
          </div>
          <div className="text-sm text-purple-700">Ready to Submit</div>
        </div>
      </div>

      {/* Submit Buttons */}
      <div className="flex gap-4">
        <button
          onClick={() => setCurrentStep(2)}
          className="px-6 py-3 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors font-medium"
          disabled={loading}
        >
          ← Back
        </button>
        <button
          onClick={handleSubmit}
          disabled={loading}
          className="flex items-center gap-2 px-8 py-3 bg-gradient-to-r from-[#d4af37] to-[#f4e5c3] text-white font-semibold rounded-lg hover:from-[#c49b2d] hover:to-[#d4af37] transition-all shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <MdCheckCircle size={20} />
          {loading
            ? "Submitting..."
            : `Submit All (${groupedData.length} gemstones)`}
        </button>
      </div>
    </div>
  );
};

export default BulkGemstone3;
