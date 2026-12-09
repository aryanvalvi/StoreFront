import { MdClose, MdImage } from "react-icons/md";

const BulkGemstone2 = ({
  csvData,
  setCsvData,
  productImages,
  setProductImages,
  setCurrentStep,
}: any) => {
  const handleImageUpload = (gemstoneId: string, e: any) => {
    const files: File[] = e.target.files ? Array.from(e.target.files) : [];
    if (files.length === 0) return;

    setProductImages((prev: any) => {
      const current = prev[gemstoneId] || [];
      const spaceLeft = 4 - current.length;

      if (spaceLeft <= 0) {
        // no change to state when full
        alert("Maximum 4 images allowed per gemstone.");
        return prev;
      }

      const accepted = files.slice(0, spaceLeft);

      return {
        ...prev,
        [gemstoneId]: [...current, ...accepted],
      };
    });

    e.target.value = "";
  };

  const removeImage = (gemstoneId: string, imgIndex: number) => {
    setProductImages((prev: any) => {
      const imgs = prev[gemstoneId] || [];
      return {
        ...prev,
        [gemstoneId]: imgs.filter((_: any, i: number) => i !== imgIndex),
      };
    });
  };

  const reorderImages = (
    gemstoneId: string,
    fromIndex: number,
    toIndex: number
  ) => {
    setProductImages((prev: any) => {
      const imgs = [...(prev[gemstoneId] || [])];
      const [movedItem] = imgs.splice(fromIndex, 1);
      imgs.splice(toIndex, 0, movedItem);

      return {
        ...prev,
        [gemstoneId]: imgs,
      };
    });
  };

  const canProceed = () => {
    return csvData.every((gemstone: any) => {
      const imgs = productImages[gemstone.id] || [];
      return imgs.length > 0;
    });
  };

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-xl font-bold text-gray-800 mb-4">
          Step 2: Upload Images for Each Gemstone
        </h2>
        <p className="text-gray-600 mb-6">
          Upload product images for each gemstone (maximum 4 images per
          gemstone)
        </p>

        {csvData.map((gemstone: any, index: number) => (
          <div
            key={gemstone.id}
            className="mb-8 border-2 border-gray-200 rounded-lg p-6 bg-gray-50"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="flex-1">
                <h3 className="text-lg font-bold text-gray-800">
                  {index + 1}. {gemstone.product_name || gemstone.name}
                </h3>
                <p className="text-sm text-gray-600">
                  Product No: {gemstone.product_no}
                </p>

                {/* Gemstone Details Grid */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-xs mt-3">
                  <div className="bg-white p-2 rounded border">
                    <span className="text-gray-500">Gemstone:</span>
                    <p className="font-semibold text-gray-800">
                      {gemstone.gemstone}
                    </p>
                  </div>
                  <div className="bg-white p-2 rounded border">
                    <span className="text-gray-500">Shape:</span>
                    <p className="font-semibold text-gray-800">
                      {gemstone.shape}
                    </p>
                  </div>
                  <div className="bg-white p-2 rounded border">
                    <span className="text-gray-500">Carat:</span>
                    <p className="font-semibold text-gray-800">
                      {gemstone.carat}
                    </p>
                  </div>
                  <div className="bg-white p-2 rounded border">
                    <span className="text-gray-500">Price:</span>
                    <p className="font-semibold text-gray-800">
                      ₹{gemstone.base_price}
                    </p>
                  </div>
                  <div className="bg-white p-2 rounded border">
                    <span className="text-gray-500">Stock:</span>
                    <p className="font-semibold text-gray-800">
                      {gemstone.stock_qty || 1}
                    </p>
                  </div>
                  <div className="bg-white p-2 rounded border">
                    <span className="text-gray-500">Status:</span>
                    <p className="font-semibold text-gray-800">
                      {gemstone.status || "Active"}
                    </p>
                  </div>
                </div>

                {/* Description if available */}
                {gemstone.description && (
                  <p className="text-sm text-gray-600 mt-2 italic">
                    {gemstone.description}
                  </p>
                )}
              </div>

              <span className="text-xs text-gray-500 bg-white px-3 py-2 rounded-full border ml-4">
                {productImages[gemstone.id]?.length || 0}/4 images
              </span>
            </div>

            {/* IMAGE UPLOAD */}
            <div>
              <label className="block text-sm font-medium mb-2">
                Product Images <span className="text-red-500">*</span>
              </label>

              {(!productImages[gemstone.id] ||
                productImages[gemstone.id].length < 4) && (
                <label className="flex items-center justify-center w-full px-4 py-6 border-2 border-dashed rounded-lg cursor-pointer hover:border-[#d4af37] hover:bg-[#f4e5c3]/5 transition-colors">
                  <div className="text-center">
                    <MdImage className="mx-auto text-4xl text-gray-400 mb-2" />
                    <span className="text-sm text-gray-600 font-medium">
                      Click to upload images for{" "}
                      {gemstone.product_name || gemstone.name}
                    </span>
                    <p className="text-xs text-gray-500 mt-1">
                      Maximum 4 images (PNG, JPG up to 5MB each)
                    </p>
                  </div>
                  <input
                    type="file"
                    multiple
                    accept="image/*"
                    onChange={(e) => handleImageUpload(gemstone.id, e)}
                    className="hidden"
                  />
                </label>
              )}

              {/* PREVIEW */}
              {productImages[gemstone.id]?.length > 0 && (
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-4">
                  {productImages[gemstone.id].map(
                    (file: File, imgIndex: number) => (
                      <div
                        key={imgIndex}
                        className="relative group aspect-square"
                      >
                        <img
                          src={URL.createObjectURL(file)}
                          alt={`${gemstone.product_name || gemstone.name} ${
                            imgIndex + 1
                          }`}
                          className="w-full h-full object-cover rounded-lg border-2 border-gray-200"
                        />
                        {/* Order Badge */}
                        <div className="absolute top-2 left-2 bg-[#d4af37] text-white text-xs font-bold w-7 h-7 rounded-full flex items-center justify-center shadow-lg">
                          {imgIndex + 1}
                        </div>
                        {/* Remove Button */}
                        <button
                          type="button"
                          onClick={() => removeImage(gemstone.id, imgIndex)}
                          className="absolute top-2 right-2 bg-red-500 text-white p-1.5 rounded-full opacity-0 group-hover:opacity-100 transition-opacity shadow-lg hover:bg-red-600"
                        >
                          <MdClose size={16} />
                        </button>
                        {/* Reorder Controls */}
                        <div className="absolute bottom-2 left-2 right-2 flex justify-between opacity-0 group-hover:opacity-100 transition-opacity">
                          {imgIndex > 0 && (
                            <button
                              type="button"
                              onClick={() =>
                                reorderImages(
                                  gemstone.id,
                                  imgIndex,
                                  imgIndex - 1
                                )
                              }
                              className="bg-blue-500 text-white px-2 py-1 rounded text-xs shadow-lg hover:bg-blue-600"
                              title="Move left"
                            >
                              ← Move
                            </button>
                          )}
                          {imgIndex < productImages[gemstone.id].length - 1 && (
                            <button
                              type="button"
                              onClick={() =>
                                reorderImages(
                                  gemstone.id,
                                  imgIndex,
                                  imgIndex + 1
                                )
                              }
                              className="bg-blue-500 text-white px-2 py-1 rounded text-xs shadow-lg hover:bg-blue-600 ml-auto"
                              title="Move right"
                            >
                              Move →
                            </button>
                          )}
                        </div>
                      </div>
                    )
                  )}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Warning */}
      {!canProceed() && csvData.length > 0 && (
        <div className="bg-orange-50 border-l-4 border-orange-400 p-4 rounded">
          <p className="text-sm text-orange-700 font-medium">
            ⚠️ Please upload at least one image for ALL gemstones before
            continuing.
          </p>
        </div>
      )}

      {/* Info Box */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <h4 className="font-semibold text-blue-900 mb-2">Image Upload Tips:</h4>
        <ul className="text-sm text-blue-800 space-y-1">
          <li>• Upload high-quality images showing the gemstone clearly</li>
          <li>• The first image will be used as the main product image</li>
          <li>• Use reorder buttons to change image sequence</li>
          <li>• Maximum 4 images per gemstone</li>
          <li>• Supported formats: PNG, JPG (up to 5MB each)</li>
        </ul>
      </div>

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
              alert("Please upload at least one image for all gemstones.");
              return;
            }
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

export default BulkGemstone2;
