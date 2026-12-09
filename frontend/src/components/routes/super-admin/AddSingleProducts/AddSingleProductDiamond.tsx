import { useRef, useState } from "react";
import Dropdown from "../../../Reusable/Dropdown";

export default function DiamondProductForm() {
  const [images, setImages] = useState<{ file: File; url: string }[]>([]);
  const [formData, setFormData] = useState({
    productNo: "",
    productName: "",
    description: "",
    shape: "",
    cut: "",
    color: "",
    clarity: "",
    carat: "",
    basePrice: "",
    stockQty: 1,
    status: "Active",
  });
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const diamondShapes = [
    { value: "round", label: "Round" },
    { value: "princess", label: "Princess" },
    { value: "cushion", label: "Cushion" },
    { value: "emerald", label: "Emerald" },
    { value: "pear", label: "Pear" },
    { value: "oval", label: "Oval" },
    { value: "marquise", label: "Marquise" },
    { value: "radiant", label: "Radiant" },
    { value: "asscher", label: "Asscher" },
    { value: "heart", label: "Heart" },
  ];

  // Updated to match backend exactly
  const cutOptions = [
    { value: "Good", label: "Good" },
    { value: "Very Good", label: "Very Good" },
    { value: "Excellent", label: "Excellent" },
    { value: "Ideal", label: "Ideal" },
  ];

  // Updated to match backend exactly (reversed order to match K->D)
  const colorOptions = [
    { value: "K", label: "K" },
    { value: "J", label: "J" },
    { value: "I", label: "I" },
    { value: "H", label: "H" },
    { value: "G", label: "G" },
    { value: "F", label: "F" },
    { value: "E", label: "E" },
    { value: "D", label: "D" },
  ];

  // Updated to match backend exactly
  const clarityOptions = [
    { value: "SI2", label: "SI2" },
    { value: "SI1", label: "SI1" },
    { value: "VS2", label: "VS2" },
    { value: "VS1", label: "VS1" },
    { value: "VVS2", label: "VVS2" },
    { value: "VVS1", label: "VVS1" },
    { value: "IF", label: "IF" },
    { value: "FL", label: "FL" },
  ];

  const statusOptions = [
    { value: "Active", label: "Active" },
    { value: "Inactive", label: "Inactive" },
  ];

  const handleImageUpload = (files: FileList | null) => {
    if (!files) return;
    const fileArray = Array.from(files).slice(0, 4 - images.length);
    const mapped = fileArray.map((file) => ({
      file,
      url: URL.createObjectURL(file),
    }));
    setImages((prev: any) => [...prev, ...mapped]);
  };

  const handleDrop = (e: any) => {
    e.preventDefault();
    handleImageUpload(e.dataTransfer.files);
  };

  const removeImage = (index: any) => {
    setImages((prev: any) => prev.filter((_: any, i: any) => i !== index));
  };

  const handleChange = (field: any, value: any) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const API_URL = import.meta.env.VITE_API_URL_API;

  const submitData = async () => {
    // validate required fields
    if (!formData.productNo.trim() || !formData.productName.trim()) {
      alert("Product No and Product Name are required.");
      return;
    }
    if (
      !formData.shape ||
      !formData.cut ||
      !formData.color ||
      !formData.clarity
    ) {
      alert("Please select Shape, Cut, Color, and Clarity.");
      return;
    }
    if (!formData.carat || Number(formData.carat) <= 0) {
      alert("Please enter a valid carat value.");
      return;
    }
    if (!formData.basePrice || Number(formData.basePrice) <= 0) {
      alert("Please enter a valid base price.");
      return;
    }
    if (images.length === 0) {
      alert("Please upload at least one image.");
      return;
    }

    try {
      const body = new FormData();

      // Map frontend field names to backend expected names
      body.append("productNo", formData.productNo);
      body.append("productName", formData.productName);
      body.append("description", formData.description || "");
      body.append("shape", formData.shape);
      body.append("cut", formData.cut);
      body.append("color", formData.color);
      body.append("clarity", formData.clarity);
      body.append("carat", formData.carat);
      body.append("basePrice", formData.basePrice);
      body.append("status", formData.status);
      body.append("stockQty", String(formData.stockQty));

      // append images
      images.forEach((img: any, idx: any) => {
        if (img?.file) {
          body.append("images", img.file, img.file.name ?? `image_${idx}.jpg`);
        }
      });

      const res = await fetch(`${API_URL}/diamonds/add`, {
        method: "POST",
        credentials: "include",
        body,
      });

      if (!res.ok) {
        const txt = await res.text().catch(() => null);
        console.error("Upload failed:", res.status, txt);
        alert("Failed to save product. See console for details.");
        return;
      }

      const data = await res.json().catch(() => null);
      console.log("Server response:", data);
      alert("Product saved successfully.");

      // Reset form
      setFormData({
        productNo: "",
        productName: "",
        description: "",
        shape: "",
        cut: "",
        color: "",
        clarity: "",
        carat: "",
        basePrice: "",
        stockQty: 1,
        status: "Active",
      });
      setImages([]);
    } catch (error) {
      console.error("Submit error:", error);
      alert("An error occurred while saving the product.");
    }
  };

  return (
    <div className="ml-64 p-8 bg-gray-50 min-h-screen">
      {/* Header */}
      <div className="mb-8">
        <h2 className="text-3xl font-semibold text-gray-900 mb-2">
          Add New Diamond Product
        </h2>
        <p className="text-gray-600">
          Fill in the product details and create variants with different
          specifications
        </p>
      </div>

      {/* Product Information Section */}
      <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">
          Product Information
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Product No */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Product No <span className="text-red-500">*</span>
            </label>
            <input
              value={formData.productNo}
              onChange={(e) => handleChange("productNo", e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-gray-300 focus:border-gray-400 outline-none"
              placeholder="e.g., PROD-001"
            />
          </div>

          {/* Product Name */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Product Name <span className="text-red-500">*</span>
            </label>
            <input
              value={formData.productName}
              onChange={(e) => handleChange("productName", e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-gray-300 focus:border-gray-400 outline-none"
              placeholder="e.g., Diamond Ring"
            />
          </div>

          {/* Description full width */}
          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Description
            </label>
            <textarea
              value={formData.description}
              onChange={(e) => handleChange("description", e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-gray-300 focus:border-gray-400 outline-none"
              rows={3}
              placeholder="Detailed description of the diamond product..."
            ></textarea>
          </div>

          {/* Shape */}
          <div className="relative">
            <Dropdown
              label="Shape"
              options={diamondShapes}
              value={formData.shape}
              onChange={(val: any) => handleChange("shape", val)}
              required
            />
          </div>

          {/* Cut */}
          <div className="relative">
            <Dropdown
              label="Cut"
              options={cutOptions}
              value={formData.cut}
              onChange={(val: any) => handleChange("cut", val)}
              required
            />
          </div>

          {/* Color */}
          <div className="relative">
            <Dropdown
              label="Color"
              options={colorOptions}
              value={formData.color}
              onChange={(val: any) => handleChange("color", val)}
              required
            />
          </div>

          {/* Clarity */}
          <div className="relative">
            <Dropdown
              label="Clarity"
              options={clarityOptions}
              value={formData.clarity}
              onChange={(val: any) => handleChange("clarity", val)}
              required
            />
          </div>

          {/* Carat */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Carat <span className="text-red-500">*</span>
            </label>
            <input
              type="number"
              step="0.01"
              value={formData.carat}
              onChange={(e) => handleChange("carat", e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-gray-300 focus:border-gray-400 outline-none"
              placeholder="0.00"
            />
          </div>

          {/* Base Price */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Base Price (₹) <span className="text-red-500">*</span>
            </label>
            <input
              type="number"
              value={formData.basePrice}
              onChange={(e) => handleChange("basePrice", e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-gray-300 focus:border-gray-400 outline-none"
              placeholder="e.g., 50000"
            />
          </div>

          {/* Status */}
          <div className="relative">
            <Dropdown
              label="Status"
              options={statusOptions}
              value={formData.status}
              onChange={(val: any) => handleChange("status", val)}
            />
          </div>

          {/* Image Upload (full width) */}
          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Product Images (max 4) <span className="text-red-500">*</span>
            </label>

            <div
              onDrop={handleDrop}
              onDragOver={(e) => e.preventDefault()}
              className="w-full p-8 border-2 border-dashed border-gray-300 rounded-lg text-center cursor-pointer hover:border-gray-400 hover:bg-gray-50 transition-colors"
              onClick={() => fileInputRef.current?.click()}
            >
              <div className="flex flex-col items-center justify-center">
                <svg
                  className="w-12 h-12 text-gray-400 mb-3"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"
                  />
                </svg>
                <p className="text-gray-600 mb-1">
                  Drag & drop images here, or click to browse
                </p>
                <p className="text-sm text-gray-500">PNG, JPG up to 5MB each</p>
              </div>
            </div>

            <input
              type="file"
              accept="image/*"
              multiple
              ref={fileInputRef}
              className="hidden"
              onChange={(e) => handleImageUpload(e.target.files)}
            />

            {/* Image Preview */}
            {images.length > 0 && (
              <div className="flex gap-4 mt-4 flex-wrap">
                {images.map((img: any, i: any) => (
                  <div
                    key={i}
                    className="w-28 h-28 relative rounded-lg overflow-hidden border border-gray-200 group"
                  >
                    <img
                      src={img.url}
                      alt={`Preview ${i + 1}`}
                      className="w-full h-full object-cover"
                    />
                    <button
                      onClick={() => removeImage(i)}
                      className="absolute top-1 right-1 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      ×
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Submit Buttons */}
      <div className="flex gap-3">
        <button
          onClick={submitData}
          className="bg-[#0E333D] text-white px-6 py-2.5 rounded-lg hover:bg-[#0b292f] transition-colors font-medium"
        >
          Save Product
        </button>
        <button className="bg-white text-gray-700 px-6 py-2.5 rounded-lg border border-gray-300 hover:bg-gray-50 transition-colors font-medium">
          Cancel
        </button>
      </div>
    </div>
  );
}
