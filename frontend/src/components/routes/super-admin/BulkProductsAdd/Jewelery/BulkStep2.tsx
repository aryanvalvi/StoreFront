import { useState, useEffect } from "react";
import { MdClose, MdImage, MdWarning } from "react-icons/md";

const BulkStep2 = ({
  csvData,
  setCsvData,
  productImages,
  setProductImages,
  setCurrentStep,
}: any) => {
  const [groupedData, setGroupedData] = useState<any[]>([]);
  const [dataIssues, setDataIssues] = useState<string[]>([]);

  // GROUP CSV BY product_no with validation and logging
  useEffect(() => {
    console.log("=== CSV DATA RECEIVED ===");
    console.log("Total rows:", csvData.length);

    const grouped: any = {};
    const issues: string[] = [];

    csvData.forEach((row: any, index: number) => {
      console.log(`\n--- Row ${index + 1} ---`);
      console.log("product_no:", row.product_no);
      console.log("sku_no:", row.sku_no);
      console.log("name:", row.name);
      console.log("metal_type:", row.metal_type);
      console.log("price:", row.price, "| type:", typeof row.price);
      console.log("stock_qty:", row.stock_qty);
      console.log("status:", row.status);
      console.log("Full row data:", row);

      // Validate price
      if (row.price && isNaN(Number(row.price))) {
        const issue = `Row ${index + 1} (${row.product_no}): Invalid price "${
          row.price
        }"`;
        console.warn("⚠️", issue);
        issues.push(issue);
      }

      // Validate product_no exists
      if (!row.product_no) {
        const issue = `Row ${index + 1}: Missing product_no`;
        console.error("❌", issue);
        issues.push(issue);
        return;
      }

      if (!grouped[row.product_no]) {
        grouped[row.product_no] = {
          id: row.product_no,
          product_no: row.product_no,
          name: row.name || "Unnamed Product",
          description: row.description || "",
          category: row.category || "",
          subcategory: row.subcategory || "",
          base_price: row.base_price || "",
          variants: [],
        };
      }

      // Create variant with validated data
      const variant = {
        variantId: `${row.product_no}-${index}`,
        sku_no: row.sku_no || "",
        metal_type: row.metal_type || "",
        gold_kt: row.gold_kt || "",
        gold_weight: row.gold_weight || "",
        height_mm: row.height_mm || "",
        width_mm: row.width_mm || "",
        length_mm: row.length_mm || "",
        chain_length_inch: row.chain_length_inch || "",
        ring_size: row.ring_size || "",
        diamond_ct: row.diamond_ct || "",
        diamond_count: row.diamond_count || "",
        diamond_quality: row.diamond_quality || "",
        diamond_color: row.diamond_color || "",
        price: row.price || "",
        stock_qty: row.stock_qty || "",
        status: row.status || "",
      };

      console.log("Created variant:", variant);
      grouped[row.product_no].variants.push(variant);
    });

    const groupedArray = Object.values(grouped);
    console.log("\n=== GROUPED DATA ===");
    console.log("Total products:", groupedArray.length);
    groupedArray.forEach((product: any, i) => {
      console.log(`\nProduct ${i + 1}:`, product.name);
      console.log("  Variants:", product.variants.length);
      product.variants.forEach((v: any, vi: number) => {
        console.log(`  Variant ${vi + 1}:`, {
          sku: v.sku_no,
          metal: v.metal_type,
          price: v.price,
          stock: v.stock_qty,
        });
      });
    });

    setGroupedData(groupedArray);
    setDataIssues(issues);
  }, [csvData]);

  // Image upload - maintains exact selection order
  const handleImageUpload = (productId: string, variantId: string, e: any) => {
    const files: File[] = e.target.files ? Array.from(e.target.files) : [];
    if (files.length === 0) return;

    console.log(
      `Uploading images for ${productId} - ${variantId}:`,
      files.length
    );

    const current = productImages[productId]?.[variantId] || [];

    const spaceLeft = 4 - current.length;
    if (spaceLeft <= 0) {
      alert("Maximum 4 images allowed per variant.");
      return;
    }

    const accepted = files.slice(0, spaceLeft);
    console.log(
      `Accepted ${accepted.length} images (space left: ${spaceLeft})`
    );

    setProductImages((prev: any) => ({
      ...prev,
      [productId]: {
        ...(prev[productId] || {}),
        [variantId]: [...current, ...accepted],
      },
    }));

    e.target.value = "";
  };

  // Remove image
  const removeImage = (
    productId: string,
    variantId: string,
    imgIndex: number
  ) => {
    console.log(`Removing image ${imgIndex} from ${productId}-${variantId}`);

    setProductImages((prev: any) => {
      const bucket = prev[productId] || {};
      const imgs = bucket[variantId] || [];

      return {
        ...prev,
        [productId]: {
          ...bucket,
          [variantId]: imgs.filter((_: any, i: number) => i !== imgIndex),
        },
      };
    });
  };

  // Reorder images
  const reorderImages = (
    productId: string,
    variantId: string,
    fromIndex: number,
    toIndex: number
  ) => {
    console.log(
      `Reordering image from ${fromIndex} to ${toIndex} for ${productId}-${variantId}`
    );

    setProductImages((prev: any) => {
      const bucket = prev[productId] || {};
      const imgs = [...(bucket[variantId] || [])];

      const [movedItem] = imgs.splice(fromIndex, 1);
      imgs.splice(toIndex, 0, movedItem);

      return {
        ...prev,
        [productId]: {
          ...bucket,
          [variantId]: imgs,
        },
      };
    });
  };

  // Check if user can continue
  const canProceed = () => {
    const allHaveImages = groupedData.every((product) =>
      product.variants.every((v: any) => {
        const imgs = productImages[product.id]?.[v.variantId] || [];
        return imgs.length > 0;
      })
    );

    console.log("Can proceed:", allHaveImages);
    return allHaveImages;
  };

  return (
    <div className="space-y-6">
      {/* Data Issues Warning */}
      {dataIssues.length > 0 && (
        <div className="bg-red-50 border-l-4 border-red-400 p-4 rounded">
          <div className="flex items-start">
            <MdWarning
              className="text-red-400 mt-0.5 mr-2 flex-shrink-0"
              size={20}
            />
            <div>
              <h3 className="text-sm font-bold text-red-800 mb-2">
                Data Validation Issues Found:
              </h3>
              <ul className="text-sm text-red-700 space-y-1">
                {dataIssues.map((issue, i) => (
                  <li key={i}>• {issue}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}

      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-xl font-bold text-gray-800 mb-4">
          Step 2: Upload Images for Each Product Variant
        </h2>
        <p className="text-gray-600 mb-6">
          Variants are automatically detected from CSV rows with the same
          product_no. Check console (F12) for detailed logs.
        </p>

        {groupedData.length === 0 && (
          <div className="text-center py-8 text-gray-500">
            No products found. Please go back and upload a valid CSV file.
          </div>
        )}

        {groupedData.map((product: any, index: number) => (
          <div
            key={product.id}
            className="mb-8 border-2 border-gray-200 rounded-lg p-6 bg-gray-50"
          >
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-lg font-bold text-gray-800">
                  {index + 1}. {product.name}
                </h3>
                <p className="text-sm text-gray-600">
                  Product No: {product.product_no}
                </p>
                <p className="text-xs text-gray-500 mt-1">
                  {product.category}
                  {product.subcategory && ` • ${product.subcategory}`}
                </p>
                {product.base_price && (
                  <p className="text-xs text-gray-500">
                    Base Price: ₹{product.base_price}
                  </p>
                )}
              </div>
              <span className="px-3 py-1 bg-[#d4af37] text-white rounded-full text-sm font-medium">
                {product.variants.length} Variant
                {product.variants.length !== 1 ? "s" : ""}
              </span>
            </div>

            {/* VARIANTS */}
            <div className="space-y-4">
              {product.variants.map((variant: any, vIndex: number) => {
                const hasInvalidPrice =
                  variant.price && isNaN(Number(variant.price));

                return (
                  <div
                    key={variant.variantId}
                    className={`bg-white rounded-lg p-5 border shadow-sm ${
                      hasInvalidPrice ? "border-red-300" : ""
                    }`}
                  >
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-gradient-to-r from-[#d4af37] to-[#f4e5c3] flex items-center justify-center text-white font-bold">
                          {vIndex + 1}
                        </div>
                        <div>
                          <h4 className="font-semibold text-gray-800 text-lg">
                            {variant.metal_type || "No Metal Type"}
                            {variant.gold_kt && ` - ${variant.gold_kt}`}
                          </h4>
                          <p className="text-xs text-gray-500">
                            SKU: {variant.sku_no || "N/A"}
                          </p>
                        </div>
                      </div>

                      <span className="text-xs text-gray-500 bg-gray-100 px-3 py-1 rounded-full">
                        {productImages[product.id]?.[variant.variantId]
                          ?.length || 0}
                        /4 images
                      </span>
                    </div>

                    {/* Invalid Price Warning */}
                    {hasInvalidPrice && (
                      <div className="mb-3 p-2 bg-red-50 border border-red-200 rounded text-xs text-red-700">
                        <MdWarning className="inline mr-1" />
                        Invalid price value: "{variant.price}" (should be a
                        number)
                      </div>
                    )}

                    {/* Variant Details Grid */}
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mb-4 text-sm">
                      <div
                        className={`bg-gray-50 p-2 rounded ${
                          hasInvalidPrice ? "bg-red-50" : ""
                        }`}
                      >
                        <span className="text-gray-600">Price: </span>
                        <span
                          className={`font-semibold ${
                            hasInvalidPrice ? "text-red-600" : ""
                          }`}
                        >
                          {variant.price ? `₹${variant.price}` : "N/A"}
                        </span>
                      </div>

                      {variant.stock_qty && (
                        <div className="bg-gray-50 p-2 rounded">
                          <span className="text-gray-600">Stock: </span>
                          <span className="font-semibold">
                            {variant.stock_qty}
                          </span>
                        </div>
                      )}

                      {variant.gold_weight && (
                        <div className="bg-gray-50 p-2 rounded">
                          <span className="text-gray-600">Weight: </span>
                          <span className="font-semibold">
                            {variant.gold_weight}g
                          </span>
                        </div>
                      )}

                      {variant.diamond_ct && (
                        <div className="bg-gray-50 p-2 rounded">
                          <span className="text-gray-600">Diamond: </span>
                          <span className="font-semibold">
                            {variant.diamond_ct}ct
                          </span>
                        </div>
                      )}

                      {variant.ring_size && (
                        <div className="bg-gray-50 p-2 rounded">
                          <span className="text-gray-600">Ring Size: </span>
                          <span className="font-semibold">
                            {variant.ring_size}
                          </span>
                        </div>
                      )}

                      {variant.status && (
                        <div className="bg-gray-50 p-2 rounded">
                          <span className="text-gray-600">Status: </span>
                          <span className="font-semibold">
                            {variant.status}
                          </span>
                        </div>
                      )}
                    </div>

                    {/* IMAGE UPLOAD */}
                    <div>
                      <label className="block text-sm font-medium mb-2">
                        Product Images <span className="text-red-500">*</span>
                      </label>

                      {(!productImages[product.id]?.[variant.variantId] ||
                        productImages[product.id][variant.variantId].length <
                          4) && (
                        <label className="flex items-center justify-center w-full px-4 py-6 border-2 border-dashed rounded-lg cursor-pointer hover:border-[#d4af37] transition-colors">
                          <div className="text-center">
                            <MdImage className="mx-auto text-4xl text-gray-400 mb-2" />
                            <span className="text-sm text-gray-600 font-medium">
                              Click to upload images for{" "}
                              {variant.metal_type || "this variant"}
                            </span>
                            <p className="text-xs text-gray-500 mt-1">
                              {4 -
                                (productImages[product.id]?.[variant.variantId]
                                  ?.length || 0)}{" "}
                              slots remaining
                            </p>
                          </div>
                          <input
                            type="file"
                            multiple
                            accept="image/*"
                            onChange={(e) =>
                              handleImageUpload(
                                product.id,
                                variant.variantId,
                                e
                              )
                            }
                            className="hidden"
                          />
                        </label>
                      )}

                      {/* PREVIEW */}
                      {productImages[product.id]?.[variant.variantId]?.length >
                        0 && (
                        <div className="grid grid-cols-4 gap-3 mt-3">
                          {productImages[product.id][variant.variantId].map(
                            (file: File, imgIndex: number) => (
                              <div
                                key={imgIndex}
                                className="relative group aspect-square"
                              >
                                <img
                                  src={URL.createObjectURL(file)}
                                  alt={`${variant.metal_type} ${imgIndex + 1}`}
                                  className="w-full h-full object-cover rounded-lg border"
                                />
                                {/* Order Badge */}
                                <div className="absolute top-1 left-1 bg-[#d4af37] text-white text-xs font-bold w-6 h-6 rounded-full flex items-center justify-center shadow-md">
                                  {imgIndex + 1}
                                </div>
                                {/* Remove Button */}
                                <button
                                  type="button"
                                  onClick={() =>
                                    removeImage(
                                      product.id,
                                      variant.variantId,
                                      imgIndex
                                    )
                                  }
                                  className="absolute top-1 right-1 bg-red-500 text-white p-1.5 rounded-full opacity-0 group-hover:opacity-100 transition-opacity hover:bg-red-600"
                                  title="Remove image"
                                >
                                  <MdClose size={16} />
                                </button>
                                {/* Reorder Controls */}
                                {imgIndex > 0 && (
                                  <button
                                    type="button"
                                    onClick={() =>
                                      reorderImages(
                                        product.id,
                                        variant.variantId,
                                        imgIndex,
                                        imgIndex - 1
                                      )
                                    }
                                    className="absolute bottom-1 left-1 bg-blue-500 text-white px-2 py-1 rounded text-xs opacity-0 group-hover:opacity-100 transition-opacity hover:bg-blue-600"
                                    title="Move left"
                                  >
                                    ←
                                  </button>
                                )}
                                {imgIndex <
                                  productImages[product.id][variant.variantId]
                                    .length -
                                    1 && (
                                  <button
                                    type="button"
                                    onClick={() =>
                                      reorderImages(
                                        product.id,
                                        variant.variantId,
                                        imgIndex,
                                        imgIndex + 1
                                      )
                                    }
                                    className="absolute bottom-1 right-1 bg-blue-500 text-white px-2 py-1 rounded text-xs opacity-0 group-hover:opacity-100 transition-opacity hover:bg-blue-600"
                                    title="Move right"
                                  >
                                    →
                                  </button>
                                )}
                              </div>
                            )
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      {/* Warning */}
      {!canProceed() && groupedData.length > 0 && (
        <div className="bg-orange-50 border-l-4 border-orange-400 p-4 rounded">
          <p className="text-sm text-orange-700 font-medium">
            ⚠️ Please upload at least one image for ALL variants before
            continuing.
          </p>
        </div>
      )}

      {/* Navigation */}
      <div className="flex gap-4">
        <button
          onClick={() => setCurrentStep(1)}
          className="px-6 py-3 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors font-medium"
        >
          ← Back
        </button>

        <button
          onClick={() => {
            if (!canProceed()) {
              alert("Please upload images for all variants.");
              return;
            }
            console.log("Proceeding to Step 3");
            console.log("Final product images:", productImages);
            setCurrentStep(3);
          }}
          className={`px-6 py-3 rounded-lg font-semibold transition-all ${
            canProceed()
              ? "bg-[#d4af37] text-white hover:bg-[#c49b2d]"
              : "bg-gray-300 text-gray-500 cursor-not-allowed"
          }`}
          disabled={!canProceed()}
        >
          Continue to Review →
        </button>
      </div>
    </div>
  );
};

export default BulkStep2;
