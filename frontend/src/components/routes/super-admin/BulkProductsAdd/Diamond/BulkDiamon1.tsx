import React, { useState } from "react";
import { MdDownload, MdUpload } from "react-icons/md";
import BulkDiamond2 from "./BulkDiamon2";
import BulkDiamond3 from "./BulkDiamon3";

const BulkDiamond1 = () => {
  const [csvData, setCsvData] = useState<{ [key: string]: any }[]>([]);
  const [currentStep, setCurrentStep] = useState(1);
  const [productImages, setProductImages] = useState<{
    [key: string]: any[];
  }>({});

  // ========================================
  // CSV Template Generator
  // ========================================
  const generateDiamondCSV = () => {
    const headers = [
      "productNo",
      "name",
      "description",
      "shape",
      "cut",
      "color",
      "clarity",
      "carat",
      "basePrice",
      "status",
      "stockQty",
    ];

    const sampleData = [
      [
        "DIA001",
        "Round Brilliant Diamond",
        "1 carat round brilliant cut diamond",
        "round",
        "Excellent",
        "D",
        "VVS1",
        "1.00",
        "500000",
        "Active",
        "5",
      ],
      [
        "DIA002",
        "Princess Cut Diamond",
        "0.75 carat princess cut diamond",
        "princess",
        "Very Good",
        "E",
        "VS1",
        "0.75",
        "350000",
        "Active",
        "3",
      ],
      [
        "DIA003",
        "Cushion Cut Diamond",
        "1.5 carat cushion cut diamond",
        "cushion",
        "Ideal",
        "F",
        "VVS2",
        "1.50",
        "750000",
        "Active",
        "2",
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
    a.download = "diamond_bulk_upload_template.csv";
    a.click();
    window.URL.revokeObjectURL(url);
  };

  // ========================================
  // CSV Upload Handler
  // ========================================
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
        const diamond: { [key: string]: any } = {};

        headers.forEach((header, index) => {
          diamond[header] = values[index] || "";
        });

        diamond.id = `diamond_${i}`;
        data.push(diamond);
      }

      setCsvData(data);
      setCurrentStep(2);

      // Initialize image storage for each diamond
      const imageStorage: { [key: string]: any[] } = {};
      data.forEach((diamond) => {
        imageStorage[diamond.id] = [];
      });
      setProductImages(imageStorage);

      console.log("✅ Parsed diamonds:", data.length);
    };

    reader.readAsText(file);
  };

  return (
    <div className="ml-64 p-8 bg-gray-50 min-h-screen">
      <div className="mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-800">
            Bulk Diamond Upload
          </h1>
          <p className="text-gray-600 mt-2">
            Upload multiple diamond products using CSV file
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
                  onClick={generateDiamondCSV}
                  className="flex items-center gap-2 px-6 py-3 bg-[#0E333D] text-white rounded-lg hover:bg-[#155162] transition-colors"
                >
                  <MdDownload size={20} />
                  Download CSV Template
                </button>

                <p className="text-sm text-gray-600 mt-2">
                  Download the template, fill in your diamond details, and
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
                  • Valid shapes: round, princess, cushion, emerald, pear, oval,
                  marquise, radiant, asscher, heart
                </li>
                <li>• Valid cuts: Good, Very Good, Excellent, Ideal</li>
                <li>• Valid colors: D, E, F, G, H, I, J, K (D is highest)</li>
                <li>
                  • Valid clarity: FL, IF, VVS1, VVS2, VS1, VS2, SI1, SI2 (FL is
                  highest)
                </li>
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
                      <th className="border px-3 py-2 text-left">productNo</th>
                      <th className="border px-3 py-2 text-left">name</th>
                      <th className="border px-3 py-2 text-left">shape</th>
                      <th className="border px-3 py-2 text-left">cut</th>
                      <th className="border px-3 py-2 text-left">color</th>
                      <th className="border px-3 py-2 text-left">clarity</th>
                      <th className="border px-3 py-2 text-left">carat</th>
                      <th className="border px-3 py-2 text-left">basePrice</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td className="border px-3 py-2">DIA001</td>
                      <td className="border px-3 py-2">Round Diamond</td>
                      <td className="border px-3 py-2">round</td>
                      <td className="border px-3 py-2">Excellent</td>
                      <td className="border px-3 py-2">D</td>
                      <td className="border px-3 py-2">VVS1</td>
                      <td className="border px-3 py-2">1.00</td>
                      <td className="border px-3 py-2">500000</td>
                    </tr>
                    <tr>
                      <td className="border px-3 py-2">DIA002</td>
                      <td className="border px-3 py-2">Princess Diamond</td>
                      <td className="border px-3 py-2">princess</td>
                      <td className="border px-3 py-2">Very Good</td>
                      <td className="border px-3 py-2">E</td>
                      <td className="border px-3 py-2">VS1</td>
                      <td className="border px-3 py-2">0.75</td>
                      <td className="border px-3 py-2">350000</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {currentStep === 2 && (
          <BulkDiamond2
            csvData={csvData}
            setCsvData={setCsvData}
            setProductImages={setProductImages}
            productImages={productImages}
            setCurrentStep={setCurrentStep}
          />
        )}

        {currentStep === 3 && (
          <BulkDiamond3
            csvData={csvData}
            productImages={productImages}
            setCurrentStep={setCurrentStep}
          />
        )}
      </div>
    </div>
  );
};

export default BulkDiamond1;
