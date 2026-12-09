import React, { useState } from "react";
import { MdUpload, MdDownload } from "react-icons/md";
import BulkGemstone2 from "./BulkGemstone2";
import BulkGemstone3 from "./BulkGemstone3";

const BulkGemstone1 = () => {
  const [csvData, setCsvData] = useState<{ [key: string]: any }[]>([]);
  const [currentStep, setCurrentStep] = useState(1);
  const [productImages, setProductImages] = useState<{
    [key: string]: any[];
  }>({});

  const generateSampleCSV = () => {
    const headers = [
      "product_no",
      "product_name",
      "description",
      "gemstone",
      "shape",
      "carat",
      "base_price",
      "stock_qty",
      "status",
    ];

    const sampleData = [
      // Blue Sapphire Examples
      [
        "GEM001",
        "Premium Blue Sapphire",
        "Natural Ceylon blue sapphire with excellent clarity",
        "Blue Sapphire",
        "round",
        "2.5",
        "125000",
        "5",
        "Active",
      ],
      [
        "GEM002",
        "Elegant Blue Sapphire",
        "Royal blue sapphire with cushion cut",
        "Blue Sapphire",
        "cushion",
        "3.0",
        "180000",
        "3",
        "Active",
      ],

      // Pink Sapphire Examples
      [
        "GEM003",
        "Delicate Pink Sapphire",
        "Beautiful pink sapphire with oval cut",
        "Pink Sapphire",
        "oval",
        "1.8",
        "95000",
        "8",
        "Active",
      ],
      [
        "GEM004",
        "Princess Pink Sapphire",
        "Vibrant pink sapphire in princess cut",
        "Pink Sapphire",
        "princess",
        "2.2",
        "110000",
        "4",
        "Active",
      ],

      // Yellow Sapphire Examples
      [
        "GEM005",
        "Radiant Yellow Sapphire",
        "Bright yellow sapphire with emerald cut",
        "Yellow Sapphire",
        "emerald",
        "2.8",
        "150000",
        "6",
        "Active",
      ],

      // Green Sapphire Example
      [
        "GEM006",
        "Natural Green Sapphire",
        "Rare green sapphire with pear shape",
        "Green Sapphire",
        "pear",
        "2.0",
        "135000",
        "2",
        "Active",
      ],

      // Ruby Example
      [
        "GEM007",
        "Classic Red Ruby",
        "Deep red Burmese ruby with excellent color",
        "Red Ruby",
        "oval",
        "1.5",
        "200000",
        "3",
        "Active",
      ],

      // Emerald Example
      [
        "GEM008",
        "Colombian Green Emerald",
        "Premium Colombian emerald with rich green color",
        "Green Emerald",
        "emerald",
        "2.3",
        "175000",
        "4",
        "Active",
      ],

      // More Shape Variations
      [
        "GEM009",
        "Heart Shape Blue Sapphire",
        "Romantic heart-shaped blue sapphire",
        "Blue Sapphire",
        "heart",
        "1.9",
        "115000",
        "5",
        "Active",
      ],
      [
        "GEM010",
        "Marquise Yellow Sapphire",
        "Elegant marquise cut yellow sapphire",
        "Yellow Sapphire",
        "marquise",
        "2.1",
        "125000",
        "7",
        "Active",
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
    a.download = "gemstone_bulk_upload_template.csv";
    a.click();
    window.URL.revokeObjectURL(url);
  };

  const handleCSVUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const result = event.target?.result;
      if (typeof result !== "string") return;

      const text = result;
      const lines = text.split(/\r?\n/).filter((l) => l.trim() !== "");
      if (lines.length === 0) return;

      const headers = lines[0].split(",").map((h) => h.trim().toLowerCase());
      const data = [];

      for (let i = 1; i < lines.length; i++) {
        const line = lines[i];
        const values = line.split(",").map((v) => v.trim());
        const product: { [key: string]: any } = {};

        headers.forEach((header, index) => {
          product[header] = values[index] || "";
        });

        product.id = `product_${i}`;
        data.push(product);
      }

      setCsvData(data);
      setCurrentStep(2);

      // Initialize image storage for each product
      const imageStorage: { [key: string]: any[] } = {};
      data.forEach((product) => {
        imageStorage[product.id] = [];
      });
      setProductImages(imageStorage);
    };

    reader.readAsText(file);
  };

  return (
    <div className="ml-64 p-8 bg-gray-50 min-h-screen">
      <div className="mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-800">
            Bulk Gemstone Upload
          </h1>
          <p className="text-gray-600 mt-2">
            Upload multiple gemstone products using CSV file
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
                  Download the template, fill in your gemstone details, and
                  upload it back.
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
                <li>• For status: use "Active" or "Inactive"</li>
                <li>• Leave optional fields empty if not applicable</li>
                <li>
                  • Gemstone types: Blue Sapphire, Pink Sapphire, Yellow
                  Sapphire, Green Sapphire, Red Ruby, Green Emerald
                </li>
                <li>
                  • Shape options: round, princess, cushion, emerald, pear,
                  oval, marquise, radiant, asscher, heart
                </li>
                <li>• Carat should be a decimal number (e.g., 2.5)</li>
                <li>• Stock quantity should be a whole number</li>
                <li>• Images will be uploaded in the next step</li>
              </ul>
            </div>

            {/* Example Table */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="font-bold text-gray-800 mb-3">
                Example CSV Structure:
              </h3>
              <div className="overflow-x-auto">
                <table className="min-w-full text-sm border">
                  <thead className="bg-gray-100">
                    <tr>
                      <th className="border px-3 py-2 text-left">product_no</th>
                      <th className="border px-3 py-2 text-left">
                        product_name
                      </th>
                      <th className="border px-3 py-2 text-left">gemstone</th>
                      <th className="border px-3 py-2 text-left">shape</th>
                      <th className="border px-3 py-2 text-left">carat</th>
                      <th className="border px-3 py-2 text-left">base_price</th>
                      <th className="border px-3 py-2 text-left">stock_qty</th>
                      <th className="border px-3 py-2 text-left">status</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td className="border px-3 py-2">GEM001</td>
                      <td className="border px-3 py-2">
                        Premium Blue Sapphire
                      </td>
                      <td className="border px-3 py-2">Blue Sapphire</td>
                      <td className="border px-3 py-2">round</td>
                      <td className="border px-3 py-2">2.5</td>
                      <td className="border px-3 py-2">125000</td>
                      <td className="border px-3 py-2">5</td>
                      <td className="border px-3 py-2">Active</td>
                    </tr>
                    <tr>
                      <td className="border px-3 py-2">GEM002</td>
                      <td className="border px-3 py-2">
                        Delicate Pink Sapphire
                      </td>
                      <td className="border px-3 py-2">Pink Sapphire</td>
                      <td className="border px-3 py-2">oval</td>
                      <td className="border px-3 py-2">1.8</td>
                      <td className="border px-3 py-2">95000</td>
                      <td className="border px-3 py-2">8</td>
                      <td className="border px-3 py-2">Active</td>
                    </tr>
                    <tr>
                      <td className="border px-3 py-2">GEM003</td>
                      <td className="border px-3 py-2">Classic Red Ruby</td>
                      <td className="border px-3 py-2">Red Ruby</td>
                      <td className="border px-3 py-2">oval</td>
                      <td className="border px-3 py-2">1.5</td>
                      <td className="border px-3 py-2">200000</td>
                      <td className="border px-3 py-2">3</td>
                      <td className="border px-3 py-2">Active</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            {/* Field Descriptions */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="font-bold text-gray-800 mb-3">
                Field Descriptions:
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                <div>
                  <p className="font-semibold text-gray-700">product_no</p>
                  <p className="text-gray-600">
                    Unique product identifier (e.g., GEM001)
                  </p>
                </div>
                <div>
                  <p className="font-semibold text-gray-700">product_name</p>
                  <p className="text-gray-600">Display name of the gemstone</p>
                </div>
                <div>
                  <p className="font-semibold text-gray-700">description</p>
                  <p className="text-gray-600">
                    Detailed description (optional)
                  </p>
                </div>
                <div>
                  <p className="font-semibold text-gray-700">gemstone</p>
                  <p className="text-gray-600">
                    Type: Blue Sapphire, Pink Sapphire, Yellow Sapphire, Green
                    Sapphire, Red Ruby, Green Emerald
                  </p>
                </div>
                <div>
                  <p className="font-semibold text-gray-700">shape</p>
                  <p className="text-gray-600">
                    Cut shape (round, princess, cushion, etc.)
                  </p>
                </div>
                <div>
                  <p className="font-semibold text-gray-700">carat</p>
                  <p className="text-gray-600">
                    Weight in carats (decimal, e.g., 2.5)
                  </p>
                </div>
                <div>
                  <p className="font-semibold text-gray-700">base_price</p>
                  <p className="text-gray-600">
                    Price in rupees (e.g., 125000)
                  </p>
                </div>
                <div>
                  <p className="font-semibold text-gray-700">stock_qty</p>
                  <p className="text-gray-600">
                    Available quantity (whole number)
                  </p>
                </div>
                <div>
                  <p className="font-semibold text-gray-700">status</p>
                  <p className="text-gray-600">Active or Inactive</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {currentStep === 2 && (
          <BulkGemstone2
            csvData={csvData}
            setCsvData={setCsvData}
            productImages={productImages}
            setProductImages={setProductImages}
            setCurrentStep={setCurrentStep}
          />
        )}

        {currentStep === 3 && (
          <BulkGemstone3
            csvData={csvData}
            productImages={productImages}
            setCurrentStep={setCurrentStep}
          />
        )}
      </div>
    </div>
  );
};

export default BulkGemstone1;
