// import React, { useState, useEffect } from "react";
// import { MdCheckCircle, MdImage } from "react-icons/md";

// const BulkStep3 = ({ csvData, productImages, setCurrentStep }) => {
//   const [loading, setLoading] = useState(false);
//   const [groupedData, setGroupedData] = useState([]);
//   const API_URL =     import.meta.env.VITE_API_URL_API;
//   // Group CSV data by product_no
//   useEffect(() => {
//     const grouped = {};

//     csvData.forEach((row, index) => {
//       if (!grouped[row.product_no]) {
//         grouped[row.product_no] = {
//           id: row.product_no,
//           product_no: row.product_no,
//           name: row.name,
//           description: row.description,
//           category: row.category,
//           subcategory: row.subcategory,
//           base_price: row.base_price,
//           status: row.status || "active",
//           variants: [],
//         };
//       }

//       grouped[row.product_no].variants.push({
//         variantId: `${row.product_no}-${index}`,
//         sku_no: row.sku_no,
//         metal_type: row.metal_type,
//         gold_kt: row.gold_kt,
//         gold_weight: row.gold_weight,
//         height_mm: row.height_mm,
//         width_mm: row.width_mm,
//         length_mm: row.length_mm,
//         chain_length_inch: row.chain_length_inch,
//         ring_size: row.ring_size,
//         diamond_ct: row.diamond_ct,
//         diamond_count: row.diamond_count,
//         diamond_quality: row.diamond_quality,
//         diamond_color: row.diamond_color,
//         price: row.price,
//         stock_qty: row.stock_qty,
//       });
//     });

//     setGroupedData(Object.values(grouped));
//   }, [csvData]);

//   const handleSubmit = async () => {
//     setLoading(true);

//     try {
//       const formData = new FormData();

//       // Prepare products payload
//       const productsPayload = groupedData.map((product) => ({
//         product_no: product.product_no,
//         name: product.name,
//         description: product.description,
//         category: product.category,
//         subcategory: product.subcategory,
//         base_price: product.base_price,
//         status: product.status,

//         // Variants array
//         variants: product.variants.map((variant) => ({
//           variantId: variant.variantId, // Important for matching images
//           sku_no: variant.sku_no,
//           metal_type: variant.metal_type,
//           gold_kt: variant.gold_kt,
//           gold_weight: variant.gold_weight,
//           height_mm: variant.height_mm,
//           width_mm: variant.width_mm,
//           length_mm: variant.length_mm,
//           chain_length_inch: variant.chain_length_inch,
//           ring_size: variant.ring_size,
//           diamond_ct: variant.diamond_ct,
//           diamond_count: variant.diamond_count,
//           diamond_quality: variant.diamond_quality,
//           diamond_color: variant.diamond_color,
//           price: variant.price,
//           stock_qty: variant.stock_qty,
//         })),
//       }));

//       formData.append("productsData", JSON.stringify(productsPayload));

//       // Attach images for each variant
//       groupedData.forEach((product) => {
//         product.variants.forEach((variant) => {
//           const images = productImages[product.id]?.[variant.variantId] || [];

//           images.forEach((file) => {
//             const fieldName = `image_${variant.variantId}`;
//             formData.append(fieldName, file);
//           });
//         });
//       });

//       console.log("===== SUBMITTING TO BACKEND =====");
//       for (const pair of formData.entries()) {
//         console.log(pair[0], typeof pair[1] === "object" ? "File" : pair[1]);
//       }

//       const response = await fetch(`${API_URL}/products/bulk`, {
//         method: "POST",
//         body: formData,
//       });

//       const result = await response.json();

//       if (result.success) {
//         alert(`✅ Successfully created ${result.data.length} products!`);
//         // Optional: redirect or reset form
//         window.location.reload(); // or navigate to products page
//       } else {
//         // Handle duplicate error with detailed information
//         if (response.status === 409 && result.duplicates) {
//           let errorMessage = "❌ Duplicate items detected:\n\n";

//           if (result.duplicates.products) {
//             errorMessage += "📦 Duplicate Products:\n";
//             result.duplicates.products.forEach((p, idx) => {
//               errorMessage += `  ${idx + 1}. ${p}\n`;
//             });
//             errorMessage += "\n";
//           }

