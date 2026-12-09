import React, { useState } from "react";
import BulkStep1 from "../BulkProductsAdd/Jewelery/BulkStep1";
import AddSingleProduct from "./AddSingleProduct";

import AddSingleProductDiamond from "./AddSingleProductDiamond";
import AddSingleProductGemStone from "./AddSingleProductGemStone";
import BulkGemstone1 from "../BulkProductsAdd/Gemstone/BulkGemstone1";
import BulkDiamond1 from "../BulkProductsAdd/Diamond/BulkDiamon1";
type ProductType = "jewellery" | "gemstone" | "diamond";
type ProductTypeItem = {
  id: ProductType; // <--- not string
  label: string;
  icon: any;
  description: string;
};
const AddProduct = () => {
  const [selectedProductType, setSelectedProductType] = useState<
    "jewellery" | "gemstone" | "diamond"
  >();
  const [uploadMethod, setUploadMethod] = useState<"single" | "bulk">();

  const productTypes: ProductTypeItem[] = [
    {
      id: "jewellery",
      label: "Jewellery",
      icon: (
        <svg
          className="w-6 h-6"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M12 8v13m0-13V6a2 2 0 112 2h-2zm0 0V5.5A2.5 2.5 0 109.5 8H12zm-7 4h14M5 12a2 2 0 110-4h14a2 2 0 110 4M5 12v7a2 2 0 002 2h10a2 2 0 002-2v-7"
          />
        </svg>
      ),
      description: "Rings, necklaces, bracelets & more",
    },
    {
      id: "gemstone",
      label: "Gemstone",
      icon: (
        <svg
          className="w-6 h-6"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z"
          />
        </svg>
      ),
      description: "Ruby, sapphire, emerald & more",
    },
    {
      id: "diamond",
      label: "Diamond",
      icon: (
        <svg
          className="w-6 h-6"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
          />
        </svg>
      ),
      description: "Natural & lab-grown diamonds",
    },
  ];

  return (
    <div>
      {/* Header Section */}
      {!uploadMethod && (
        <div className="ml-64 p-8 bg-gray-50 min-h-screen">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-gray-900 mb-3">
              Add New Product
            </h1>
            <p className="text-gray-600">
              Select the product type to get started with adding your inventory
            </p>
          </div>

          {/* Product Type Cards */}
          <div className="grid md:grid-cols-3 gap-6 mb-12">
            {productTypes.map((type) => (
              <button
                key={type.id}
                onClick={() => setSelectedProductType(type.id)}
                className={`group relative p-8 rounded-2xl border-2 transition-all duration-300 hover:shadow-xl ${
                  selectedProductType === type.id
                    ? "border-[#0E333D] bg-linear-to-br from-[#0E333D]/5 to-[#0E333D]/10 shadow-lg"
                    : "border-gray-200 bg-white hover:border-[#0E333D]/30"
                }`}
              >
                {/* Selected Indicator */}
                {selectedProductType === type.id && (
                  <div className="absolute top-4 right-4">
                    <div className="w-7 h-7 rounded-full bg-[#0E333D] flex items-center justify-center">
                      <svg
                        className="w-4 h-4 text-white"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                          clipRule="evenodd"
                        />
                      </svg>
                    </div>
                  </div>
                )}

                {/* Icon (Bigger version) */}
                <div
                  className={`mb-4 flex items-center justify-center transition-colors ${
                    selectedProductType === type.id
                      ? "text-[#0E333D]"
                      : "text-gray-400 group-hover:text-[#0E333D]"
                  }`}
                >
                  <div className="w-14 h-14 flex items-center justify-center">
                    {React.cloneElement(type.icon, { className: "w-12 h-12" })}
                  </div>
                </div>

                {/* Content */}
                <h3
                  className={`text-xl font-semibold mb-2 transition-colors ${
                    selectedProductType === type.id
                      ? "text-[#0E333D]"
                      : "text-gray-900"
                  }`}
                >
                  {type.label}
                </h3>

                <p className="text-sm text-gray-600">{type.description}</p>
              </button>
            ))}
          </div>

          {/* Upload Method Cards */}
          {selectedProductType && (
            <div className="bg-gray-50 rounded-2xl p-8 mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">
                Choose Upload Method
              </h2>

              <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
                {/* Single Product Card */}
                {/* <Link
              href={`/super-dashboard/${selectedProductType}/single_upload`}
              target="_blank"
              rel="noopener noreferrer"
            > */}
                <div className="group bg-white rounded-xl p-6 border-2 border-gray-200 hover:border-[#0E333D] hover:shadow-lg transition-all cursor-pointer">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-lg bg-blue-100 flex items-center justify-center shrink-0 group-hover:bg-[#0E333D] transition-colors">
                      <svg
                        className="w-6 h-6 text-blue-600 group-hover:text-white transition-colors"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                        />
                      </svg>
                    </div>
                    <div
                      onClick={() => setUploadMethod("single")}
                      className="flex-1"
                    >
                      <h3 className="text-lg font-semibold text-gray-900 mb-2">
                        Single Product
                      </h3>
                      <p className="text-sm text-gray-600 mb-4">
                        Add one product with detailed information and multiple
                        quantities
                      </p>
                      <div className="flex items-center text-sm text-gray-500">
                        <svg
                          className="w-4 h-4 mr-2"
                          fill="currentColor"
                          viewBox="0 0 20 20"
                        >
                          <path
                            fillRule="evenodd"
                            d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z"
                            clipRule="evenodd"
                          />
                        </svg>
                        Quick & detailed
                      </div>
                    </div>
                  </div>
                </div>
                {/* </Link> */}

                {/* Bulk Upload Card */}
                {/* <Link
              href={`/super-dashboard/${selectedProductType}/bulk_upload`}
              target="_blank"
              rel="noopener noreferrer"
            > */}
                <div className="group bg-white rounded-xl p-6 border-2 border-gray-200 hover:border-[#0E333D] hover:shadow-lg transition-all cursor-pointer">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-lg bg-purple-100 flex items-center justify-center shrink-0 group-hover:bg-[#0E333D] transition-colors">
                      <svg
                        className="w-6 h-6 text-purple-600 group-hover:text-white transition-colors"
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
                    </div>
                    <div
                      onClick={() => setUploadMethod("bulk")}
                      className="flex-1"
                    >
                      <h3 className="text-lg font-semibold text-gray-900 mb-2">
                        Bulk Upload
                      </h3>
                      <p className="text-sm text-gray-600 mb-4">
                        Upload multiple products at once using CSV or Excel file
                      </p>
                      <div className="flex items-center text-sm text-gray-500">
                        <svg
                          className="w-4 h-4 mr-2"
                          fill="currentColor"
                          viewBox="0 0 20 20"
                        >
                          <path d="M13 6a3 3 0 11-6 0 3 3 0 016 0zM18 8a2 2 0 11-4 0 2 2 0 014 0zM14 15a4 4 0 00-8 0v3h8v-3zM6 8a2 2 0 11-4 0 2 2 0 014 0zM16 18v-3a5.972 5.972 0 00-.75-2.906A3.005 3.005 0 0119 15v3h-3zM4.75 12.094A5.973 5.973 0 004 15v3H1v-3a3 3 0 013.75-2.906z" />
                        </svg>
                        Fast & efficient
                      </div>
                    </div>
                  </div>
                </div>
                {/* </Link> */}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Content Section - Always show Single Product for now */}
      {/* <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-8">
        {selectedProductType === "jewellery" && <AddSingleProduct />}
        {selectedProductType === "gemstone" && (
          <div className="text-center py-12">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg
                className="w-8 h-8 text-gray-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z"
                />
              </svg>
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">
              Gemstone Form
            </h3>
            <p className="text-gray-600">Coming soon...</p>
          </div>
        )}
        {selectedProductType === "diamond" && (
          <div className="text-center py-12">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg
                className="w-8 h-8 text-gray-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
                />
              </svg>
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">
              Diamond Form
            </h3>
            <p className="text-gray-600">Coming soon...</p>
          </div>
        )}
      </div> */}
      {selectedProductType === "jewellery" && uploadMethod === "single" && (
        <AddSingleProduct></AddSingleProduct>
      )}
      {selectedProductType === "jewellery" && uploadMethod === "bulk" && (
        <BulkStep1></BulkStep1>
      )}
      {selectedProductType === "diamond" && uploadMethod === "single" && (
        <AddSingleProductDiamond />
      )}
      {selectedProductType === "diamond" && uploadMethod === "bulk" && (
        <BulkDiamond1></BulkDiamond1>
      )}
      {selectedProductType === "gemstone" && uploadMethod === "single" && (
        <AddSingleProductGemStone />
      )}
      {selectedProductType === "gemstone" && uploadMethod === "bulk" && (
        <BulkGemstone1></BulkGemstone1>
      )}
    </div>
  );
};

export default AddProduct;
