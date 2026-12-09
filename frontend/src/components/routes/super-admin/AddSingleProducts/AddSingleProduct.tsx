import React, { useState } from "react";
import { MdUpload, MdClose, MdAdd, MdDelete, MdInfo } from "react-icons/md";

const AddSingleProduct = () => {
  // US Ring Size to MM conversion table
  const ringSizeChart: Record<string, number> = {
    "3": 14.0,
    "3.5": 14.4,
    "4": 14.8,
    "4.5": 15.3,
    "5": 15.7,
    "5.5": 16.1,
    "6": 16.5,
    "6.5": 16.9,
    "7": 17.3,
    "7.5": 17.7,
    "8": 18.2,
    "8.5": 18.6,
    "9": 19.0,
    "9.5": 19.4,
    "10": 19.8,
    "10.5": 20.2,
    "11": 20.6,
    "11.5": 21.0,
    "12": 21.4,
    "12.5": 21.8,
    "13": 22.2,
  };

  // Product-level data (shared across all variants)
  const [productData, setProductData] = useState({
    product_no: "",
    name: "",
    description: "",
    category: "",
    subcategory: "",
    base_price: "",
    status: "active",
  });

  // Array of variants
  const [variants, setVariants] = useState([
    {
      id: "variant_1",
      sku_no: "",
      metal_type: "",
      gold_kt: "",
      gold_weight: "",
      height_mm: "",
      width_mm: "",
      length_mm: "",
      chain_length_inch: "",
      ring_size: "",
      diamond_ct: "",
      diamond_count: "",
      diamond_quality: "",
      diamond_color: "",
      price: "",
      stock_qty: "",
      // Ring size pricing fields
      min_ring_size_us: "3",
      max_ring_size_us: "13",
      base_ring_size_us: "7",
      price_per_mm_change: "",
      enable_ring_sizing: false,
    },
  ]);

  // Images stored per variant
  const [variantImages, setVariantImages] = useState<
    Record<string, { file: File; preview: string }[]>
  >({
    variant_1: [],
  });

  const categories = [
    {
      id: 1,
      name: "Rings",
      subcategories: [
        "Solitaire",
        "Engagement Rings",
        "Wedding Bands",
        "Fashion Rings",
        "Couple Rings",
      ],
    },
    {
      id: 2,
      name: "Necklaces",
      subcategories: ["Chains", "Pendants", "Chokers", "Statement Necklaces"],
    },
    {
      id: 3,
      name: "Earrings",
      subcategories: ["Studs", "Hoops", "Drops", "Jhumkas"],
    },
    {
      id: 4,
      name: "Bracelets",
      subcategories: ["Chain Bracelets", "Bangles", "Cuffs", "Charm Bracelets"],
    },
    {
      id: 5,
      name: "Bangles",
      subcategories: [
        "Plain Bangles",
        "Designer Bangles",
        "Stone Bangles",
        "Kada",
      ],
    },
    {
      id: 6,
      name: "Mangalsutras",
      subcategories: ["Traditional", "Modern", "Designer"],
    },
    {
      id: 7,
      name: "Nose Pins",
      subcategories: ["Studs", "Nose Rings", "Traditional"],
    },
  ];

  const metalTypes = [
    "Yellow Gold",
    "Rose Gold",
    "White Gold",
    "Platinum",
    "Silver",
  ];

  const goldKarats = ["14K", "18K", "22K", "24K"];
  const diamondQualities = ["VS", "VVS", "SI", "IF"];
  const diamondColors = ["D", "E", "F", "G", "H", "I", "J"];

  const calculatePriceForSize = (variant: any, targetSizeMm: number) => {
    if (
      !variant.enable_ring_sizing ||
      !variant.price ||
      !variant.price_per_mm_change
    ) {
      return parseFloat(variant.price) || 0;
    }

    const baseMm = ringSizeChart[variant.base_ring_size_us];

    const mmDifference = targetSizeMm - baseMm; // ✅ SIGNED difference

    const adjustment = mmDifference * parseFloat(variant.price_per_mm_change);

    return parseFloat(variant.price) + adjustment;
  };

  const handleProductChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value } = e.target as HTMLInputElement;
    setProductData({
      ...productData,
      [name]: value,
    });
  };

  const handleVariantChange = (
    variantId: string,
    field: string,
    value: any
  ) => {
    setVariants(
      variants.map((v) => (v.id === variantId ? { ...v, [field]: value } : v))
    );
  };

  const addVariant = () => {
    const newVariantId = `variant_${Date.now()}`;
    setVariants([
      ...variants,
      {
        id: newVariantId,
        sku_no: "",
        metal_type: "",
        gold_kt: "",
        gold_weight: "",
        height_mm: "",
        width_mm: "",
        length_mm: "",
        chain_length_inch: "",
        ring_size: "",
        diamond_ct: "",
        diamond_count: "",
        diamond_quality: "",
        diamond_color: "",
        price: "",
        stock_qty: "",
        min_ring_size_us: "3",
        max_ring_size_us: "13",
        base_ring_size_us: "7",
        price_per_mm_change: "",
        enable_ring_sizing: false,
      },
    ]);
    setVariantImages({
      ...variantImages,
      [newVariantId]: [],
    });
  };

  const removeVariant = (variantId: string) => {
    if (variants.length === 1) {
      alert("You must have at least one variant");
      return;
    }
    setVariants(variants.filter((v) => v.id !== variantId));
    const newImages = { ...variantImages };
    delete newImages[variantId];
    setVariantImages(newImages);
  };

  const handleImageUpload = (
    variantId: string,
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const files = Array.from(e.target.files || []);
    const currentImages = variantImages[variantId] || [];

    const spaceLeft = 4 - currentImages.length;
    if (spaceLeft <= 0) {
      alert("Maximum 4 images allowed per variant");
      return;
    }

    const acceptedFiles = files.slice(0, spaceLeft) as File[];
    if (files.length > spaceLeft) {
      alert(`Only ${spaceLeft} more image(s) were accepted.`);
    }

    const newImages = acceptedFiles.map((file) => ({
      file,
      preview: URL.createObjectURL(file),
    }));

    setVariantImages({
      ...variantImages,
      [variantId]: [...currentImages, ...newImages],
    });
  };

  const removeImage = (variantId: string, index: number) => {
    setVariantImages({
      ...variantImages,
      [variantId]: variantImages[variantId].filter((_, i) => i !== index),
    });
  };

  const API_URL = import.meta.env.VITE_API_URL_API;

  const handleSubmit = async () => {
    // Validation
    if (!productData.product_no || !productData.name || !productData.category) {
      alert("Please fill in all required product fields");
      return;
    }

    for (const variant of variants) {
      if (!variant.sku_no || !variant.metal_type) {
        alert("Please fill in SKU and Metal Type for all variants");
        return;
      }
    }

    const formData = new FormData();

    // Prepare product payload
    const productPayload = {
      product_no: productData.product_no,
      name: productData.name,
      description: productData.description,
      category: productData.category,
      subcategory: productData.subcategory,
      base_price: productData.base_price,
      status: productData.status,
      variants: variants.map((v) => ({
        variantId: v.id,
        sku_no: v.sku_no,
        metal_type: v.metal_type,
        gold_kt: v.gold_kt,
        gold_weight: v.gold_weight,
        height_mm: v.height_mm,
        width_mm: v.width_mm,
        length_mm: v.length_mm,
        chain_length_inch: v.chain_length_inch,
        ring_size: v.ring_size,
        diamond_ct: v.diamond_ct,
        diamond_count: v.diamond_count,
        diamond_quality: v.diamond_quality,
        diamond_color: v.diamond_color,
        price: v.price,
        stock_qty: v.stock_qty,
        // Ring sizing fields - only include if enabled
        min_ring_size_mm: v.enable_ring_sizing
          ? ringSizeChart[v.min_ring_size_us]
          : null,
        max_ring_size_mm: v.enable_ring_sizing
          ? ringSizeChart[v.max_ring_size_us]
          : null,
        base_ring_size_mm: v.enable_ring_sizing
          ? ringSizeChart[v.base_ring_size_us]
          : null,
        min_ring_size_us: v.enable_ring_sizing ? v.min_ring_size_us : null,
        max_ring_size_us: v.enable_ring_sizing ? v.max_ring_size_us : null,
        base_ring_size_us: v.enable_ring_sizing ? v.base_ring_size_us : null,
        price_per_mm_change: v.enable_ring_sizing
          ? v.price_per_mm_change
          : null,
      })),
    };

    formData.append("productsData", JSON.stringify([productPayload]));

    // Attach images
    variants.forEach((variant) => {
      const images = variantImages[variant.id] || [];
      images.forEach((img) => {
        formData.append(`image_${variant.id}`, img.file);
      });
    });

    console.log("Submitting Product:", productPayload);
    console.log("Variant Images:", variantImages);

    const res = await fetch(`${API_URL}/products/bulk`, {
      method: "POST",
      body: formData,
    });
    const result = await res.json();
    console.log("result", result);

    if (result.success) {
      alert("Product added successfully!");
      // Optional: reset form or redirect
    } else {
      alert(`Error: ${result.message}`);
    }
  };

  const selectedCategory = categories.find(
    (cat) => cat.name === productData.category
  );

  return (
    <div className="ml-64 p-8 bg-gray-50 min-h-screen">
      <div className="mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-800">
            Add New Jewellery Product
          </h1>
          <p className="text-gray-600 mt-2">
            Fill in the product details and create variants with different
            specifications
          </p>
        </div>

        <div className="space-y-6">
          {/* Product-Level Information */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-bold text-gray-800 mb-4">
              Product Information
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Product No *
                </label>
                <input
                  type="text"
                  name="product_no"
                  value={productData.product_no}
                  onChange={handleProductChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#d4af37] focus:border-transparent"
                  placeholder="e.g., PROD-001"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Product Name *
                </label>
                <input
                  type="text"
                  name="name"
                  value={productData.name}
                  onChange={handleProductChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#d4af37] focus:border-transparent"
                  placeholder="e.g., Gold Chain Necklace"
                />
              </div>

              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Description
                </label>
                <textarea
                  name="description"
                  value={productData.description}
                  onChange={handleProductChange}
                  rows={3}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#d4af37] focus:border-transparent"
                  placeholder="Detailed description of the jewellery piece..."
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Category *
                </label>
                <select
                  name="category"
                  value={productData.category}
                  onChange={handleProductChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#d4af37] focus:border-transparent"
                >
                  <option value="">Select Category</option>
                  {categories.map((cat) => (
                    <option key={cat.id} value={cat.name}>
                      {cat.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Subcategory
                </label>
                <select
                  name="subcategory"
                  value={productData.subcategory}
                  onChange={handleProductChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#d4af37] focus:border-transparent"
                  disabled={!productData.category}
                >
                  <option value="">Select Subcategory</option>
                  {selectedCategory &&
                    selectedCategory.subcategories.map((subcat, index) => (
                      <option key={index} value={subcat}>
                        {subcat}
                      </option>
                    ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Base Price (₹)
                </label>
                <input
                  type="number"
                  step="0.01"
                  name="base_price"
                  value={productData.base_price}
                  onChange={handleProductChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#d4af37] focus:border-transparent"
                  placeholder="e.g., 50000"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Status
                </label>
                <select
                  name="status"
                  value={productData.status}
                  onChange={handleProductChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#d4af37] focus:border-transparent"
                >
                  <option value="active">Active</option>
                  <option value="inactive">Inactive</option>
                </select>
              </div>
            </div>
          </div>

          {/* Variants Section */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold text-gray-800">
                Product Variants ({variants.length})
              </h2>
              <button
                onClick={addVariant}
                className="flex items-center gap-2 px-4 py-2 bg-[#d4af37] text-white rounded-lg hover:bg-[#c49b2d] transition-colors"
              >
                <MdAdd size={20} />
                Add Variant
              </button>
            </div>

            <div className="space-y-6">
              {variants.map((variant, index) => (
                <div
                  key={variant.id}
                  className="border-2 border-gray-200 rounded-lg p-5 bg-gray-50"
                >
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-bold text-gray-800">
                      Variant {index + 1}
                    </h3>
                    {variants.length > 1 && (
                      <button
                        onClick={() => removeVariant(variant.id)}
                        className="flex items-center gap-1 px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600 transition-colors text-sm"
                      >
                        <MdDelete size={16} />
                        Remove
                      </button>
                    )}
                  </div>

                  {/* Variant Fields */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        SKU No *
                      </label>
                      <input
                        type="text"
                        value={variant.sku_no}
                        onChange={(e) =>
                          handleVariantChange(
                            variant.id,
                            "sku_no",
                            e.target.value
                          )
                        }
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#d4af37] focus:border-transparent"
                        placeholder="e.g., SKU-001"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Metal Type *
                      </label>
                      <select
                        value={variant.metal_type}
                        onChange={(e) =>
                          handleVariantChange(
                            variant.id,
                            "metal_type",
                            e.target.value
                          )
                        }
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#d4af37] focus:border-transparent"
                      >
                        <option value="">Select Metal</option>
                        {metalTypes.map((metal) => (
                          <option key={metal} value={metal}>
                            {metal}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Gold Karat
                      </label>
                      <select
                        value={variant.gold_kt}
                        onChange={(e) =>
                          handleVariantChange(
                            variant.id,
                            "gold_kt",
                            e.target.value
                          )
                        }
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#d4af37] focus:border-transparent"
                      >
                        <option value="">Select Karat</option>
                        {goldKarats.map((kt) => (
                          <option key={kt} value={kt}>
                            {kt}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Gold Weight (g)
                      </label>
                      <input
                        type="number"
                        step="0.01"
                        value={variant.gold_weight}
                        onChange={(e) =>
                          handleVariantChange(
                            variant.id,
                            "gold_weight",
                            e.target.value
                          )
                        }
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#d4af37] focus:border-transparent"
                        placeholder="e.g., 15.5"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Height (mm)
                      </label>
                      <input
                        type="number"
                        step="0.01"
                        value={variant.height_mm}
                        onChange={(e) =>
                          handleVariantChange(
                            variant.id,
                            "height_mm",
                            e.target.value
                          )
                        }
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#d4af37] focus:border-transparent"
                        placeholder="e.g., 40"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Width (mm)
                      </label>
                      <input
                        type="number"
                        step="0.01"
                        value={variant.width_mm}
                        onChange={(e) =>
                          handleVariantChange(
                            variant.id,
                            "width_mm",
                            e.target.value
                          )
                        }
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#d4af37] focus:border-transparent"
                        placeholder="e.g., 16.5"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Length (mm)
                      </label>
                      <input
                        type="number"
                        step="0.01"
                        value={variant.length_mm}
                        onChange={(e) =>
                          handleVariantChange(
                            variant.id,
                            "length_mm",
                            e.target.value
                          )
                        }
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#d4af37] focus:border-transparent"
                        placeholder="e.g., 450"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Chain Length (inch)
                      </label>
                      <input
                        type="number"
                        step="0.1"
                        value={variant.chain_length_inch}
                        onChange={(e) =>
                          handleVariantChange(
                            variant.id,
                            "chain_length_inch",
                            e.target.value
                          )
                        }
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#d4af37] focus:border-transparent"
                        placeholder="e.g., 18"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Ring Size
                      </label>
                      <input
                        type="text"
                        value={variant.ring_size}
                        onChange={(e) =>
                          handleVariantChange(
                            variant.id,
                            "ring_size",
                            e.target.value
                          )
                        }
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#d4af37] focus:border-transparent"
                        placeholder="e.g., 7"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Diamond Carat
                      </label>
                      <input
                        type="number"
                        step="0.01"
                        value={variant.diamond_ct}
                        onChange={(e) =>
                          handleVariantChange(
                            variant.id,
                            "diamond_ct",
                            e.target.value
                          )
                        }
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#d4af37] focus:border-transparent"
                        placeholder="e.g., 0.5"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Diamond Count
                      </label>
                      <input
                        type="number"
                        value={variant.diamond_count}
                        onChange={(e) =>
                          handleVariantChange(
                            variant.id,
                            "diamond_count",
                            e.target.value
                          )
                        }
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#d4af37] focus:border-transparent"
                        placeholder="e.g., 12"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Diamond Quality
                      </label>
                      <select
                        value={variant.diamond_quality}
                        onChange={(e) =>
                          handleVariantChange(
                            variant.id,
                            "diamond_quality",
                            e.target.value
                          )
                        }
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#d4af37] focus:border-transparent"
                      >
                        <option value="">Select Quality</option>
                        {diamondQualities.map((quality) => (
                          <option key={quality} value={quality}>
                            {quality}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Diamond Color
                      </label>
                      <select
                        value={variant.diamond_color}
                        onChange={(e) =>
                          handleVariantChange(
                            variant.id,
                            "diamond_color",
                            e.target.value
                          )
                        }
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#d4af37] focus:border-transparent"
                      >
                        <option value="">Select Color</option>
                        {diamondColors.map((color) => (
                          <option key={color} value={color}>
                            {color}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Price (₹)
                      </label>
                      <input
                        type="number"
                        step="0.01"
                        value={variant.price}
                        onChange={(e) =>
                          handleVariantChange(
                            variant.id,
                            "price",
                            e.target.value
                          )
                        }
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#d4af37] focus:border-transparent"
                        placeholder="e.g., 95000"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Stock Quantity
                      </label>
                      <input
                        type="number"
                        value={variant.stock_qty}
                        onChange={(e) =>
                          handleVariantChange(
                            variant.id,
                            "stock_qty",
                            e.target.value
                          )
                        }
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#d4af37] focus:border-transparent"
                        placeholder="e.g., 10"
                      />
                    </div>
                  </div>

                  {/* Ring Size Pricing Section */}
                  <div className="border-t border-gray-300 pt-4 mt-4">
                    <div className="flex items-center gap-2 mb-4">
                      <input
                        type="checkbox"
                        id={`enable-sizing-${variant.id}`}
                        checked={variant.enable_ring_sizing}
                        onChange={(e) =>
                          handleVariantChange(
                            variant.id,
                            "enable_ring_sizing",
                            e.target.checked
                          )
                        }
                        className="w-4 h-4 text-[#d4af37] rounded"
                      />
                      <label
                        htmlFor={`enable-sizing-${variant.id}`}
                        className="text-sm font-medium text-gray-700"
                      >
                        Enable Dynamic Ring Size Pricing
                      </label>
                      <MdInfo
                        className="text-gray-400"
                        size={16}
                        title="Price will adjust based on ring size selection"
                      />
                    </div>

                    {variant.enable_ring_sizing && (
                      <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
                        <h4 className="font-semibold text-gray-700 mb-3 text-sm">
                          Ring Size Pricing Configuration
                        </h4>

                        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-3">
                          <div>
                            <label className="block text-xs font-medium text-gray-700 mb-1">
                              Base Ring Size (US)
                            </label>
                            <select
                              value={variant.base_ring_size_us}
                              onChange={(e) =>
                                handleVariantChange(
                                  variant.id,
                                  "base_ring_size_us",
                                  e.target.value
                                )
                              }
                              className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg bg-white"
                            >
                              {Object.keys(ringSizeChart).map((size) => (
                                <option key={size} value={size}>
                                  Size {size} ({ringSizeChart[size]}mm)
                                </option>
                              ))}
                            </select>
                          </div>

                          <div>
                            <label className="block text-xs font-medium text-gray-700 mb-1">
                              Min Ring Size (US)
                            </label>
                            <select
                              value={variant.min_ring_size_us}
                              onChange={(e) =>
                                handleVariantChange(
                                  variant.id,
                                  "min_ring_size_us",
                                  e.target.value
                                )
                              }
                              className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg bg-white"
                            >
                              {Object.keys(ringSizeChart).map((size) => (
                                <option key={size} value={size}>
                                  Size {size} ({ringSizeChart[size]}mm)
                                </option>
                              ))}
                            </select>
                          </div>

                          <div>
                            <label className="block text-xs font-medium text-gray-700 mb-1">
                              Max Ring Size (US)
                            </label>
                            <select
                              value={variant.max_ring_size_us}
                              onChange={(e) =>
                                handleVariantChange(
                                  variant.id,
                                  "max_ring_size_us",
                                  e.target.value
                                )
                              }
                              className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg bg-white"
                            >
                              {Object.keys(ringSizeChart).map((size) => (
                                <option key={size} value={size}>
                                  Size {size} ({ringSizeChart[size]}mm)
                                </option>
                              ))}
                            </select>
                          </div>

                          <div>
                            <label className="block text-xs font-medium text-gray-700 mb-1">
                              Price Per MM Change (₹)
                            </label>
                            <input
                              type="number"
                              step="0.01"
                              value={variant.price_per_mm_change}
                              onChange={(e) =>
                                handleVariantChange(
                                  variant.id,
                                  "price_per_mm_change",
                                  e.target.value
                                )
                              }
                              className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg bg-white"
                              placeholder="e.g., 500"
                            />
                          </div>
                        </div>

                        {/* Price Preview */}
                        {variant.price && variant.price_per_mm_change && (
                          <div className="bg-white rounded p-3 text-xs">
                            <p className="font-semibold mb-2">Price Preview:</p>
                            <div className="grid grid-cols-3 gap-2">
                              <div>
                                <span className="text-gray-600">
                                  Size {variant.min_ring_size_us}:
                                </span>
                                <span className="ml-2 font-semibold">
                                  ₹
                                  {calculatePriceForSize(
                                    variant,
                                    ringSizeChart[variant.min_ring_size_us]
                                  ).toFixed(0)}
                                </span>
                              </div>
                              <div>
                                <span className="text-gray-600">
                                  Size {variant.base_ring_size_us}:
                                </span>
                                <span className="ml-2 font-semibold text-green-600">
                                  ₹{parseFloat(variant.price).toFixed(0)} (Base)
                                </span>
                              </div>
                              <div>
                                <span className="text-gray-600">
                                  Size {variant.max_ring_size_us}:
                                </span>
                                <span className="ml-2 font-semibold">
                                  ₹
                                  {calculatePriceForSize(
                                    variant,
                                    ringSizeChart[variant.max_ring_size_us]
                                  ).toFixed(0)}
                                </span>
                              </div>
                            </div>
                          </div>
                        )}
                      </div>
                    )}
                  </div>

                  {/* Variant Images */}
                  <div className="mt-4">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Variant Images (Max 4)
                    </label>

                    <label className="flex items-center justify-center w-full px-4 py-6 border-2 border-dashed border-gray-300 rounded-lg cursor-pointer hover:border-[#d4af37] hover:bg-[#f4e5c3]/5 transition-all mb-3">
                      <div className="text-center">
                        <MdUpload className="mx-auto text-4xl text-gray-400 mb-2" />
                        <span className="text-sm text-gray-600">
                          Upload images for this variant (
                          {variantImages[variant.id]?.length || 0}/4)
                        </span>
                      </div>
                      <input
                        type="file"
                        multiple
                        accept="image/*"
                        onChange={(e) => handleImageUpload(variant.id, e)}
                        className="hidden"
                      />
                    </label>

                    {variantImages[variant.id]?.length > 0 && (
                      <div className="grid grid-cols-4 gap-3">
                        {variantImages[variant.id].map((img, imgIndex) => (
                          <div key={imgIndex} className="relative group">
                            <img
                              src={img.preview}
                              alt={`Variant ${index + 1} - Image ${
                                imgIndex + 1
                              }`}
                              className="w-full h-32 object-contain rounded-lg border-2 border-gray-200"
                            />
                            <button
                              type="button"
                              onClick={() => removeImage(variant.id, imgIndex)}
                              className="absolute top-1 right-1 bg-red-500 text-white p-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                            >
                              <MdClose size={16} />
                            </button>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Submit Buttons */}
          <div className="flex gap-4">
            <button
              onClick={handleSubmit}
              className="flex items-center gap-2 px-6 py-3 bg-linear-to-r from-[#d4af37] to-[#f4e5c3] text-[#1a2332] font-semibold rounded-lg hover:from-[#c49b2d] hover:to-[#d4af37] transition-all shadow-md"
            >
              <MdAdd size={20} />
              Add Product with {variants.length} Variant
              {variants.length > 1 ? "s" : ""}
            </button>
            <button
              type="button"
              className="px-6 py-3 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors"
            >
              Cancel
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AddSingleProduct;