//           if (result.duplicates.skus) {
//             errorMessage += "🏷️ Duplicate SKUs:\n";
//             result.duplicates.skus.forEach((s, idx) => {
//               errorMessage += `  ${idx + 1}. ${s}\n`;
//             });
//           }

//           errorMessage +=
//             "\nPlease remove or modify the duplicate items and try again.";
//           alert(errorMessage);
//         } else {
//           alert(`❌ Error: ${result.message}`);
//         }
//       }
//     } catch (error) {
//       console.error("❌ Upload error:", error);
//       alert("Failed to upload products. Check console for details.");
//     } finally {
//       setLoading(false);
//     }
//   };

//   // Calculate total images across all variants
//   const getTotalImages = (product) => {
//     return product.variants.reduce((sum, variant) => {
//       const imgs = productImages[product.id]?.[variant.variantId] || [];
//       return sum + imgs.length;
//     }, 0);
//   };

//   return (
//     <div className="space-y-6">
//       <div className="bg-white rounded-lg shadow-md p-6">
//         <h2 className="text-xl font-bold text-gray-800 mb-4">
//           Step 3: Review & Submit
//         </h2>

//         <div className="space-y-6">
//           {groupedData.map((product, index) => {
//             const totalImages = getTotalImages(product);

//             return (
//               <div
//                 key={product.id}
//                 className="border-2 border-gray-200 rounded-lg p-5 bg-gray-50"
//               >
//                 <div className="flex items-start justify-between mb-4">
//                   <div className="flex-1">
//                     <h3 className="font-bold text-gray-800 text-lg mb-2">
//                       {index + 1}. {product.name}
//                     </h3>

//                     <div className="grid grid-cols-2 md:grid-cols-3 gap-2 text-sm text-gray-600 mb-3">
//                       <div>
//                         <strong>Product No:</strong> {product.product_no}
//                       </div>
//                       <div>
//                         <strong>Category:</strong> {product.category}
//                       </div>
//                       <div>
//                         <strong>Subcategory:</strong>{" "}
//                         {product.subcategory || "N/A"}
//                       </div>
//                       {product.base_price && (
//                         <div>
//                           <strong>Base Price:</strong> ₹{product.base_price}
//                         </div>
//                       )}
//                       <div>
//                         <strong>Status:</strong> {product.status}
//                       </div>
//                       <div>
//                         <strong>Variants:</strong> {product.variants.length}
//                       </div>
//                     </div>

//                     {/* Variants Details */}
//                     <div className="mt-3 space-y-2">
//                       {product.variants.map((variant, vIdx) => {
//                         const variantImages =
//                           productImages[product.id]?.[variant.variantId] || [];

//                         return (
//                           <div
//                             key={variant.variantId}
//                             className="bg-white p-3 rounded border text-sm"
//                           >
//                             <div className="flex items-center justify-between">
//                               <div className="flex-1">
//                                 <div className="font-semibold text-gray-800 mb-1">
//                                   Variant {vIdx + 1}: {variant.metal_type}
//                                   {variant.gold_kt && ` - ${variant.gold_kt}`}
//                                 </div>
//                                 <div className="grid grid-cols-2 md:grid-cols-4 gap-2 text-xs text-gray-600">
//                                   <div>
//                                     <strong>SKU:</strong> {variant.sku_no}
//                                   </div>
//                                   {variant.price && (
//                                     <div>
//                                       <strong>Price:</strong> ₹{variant.price}
//                                     </div>
//                                   )}
//                                   {variant.stock_qty && (
//                                     <div>
//                                       <strong>Stock:</strong>{" "}
//                                       {variant.stock_qty}
//                                     </div>
//                                   )}
//                                   {variant.gold_weight && (
//                                     <div>
//                                       <strong>Weight:</strong>{" "}
//                                       {variant.gold_weight}g
//                                     </div>
//                                   )}
//                                   {variant.diamond_ct && (
//                                     <div>
//                                       <strong>Diamond:</strong>{" "}
//                                       {variant.diamond_ct}ct
//                                     </div>
//                                   )}
//                                   {variant.ring_size && (
//                                     <div>
//                                       <strong>Size:</strong> {variant.ring_size}
//                                     </div>
//                                   )}
//                                 </div>
//                               </div>
//                               <div className="flex items-center gap-2 ml-4">
//                                 <MdImage className="text-gray-400" />
//                                 <span className="text-xs font-medium">
//                                   {variantImages.length} images
//                                 </span>
//                               </div>
//                             </div>
//                           </div>
//                         );
//                       })}
//                     </div>
//                   </div>

