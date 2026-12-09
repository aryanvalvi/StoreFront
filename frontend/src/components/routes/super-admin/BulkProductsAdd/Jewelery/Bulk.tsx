import React, { useState } from "react";
import {
  MdUpload,
  MdClose,
  MdDownload,
  MdCheckCircle,
  MdImage,
} from "react-icons/md";

const BulkProductUpload = () => {
  const [csvData, setCsvData] = useState<{ [key: string]: any }[]>([]);
  const [currentStep, setCurrentStep] = useState(1); // 1: Upload CSV, 2: Add Images, 3: Review
  const [productImages, setProductImages] = useState<{
    [key: string]: { [key: string]: any[] };
  }>({});
  const [newColorInputs, setNewColorInputs] = useState<{
    [key: string]: string;
  }>({}); // temp inputs per product

  const availableColors = ["Yellow Gold", "Rose Gold", "White Gold"];

  const generateSampleCSV = () => {
    const headers = [
      "sku",
      "name",
      "description",
      "category",
      "subcategory",
      "metal_type",
      "purity",
      "material_color",
      "weight",
      "stock_qty",
      "status",
      "pendant_height",
      "pendant_width",
      "chain_length",
      "ring_size",
      "earring_weight",
      "bangle_size",
      "price",
      "original_price",
      "show_price_cut",
    ];

    // const sampleData = [
    //   [
    //     "SKU001",
    //     "Gold Chain Necklace",
    //     "Beautiful 22K gold chain with intricate design",
    //     "Necklaces",
    //     "Chains",
    //     "Gold",
    //     "22K",
    //     "Yellow Gold",
    //     "15.5",
    //     "5",
    //     "active",
    //     "",
    //     "",
    //     "18",
    //     "",
    //     "",
    //     "",
    //     "95000",
    //     "105000",
    //     "true",
    //   ],
    //   [
    //     "SKU002",
    //     "Diamond Stud Earrings",
    //     "Elegant diamond stud earrings in 18K gold",
    //     "Earrings",
    //     "Studs",
    //     "Gold",
    //     "18K",
    //     "White Gold",
    //     "3.2",
    //     "10",
    //     "active",
    //     "",
    //     "",
    //     "",
    //     "",
    //     "1.6",
    //     "",
    //     "45000",
    //     "50000",
    //     "false",
    //   ],
    //   [
    //     "SKU003",
    //     "Traditional Gold Ring",
    //     "Classic gold ring with stone setting",
    //     "Rings",
    //     "Fashion Rings",
    //     "Gold",
    //     "24K",
    //     "Yellow Gold",
    //     "8.5",
    //     "8",
    //     "active",
    //     "",
    //     "",
    //     "",
    //     "6;7;8",
    //     "",
    //     "",
    //     "65000",
    //     "75000",
    //     "true",
    //   ],
    // ];

    const sampleData = [
      [
        "SKU001",
        "Bridal Ring 01",
        "Elegant bridal ring with premium finish",
        "Rings",
        "Bridal",
        "Gold",
        "18K",
        "Yellow Gold",
        "7.5",
        "12",
        "active",
        "",
        "",
        "",
        "6;7;8",
        "",
        "",
        "95000",
        "105000",
        "true",
      ],
      [
        "SKU002",
        "Bridal Ring 02",
        "Premium handcrafted bridal ring",
        "Rings",
        "Bridal",
        "Gold",
        "22K",
        "Rose Gold",
        "8.1",
        "10",
        "active",
        "",
        "",
        "",
        "7;8",
        "",
        "",
        "88000",
        "99000",
        "true",
      ],
      [
        "SKU003",
        "Cocktail Ring",
        "Bold cocktail ring with modern stonework",
        "Rings",
        "Cocktail",
        "Gold",
        "18K",
        "White Gold",
        "9.3",
        "15",
        "active",
        "",
        "",
        "",
        "6;7;8;9",
        "",
        "",
        "72000",
        "84000",
        "false",
      ],
      [
        "SKU004",
        "Heart Pendant 02",
        "Romantic heart-shaped pendant",
        "Pendants",
        "Heart",
        "Gold",
        "22K",
        "Yellow Gold",
        "4.2",
        "20",
        "active",
        "22",
        "16",
        "",
        "",
        "",
        "",
        "35000",
        "40000",
        "false",
      ],
      [
        "SKU005",
        "Half Necklace",
        "Designer half-necklace with intricate links",
        "Necklaces",
        "Half Necklace",
        "Gold",
        "22K",
        "Yellow Gold",
        "22.5",
        "8",
        "active",
        "",
        "",
        "18",
        "",
        "",
        "",
        "125000",
        "135000",
        "true",
      ],
      [
        "SKU006",
        "Ring (New Folder 2)",
        "Stylish ring with detailed craftsmanship",
        "Rings",
        "Fashion Rings",
        "Gold",
        "18K",
        "Yellow Gold",
        "6.8",
        "10",
        "active",
        "",
        "",
        "",
        "6;7",
        "",
        "",
        "62000",
        "72000",
        "false",
      ],
      [
        "SKU007",
        "Ring (New Folder 3)",
        "Classic ring with smooth finish",
        "Rings",
        "Classic",
        "Gold",
        "22K",
        "Yellow Gold",
        "7.2",
        "14",
        "active",
        "",
        "",
        "",
        "7;8;9",
        "",
        "",
        "68000",
        "75000",
        "false",
      ],
      [
        "SKU008",
        "Ring (New Folder 4)",
        "Premium handcrafted gold ring",
        "Rings",
        "Fashion Rings",
        "Gold",
        "18K",
        "Rose Gold",
        "6.9",
        "9",
        "active",
        "",
        "",
        "",
        "6;7",
        "",
        "",
        "64000",
        "70000",
        "true",
      ],
      [
        "SKU009",
        "Oval Bracelet 01",
        "Elegant oval bracelet design",
        "Bracelets",
        "Oval",
        "Gold",
        "22K",
        "Yellow Gold",
        "14.5",
        "6",
        "active",
        "",
        "",
        "",
        "",
        "",
        "2.4",
        "88000",
        "95000",
        "true",
      ],
      [
        "SKU010",
        "Pendant With Loop 01",
        "Gold pendant with elegant loop design",
        "Pendants",
        "Loop",
        "Gold",
        "18K",
        "Yellow Gold",
        "5.1",
        "20",
        "active",
        "24",
        "14",
        "",
        "",
        "",
        "",
        "30000",
        "36000",
        "false",
      ],
      [
        "SKU011",
        "Solitaire Ring 02",
        "Luxurious solitaire ring with premium polish",
        "Rings",
        "Solitaire",
        "Gold",
        "18K",
        "White Gold",
        "7.9",
        "12",
        "active",
        "",
        "",
        "",
        "7;8",
        "",
        "",
        "78000",
        "90000",
        "true",
      ],
      [
        "SKU012",
        "Solitaire Ring",
        "Elegant solitaire ring with stunning clarity",
        "Rings",
        "Solitaire",
        "Gold",
        "22K",
        "Yellow Gold",
        "8.2",
        "14",
        "active",
        "",
        "",
        "",
        "6;7;8",
        "",
        "",
        "82000",
        "92000",
        "false",
      ],
      [
        "SKU013",
        "Stud Earring 01",
        "Beautiful gold stud earrings",
        "Earrings",
        "Studs",
        "Gold",
        "18K",
        "Yellow Gold",
        "3.4",
        "25",
        "active",
        "",
        "",
        "",
        "",
        "1.7",
        "",
        "28000",
        "32000",
        "false",
      ],
      [
        "SKU014",
        "Vani Ring",
        "Designer vani ring with a modern touch",
        "Rings",
        "Designer",
        "Gold",
        "18K",
        "Rose Gold",
        "6.3",
        "10",
        "active",
        "",
        "",
        "",
        "6;7",
        "",
        "",
        "60000",
        "68000",
        "true",
      ],
    ];

    const csvContent = [
      headers.join(","),
      ...sampleData.map((row) => row.join(",")),
    ].join("\n");

    const blob = new Blob([csvContent], { type: "text/csv" });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "jewellery_bulk_upload_template.csv";
    a.click();
    window.URL.revokeObjectURL(url);
  };

  // Parse CSV file (simple split, but robust color splitting)
  const handleCSVUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      // event.target.result can be string | ArrayBuffer | null
      const result = event.target?.result;
      if (typeof result !== "string") return;
      const text = result;
      const lines = text.split(/\r?\n/).filter((l) => l.trim() !== "");
      if (lines.length === 0) return;

      const headers = lines[0].split(",").map((h) => h.trim().toLowerCase());
      const data = [];

      for (let i = 1; i < lines.length; i++) {
        const line = lines[i];
        // naive split by comma but keep it simple; users should avoid commas inside fields
        const values = line.split(",").map((v) => v.trim());
        const product: { [key: string]: any } = {};

        headers.forEach((header, index) => {
          product[header] = values[index] || "";
        });

        // Parse available_colors into array (accepts semicolon or comma separators)
        if (product.available_colors) {
          product.available_colors = String(product.available_colors)
            .split(/[;,]/)
            .map((c) => c.trim())
            .filter((c) => c);
        } else {
          product.available_colors = [];
        }

        product.id = `product_${i}`;
        data.push(product);
      }

      setCsvData(data);
      setCurrentStep(2);

      // Initialize image storage for each product
      const imageStorage: { [key: string]: { [key: string]: any[] } } = {};
      data.forEach((product) => {
        imageStorage[product.id] = {};
        product.available_colors.forEach((color: string) => {
          imageStorage[product.id][color] = [];
        });
      });
      setProductImages(imageStorage);
    };

    reader.readAsText(file);
  };

  // Add a new color variant to a product (UI can add colors manually)
  const addColorToProduct = (productId: any, colorName: any) => {
    const color = String(colorName || "").trim();
    if (!color) {
      alert("Enter a color name.");
      return;
    }

    setCsvData((prev) =>
      prev.map((p) =>
        p.id === productId
          ? {
              ...p,
              available_colors: Array.from(
                new Set([...(p.available_colors || []), color])
              ),
            }
          : p
      )
    );

    setProductImages((prev) => ({
      ...prev,
      [productId]: {
        ...(prev[productId] || {}),
        [color]: [],
      },
    }));

    setNewColorInputs((prev) => ({ ...prev, [productId]: "" }));
  };

  // Remove a color variant and its images
  const removeColorFromProduct = (productId: any, color: any) => {
    if (!confirm(`Remove color "${color}" and its uploaded images?`)) return;

    setCsvData((prev) =>
      prev.map((p) =>
        p.id === productId
          ? {
              ...p,
              available_colors: (p.available_colors || []).filter(
                (c: any) => c !== color
              ),
            }
          : p
      )
    );

    setProductImages((prev) => {
      const copy = { ...(prev || {}) };
      if (copy[productId]) {
        delete copy[productId][color];
      }
      return copy;
    });
  };

  // Handle image upload for specific product and color (max 4 images per color)
  const handleImageUpload = (
    productId: any,
    color: any,
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const files: File[] = e.target.files ? Array.from(e.target.files) : [];
    if (files.length === 0) return;

    setProductImages((prev) => {
      const productBucket = prev[productId] || {};
      const currentList = productBucket[color] || [];
      const spaceLeft = 4 - currentList.length;
      if (spaceLeft <= 0) {
        alert("Maximum 4 images allowed per color.");
        return prev;
      }

      const acceptedFiles = files.slice(0, spaceLeft);
      if (files.length > spaceLeft) {
        alert(`Only ${spaceLeft} more image(s) were accepted for ${color}.`);
      }

      const newImages = acceptedFiles.map((file: File) => ({
        file,
        preview: URL.createObjectURL(file),
      }));

      return {
        ...prev,
        [productId]: {
          ...productBucket,
          [color]: [...currentList, ...newImages],
        },
      };
    });
  };

  // Remove image
  const removeImage = (productId: any, color: any, imageIndex: any) => {
    setProductImages((prev) => ({
      ...prev,
      [productId]: {
        ...prev[productId],
        [color]: prev[productId][color].filter((_, i) => i !== imageIndex),
      },
    }));
  };

  // Submit all products
  const handleBulkSubmit = () => {
    // Basic validation: ensure each color has at least 1 image (optional)
    const missingImages = csvData.filter((p) =>
      (p.available_colors || []).some(
        (c: any) => (productImages[p.id]?.[c]?.length || 0) === 0
      )
    );
    if (missingImages.length > 0) {
      if (
        !confirm(
          `Some color variants don't have images. Continue submit anyway? (${missingImages.length} products affected)`
        )
      ) {
        return;
      }
    }

    const finalData = csvData.map((product) => ({
      ...product,
      images: productImages[product.id] || {},
    }));

    console.log("Bulk Product Data:", finalData);
    alert(`Successfully added ${finalData.length} products!`);
  };

  return (
    <div className="ml-64 p-8 bg-gray-50 min-h-screen">
      <div className="mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-800">
            Bulk Product Upload
          </h1>
          <p className="text-gray-600 mt-2">
            Upload multiple jewellery products using CSV file
          </p>
        </div>

        {/* Progress Steps */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center ${
                  currentStep >= 1
                    ? "bg-[#d4af37] text-white"
                    : "bg-gray-200 text-gray-500"
                }`}
              >
                1
              </div>
              <span className="font-medium">Upload CSV</span>
            </div>

            <div className="flex-1 h-1 bg-gray-200 mx-4">
              <div
                className={`h-full ${
                  currentStep >= 2 ? "bg-[#d4af37]" : "bg-gray-200"
                }`}
                style={{ width: currentStep >= 2 ? "100%" : "0%" }}
              />
            </div>

            <div className="flex items-center space-x-2">
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center ${
                  currentStep >= 2
                    ? "bg-[#d4af37] text-white"
                    : "bg-gray-200 text-gray-500"
                }`}
              >
                2
              </div>
              <span className="font-medium">Add Images</span>
            </div>

            <div className="flex-1 h-1 bg-gray-200 mx-4">
              <div
                className={`h-full ${
                  currentStep >= 3 ? "bg-[#d4af37]" : "bg-gray-200"
                }`}
                style={{ width: currentStep >= 3 ? "100%" : "0%" }}
              />
            </div>

            <div className="flex items-center space-x-2">
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center ${
                  currentStep >= 3
                    ? "bg-[#d4af37] text-white"
                    : "bg-gray-200 text-gray-500"
                }`}
              >
                3
              </div>
              <span className="font-medium">Review & Submit</span>
            </div>
          </div>
        </div>

        {/* Step 1: CSV Upload */}
        {currentStep === 1 && (
          <div className="space-y-6">
            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-xl font-bold text-gray-800 mb-4">
                Step 1: Download Template & Upload CSV
              </h2>

              <div className="mb-6">
                <button
                  onClick={generateSampleCSV}
                  className="flex items-center gap-2 px-6 py-3 bg-[#0E333D] text-white rounded-lg hover:bg-[#155162] transition-colors"
                >
                  <MdDownload size={20} />
                  Download CSV Template
                </button>

                <p className="text-sm text-gray-600 mt-2">
                  Download the template, fill in your product details, and
                  upload it back. Use semicolon (;) to separate multiple colors.
                </p>
              </div>

              <div className="border-t pt-6">
                <label className="flex flex-col items-center justify-center w-full px-4 py-12 border-2 border-dashed border-gray-300 rounded-lg cursor-pointer hover:border-[#d4af37] hover:bg-[#f4e5c3]/5 transition-all">
                  <MdUpload className="text-6xl text-gray-400 mb-4" />
                  <span className="text-lg font-medium text-gray-700 mb-2">
                    Upload Filled CSV File
                  </span>
                  <span className="text-sm text-gray-500">
                    Click to browse or drag and drop your CSV file
                  </span>
                  <input
                    type="file"
                    accept=".csv"
                    onChange={handleCSVUpload}
                    className="hidden"
                  />
                </label>
              </div>
            </div>

            {/* CSV Format Guide */}
            <div className="bg-blue-50 rounded-lg p-6">
              <h3 className="font-bold text-blue-900 mb-2">
                CSV Format Guide:
              </h3>
              <ul className="text-sm text-blue-800 space-y-1">
                <li>• Use commas (,) to separate columns</li>
                <li>
                  • Use semicolons (;) or commas (,) to separate multiple
                  available colors
                </li>
                <li>• For show_price_cut: use "true" or "false"</li>
                <li>• Leave optional fields empty if not applicable</li>
                <li>
                  • Available colors examples: Yellow Gold;Rose Gold;White Gold
                </li>
              </ul>
            </div>
          </div>
        )}

        {/* Step 2: Add Images */}
        {currentStep === 2 && (
          <div className="space-y-6">
            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-xl font-bold text-gray-800 mb-4">
                Step 2: Upload Product Images
              </h2>
              <p className="text-gray-600 mb-6">
                Uploaded {csvData.length} products. Add up to 4 images for each
                color variant.
              </p>

              {csvData.map((product, productIndex) => (
                <div
                  key={product.id}
                  className="mb-8 border-2 border-gray-200 rounded-lg p-6 bg-gray-50"
                >
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <h3 className="text-lg font-bold text-gray-800">
                        {productIndex + 1}. {product.name}
                      </h3>
                      <p className="text-sm text-gray-600">
                        SKU: {product.sku}
                      </p>
                      <p className="text-xs text-gray-500 mt-1">
                        {product.category} • {product.metal_type} •{" "}
                        {product.purity}
                      </p>
                    </div>
                    <span className="px-3 py-1 bg-neutral-200  text-[#000000] rounded-full text-sm font-medium">
                      {product.available_colors.length} Colors
                    </span>
                  </div>

                  {/* Add color input */}
                  <div className="mb-4 flex items-center gap-2">
                    <input
                      value={newColorInputs[product.id] || ""}
                      onChange={(e) =>
                        setNewColorInputs((prev) => ({
                          ...prev,
                          [product.id]: e.target.value,
                        }))
                      }
                      placeholder="Add color (e.g. Yellow Gold)"
                      className="px-3 py-2 border rounded w-72"
                    />
                    <button
                      onClick={() =>
                        addColorToProduct(
                          product.id,
                          newColorInputs[product.id]
                        )
                      }
                      className="px-4 py-2 bg-[#0E333D]  hover:bg-[#155162] text-white rounded"
                    >
                      Add Color
                    </button>
                    <span className="text-sm text-gray-500">
                      Max 4 images per color
                    </span>
                  </div>

                  {/* Color-wise image upload */}
                  <div className="space-y-4">
                    {
                      product.available_colors.length > 0
                        ? product.available_colors.map((color: any) => (
                            <div
                              key={color}
                              className="bg-white rounded-lg p-4 border border-gray-200"
                            >
                              <div className="flex items-center justify-between mb-3">
                                <h4 className="font-semibold text-gray-700">
                                  {color}
                                </h4>
                                <div className="flex items-center gap-2">
                                  <span className="text-xs text-gray-500">
                                    {productImages[product.id]?.[color]
                                      ?.length || 0}
                                    /4 images
                                  </span>
                                  <button
                                    onClick={() =>
                                      removeColorFromProduct(product.id, color)
                                    }
                                    className="text-red-500 text-sm px-2 py-1 border rounded"
                                    type="button"
                                  >
                                    Remove Color
                                  </button>
                                </div>
                              </div>

                              {/* Upload button */}
                              <label className="flex items-center justify-center w-full px-4 py-4 border-2 border-dashed border-gray-300 rounded-lg cursor-pointer hover:border-[#d4af37] hover:bg-[#f4e5c3]/10 transition-all mb-3">
                                <div className="text-center">
                                  <MdImage className="mx-auto text-3xl text-gray-400 mb-1" />
                                  <span className="text-sm text-gray-600">
                                    Upload {color} images
                                  </span>
                                </div>
                                <input
                                  type="file"
                                  multiple
                                  accept="image/*"
                                  onChange={(e) =>
                                    handleImageUpload(product.id, color, e)
                                  }
                                  className="hidden"
                                />
                              </label>

                              {/* Image previews */}
                              {/* {productImages[product.id]?.[color]?.length > 0 && ( */}
                              <div className="grid grid-cols-4 gap-3">
                                {productImages[product.id][color].map(
                                  (img, imgIndex) => (
                                    <div
                                      key={imgIndex}
                                      className="relative group aspect-square"
                                    >
                                      <img
                                        src={img.preview}
                                        alt={`${color} ${imgIndex + 1}`}
                                        className="w-full h-full object-cover rounded-lg border-2 border-gray-200"
                                      />
                                      <button
                                        type="button"
                                        onClick={() =>
                                          removeImage(
                                            product.id,
                                            color,
                                            imgIndex
                                          )
                                        }
                                        className="absolute top-1 right-1 bg-red-500 text-white p-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                                      >
                                        <MdClose size={16} />
                                      </button>
                                    </div>
                                  )
                                )}
                              </div>
                              {/* ) */}
                              {/* } */}
                            </div>
                          ))
                        : null
                      //   <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 text-center">
                      //     <p className="text-yellow-800 text-sm">
                      //       {/* No colors specified for this product. Add colors using
                      //       the input above or in the CSV's "available_colors"
                      //       column. */}
                      //     </p>
                      //   </div>
                    }
                  </div>
                </div>
              ))}
            </div>

            {/* Navigation buttons */}
            <div className="flex gap-4">
              <button
                onClick={() => setCurrentStep(1)}
                className="px-6 py-3 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors"
              >
                Back
              </button>
              <button
                onClick={() => setCurrentStep(3)}
                className="px-6 py-3 bg-[#d4af37] text-white rounded-lg hover:bg-[#c49b2d] transition-colors font-semibold"
              >
                Continue to Review →
              </button>
            </div>
          </div>
        )}

        {/* Step 3: Review & Submit */}
        {currentStep === 3 && (
          <div className="space-y-6">
            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-xl font-bold text-gray-800 mb-4">
                Step 3: Review & Submit
              </h2>

              <div className="space-y-6">
                {csvData.map((product, index) => {
                  const totalImages = Object.values(
                    productImages[product.id] || {}
                  ).reduce((sum, imgs) => sum + imgs.length, 0);

                  return (
                    <div
                      key={product.id}
                      className="border rounded-lg p-4 bg-gray-50"
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <h3 className="font-bold text-gray-800 mb-2">
                            {index + 1}. {product.name}
                          </h3>
                          <div className="grid grid-cols-2 md:grid-cols-3 gap-2 text-sm text-gray-600">
                            <div>
                              <strong>SKU:</strong> {product.sku}
                            </div>
                            <div>
                              <strong>Category:</strong> {product.category}
                            </div>
                            <div>
                              <strong>Subcategory:</strong>{" "}
                              {product.subcategory || "N/A"}
                            </div>
                            <div>
                              <strong>Metal:</strong> {product.metal_type}
                            </div>
                            <div>
                              <strong>Purity:</strong> {product.purity}
                            </div>
                            <div>
                              <strong>Weight:</strong> {product.weight}g
                            </div>
                            <div>
                              <strong>Price:</strong> ₹{product.price}
                            </div>
                            <div>
                              <strong>Stock:</strong> {product.stock_qty}
                            </div>
                            <div>
                              <strong>Status:</strong> {product.status}
                            </div>
                          </div>
                          {product.available_colors.length > 0 && (
                            <div className="mt-2 text-sm">
                              <strong className="text-gray-700">Colors:</strong>{" "}
                              <span className="text-gray-600">
                                {product.available_colors.join(", ")}
                              </span>
                            </div>
                          )}
                        </div>
                        <div className="flex items-center gap-2 ml-4">
                          <MdCheckCircle
                            className={`text-2xl ${
                              totalImages > 0
                                ? "text-green-500"
                                : "text-gray-300"
                            }`}
                          />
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
                  {csvData.length}
                </div>
                <div className="text-sm text-blue-700">Total Products</div>
              </div>
              <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                <div className="text-2xl font-bold text-green-900">
                  {Object.values(productImages).reduce(
                    (sum, colors) =>
                      sum +
                      Object.values(colors).reduce(
                        (colorSum, imgs) => colorSum + imgs.length,
                        0
                      ),
                    0
                  )}
                </div>
                <div className="text-sm text-green-700">Total Images</div>
              </div>
              <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
                <div className="text-2xl font-bold text-purple-900">
                  {csvData.reduce(
                    (sum, p) => sum + p.available_colors.length,
                    0
                  )}
                </div>
                <div className="text-sm text-purple-700">Color Variants</div>
              </div>
            </div>

            {/* Submit buttons */}
            <div className="flex gap-4">
              <button
                onClick={() => setCurrentStep(2)}
                className="px-6 py-3 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors"
              >
                ← Back
              </button>
              <button
                onClick={handleBulkSubmit}
                className="flex items-center gap-2 px-8 py-3 bg-gradient-to-r from-[#d4af37] to-[#f4e5c3] text-[#1a2332] font-semibold rounded-lg hover:from-[#c49b2d] hover:to-[#d4af37] transition-all shadow-lg"
              >
                <MdCheckCircle size={20} />
                Submit All Products ({csvData.length})
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default BulkProductUpload;