//                   <div className="flex items-center gap-2 ml-4">
//                     <MdCheckCircle
//                       className={`text-2xl ${
//                         totalImages > 0 ? "text-green-500" : "text-gray-300"
//                       }`}
//                     />
//                     <span className="text-sm font-medium">
//                       {totalImages} total
//                     </span>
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
//           <div className="text-2xl font-bold text-blue-900">
//             {groupedData.length}
//           </div>
//           <div className="text-sm text-blue-700">Total Products</div>
//         </div>
//         <div className="bg-green-50 border border-green-200 rounded-lg p-4">
//           <div className="text-2xl font-bold text-green-900">
//             {groupedData.reduce(
//               (sum, product) => sum + getTotalImages(product),
//               0
//             )}
//           </div>
//           <div className="text-sm text-green-700">Total Images</div>
//         </div>
//         <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
//           <div className="text-2xl font-bold text-purple-900">
//             {groupedData.reduce((sum, p) => sum + p.variants.length, 0)}
//           </div>
//           <div className="text-sm text-purple-700">Total Variants</div>
//         </div>
//       </div>

//       {/* Submit buttons */}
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
//             : `Submit All (${groupedData.length} products)`}
//         </button>
//       </div>
//     </div>
//   );
// };

// export default BulkStep3;

import { useState, useEffect } from "react";
import { MdCheckCircle, MdImage } from "react-icons/md";

// Define TypeScript interfaces for data structures
interface ProductVariant {
  variantId: string;
  sku_no: string;
  metal_type: string;
  gold_kt: string;
  gold_weight: number;
  height_mm: number;
  width_mm: number;
  length_mm: number;
  chain_length_inch: number;
  ring_size: string;
  diamond_ct: number;
  diamond_count: number;
  diamond_quality: string;
  diamond_color: string;
  price: number;
  stock_qty: number;
}

interface Product {
  id: string;
  product_no: string;
  name: string;
  description: string;
  category: string;
  subcategory: string;
  base_price: number;
  status: string;
  variants: ProductVariant[];
}

interface BulkStep3Props {
  csvData: any[];
  productImages: { [key: string]: { [key: string]: File[] } };
  setCurrentStep: (step: number) => void;
}

interface ApiResponse {
  success: boolean;
  data?: any[];
  message?: string;
  duplicates?: {
    products?: string[];
    skus?: string[];
  };
}

const BulkStep3 = ({
  csvData,
  productImages,
  setCurrentStep,
}: BulkStep3Props) => {
  const [loading, setLoading] = useState(false);
  const [groupedData, setGroupedData] = useState<Product[]>([]);
  const API_URL = import.meta.env.VITE_API_URL_API;

  // Group CSV data by product_no
  useEffect(() => {
    const grouped: { [key: string]: Product } = {};

    csvData.forEach((row, index) => {
      if (!grouped[row.product_no]) {
        grouped[row.product_no] = {
          id: row.product_no,
          product_no: row.product_no,
          name: row.name,
          description: row.description || "",
          category: row.category,
          subcategory: row.subcategory || "",
          base_price: parseFloat(row.base_price) || 0,
          status: row.status || "active",
          variants: [],
        };
      }

      grouped[row.product_no].variants.push({
        variantId: `${row.product_no}-${index}`,
        sku_no: row.sku_no || "",
        metal_type: row.metal_type || "",
        gold_kt: row.gold_kt || "",
        gold_weight: parseFloat(row.gold_weight) || 0,
        height_mm: parseFloat(row.height_mm) || 0,
        width_mm: parseFloat(row.width_mm) || 0,
        length_mm: parseFloat(row.length_mm) || 0,
        chain_length_inch: parseFloat(row.chain_length_inch) || 0,
        ring_size: row.ring_size || "",
        diamond_ct: parseFloat(row.diamond_ct) || 0,
        diamond_count: parseInt(row.diamond_count) || 0,
        diamond_quality: row.diamond_quality || "",
        diamond_color: row.diamond_color || "",
        price: parseFloat(row.price) || 0,
        stock_qty: parseInt(row.stock_qty) || 0,
      });
    });

    setGroupedData(Object.values(grouped));
  }, [csvData]);

  const handleSubmit = async () => {
    setLoading(true);

    try {
      const formData = new FormData();

      // Prepare products payload
      const productsPayload = groupedData.map((product) => ({
        product_no: product.product_no,
        name: product.name,
        description: product.description,
        category: product.category,
        subcategory: product.subcategory,
        base_price: product.base_price,
        status: product.status,

        // Variants array
        variants: product.variants.map((variant) => ({
          variantId: variant.variantId, // Important for matching images
          sku_no: variant.sku_no,
          metal_type: variant.metal_type,
          gold_kt: variant.gold_kt,
          gold_weight: variant.gold_weight,
          height_mm: variant.height_mm,
          width_mm: variant.width_mm,
          length_mm: variant.length_mm,
          chain_length_inch: variant.chain_length_inch,
          ring_size: variant.ring_size,
          diamond_ct: variant.diamond_ct,
          diamond_count: variant.diamond_count,
          diamond_quality: variant.diamond_quality,
          diamond_color: variant.diamond_color,
          price: variant.price,
          stock_qty: variant.stock_qty,
        })),
      }));

      formData.append("productsData", JSON.stringify(productsPayload));

      // Attach images for each variant
      groupedData.forEach((product) => {
        product.variants.forEach((variant) => {
          const images = productImages[product.id]?.[variant.variantId] || [];

          images.forEach((file) => {
            const fieldName = `image_${variant.variantId}`;
            formData.append(fieldName, file);
          });
        });
      });

      console.log("===== SUBMITTING TO BACKEND =====");
      for (const pair of formData.entries()) {
        console.log(pair[0], typeof pair[1] === "object" ? "File" : pair[1]);
      }

      const response = await fetch(`${API_URL}/products/bulk`, {
        method: "POST",
        body: formData,
      });

      const result: ApiResponse = await response.json();

      if (result.success) {
        alert(`✅ Successfully created ${result.data?.length || 0} products!`);
        // Optional: redirect or reset form
        window.location.reload(); // or navigate to products page
      } else {
        // Handle duplicate error with detailed information
        if (response.status === 409 && result.duplicates) {
          let errorMessage = "❌ Duplicate items detected:\n\n";

          if (result.duplicates.products) {
            errorMessage += "📦 Duplicate Products:\n";
            result.duplicates.products.forEach((p, idx) => {
              errorMessage += `  ${idx + 1}. ${p}\n`;
            });
            errorMessage += "\n";
          }

          if (result.duplicates.skus) {
            errorMessage += "🏷️ Duplicate SKUs:\n";
            result.duplicates.skus.forEach((s, idx) => {
              errorMessage += `  ${idx + 1}. ${s}\n`;
            });
          }

          errorMessage +=
            "\nPlease remove or modify the duplicate items and try again.";
          alert(errorMessage);
        } else {
          alert(`❌ Error: ${result.message || "Unknown error"}`);
        }
      }
    } catch (error) {
      console.error("❌ Upload error:", error);
      alert("Failed to upload products. Check console for details.");
    } finally {
      setLoading(false);
    }
  };

  // Calculate total images across all variants
  const getTotalImages = (product: Product): number => {
    return product.variants.reduce((sum, variant) => {
      const imgs = productImages[product.id]?.[variant.variantId] || [];
      return sum + imgs.length;
    }, 0);
  };

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-xl font-bold text-gray-800 mb-4">
          Step 3: Review & Submit
        </h2>

        <div className="space-y-6">
          {groupedData.map((product, index) => {
            const totalImages = getTotalImages(product);

            return (
              <div
                key={product.id}
                className="border-2 border-gray-200 rounded-lg p-5 bg-gray-50"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <h3 className="font-bold text-gray-800 text-lg mb-2">
                      {index + 1}. {product.name}
                    </h3>

                    <div className="grid grid-cols-2 md:grid-cols-3 gap-2 text-sm text-gray-600 mb-3">
                      <div>
                        <strong>Product No:</strong> {product.product_no}
                      </div>
                      <div>
                        <strong>Category:</strong> {product.category}
                      </div>
                      <div>
                        <strong>Subcategory:</strong>{" "}
                        {product.subcategory || "N/A"}
                      </div>
                      {product.base_price && (
                        <div>
                          <strong>Base Price:</strong> ₹{product.base_price}
                        </div>
                      )}
                      <div>
                        <strong>Status:</strong> {product.status}
                      </div>
                      <div>
                        <strong>Variants:</strong> {product.variants.length}
                      </div>
                    </div>

                    {/* Variants Details */}
                    <div className="mt-3 space-y-2">
                      {product.variants.map((variant, vIdx) => {
                        const variantImages =
                          productImages[product.id]?.[variant.variantId] || [];

                        return (
                          <div
                            key={variant.variantId}
                            className="bg-white p-3 rounded border text-sm"
                          >
                            <div className="flex items-center justify-between">
                              <div className="flex-1">
                                <div className="font-semibold text-gray-800 mb-1">
                                  Variant {vIdx + 1}: {variant.metal_type}
                                  {variant.gold_kt && ` - ${variant.gold_kt}`}
                                </div>
                                <div className="grid grid-cols-2 md:grid-cols-4 gap-2 text-xs text-gray-600">
                                  <div>
                                    <strong>SKU:</strong> {variant.sku_no}
                                  </div>
                                  {variant.price && (
                                    <div>
                                      <strong>Price:</strong> ₹{variant.price}
                                    </div>
                                  )}
                                  {variant.stock_qty && (
                                    <div>
                                      <strong>Stock:</strong>{" "}
                                      {variant.stock_qty}
                                    </div>
                                  )}
                                  {variant.gold_weight && (
                                    <div>
                                      <strong>Weight:</strong>{" "}
                                      {variant.gold_weight}g
                                    </div>
                                  )}
                                  {variant.diamond_ct && (
                                    <div>
                                      <strong>Diamond:</strong>{" "}
                                      {variant.diamond_ct}ct
                                    </div>
                                  )}
                                  {variant.ring_size && (
                                    <div>
                                      <strong>Size:</strong> {variant.ring_size}
                                    </div>
                                  )}
                                </div>
                              </div>
                              <div className="flex items-center gap-2 ml-4">
                                <MdImage className="text-gray-400" />
                                <span className="text-xs font-medium">
                                  {variantImages.length} images
                                </span>
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  <div className="flex items-center gap-2 ml-4">
                    <MdCheckCircle
                      className={`text-2xl ${
                        totalImages > 0 ? "text-green-500" : "text-gray-300"
                      }`}
                    />
                    <span className="text-sm font-medium">
                      {totalImages} total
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
          <div className="text-sm text-blue-700">Total Products</div>
        </div>
        <div className="bg-green-50 border border-green-200 rounded-lg p-4">
          <div className="text-2xl font-bold text-green-900">
            {groupedData.reduce(
              (sum, product) => sum + getTotalImages(product),
              0
            )}
          </div>
          <div className="text-sm text-green-700">Total Images</div>
        </div>
        <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
          <div className="text-2xl font-bold text-purple-900">
            {groupedData.reduce((sum, p) => sum + p.variants.length, 0)}
          </div>
          <div className="text-sm text-purple-700">Total Variants</div>
        </div>
      </div>

      {/* Submit buttons */}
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
          className="flex items-center gap-2 px-8 py-3 bg-gradient-to-r from-[#d4af37] to-[#f4e5c3] text-[#1a2332] font-semibold rounded-lg hover:from-[#c49b2d] hover:to-[#d4af37] transition-all shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <MdCheckCircle size={20} />
          {loading
            ? "Submitting..."
            : `Submit All (${groupedData.length} products)`}
        </button>
      </div>
    </div>
  );
};

export default BulkStep3;
