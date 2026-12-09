import { MdClose, MdImage } from "react-icons/md";

const BulkDiamond2 = ({
  csvData,
  setCsvData,
  productImages,
  setProductImages,
  setCurrentStep,
}: any) => {
  // Image upload - maintains exact selection order (max 4 images per diamond)
  const handleImageUpload = (diamondId: string, e: any) => {
    const files: File[] = e.target.files ? Array.from(e.target.files) : [];
    if (files.length === 0) return;

    const current = productImages[diamondId] || [];
    const spaceLeft = 4 - current.length;

    if (spaceLeft <= 0) {
      alert("Maximum 4 images allowed per diamond.");
      return;
    }

    // Take only the files that fit in the remaining space
    const accepted = files.slice(0, spaceLeft);

    setProductImages((prev: any) => ({
      ...prev,
      [diamondId]: [...current, ...accepted],
    }));

    // Reset input to allow re-selecting the same files if needed
    e.target.value = "";
  };

  // Remove image
  const removeImage = (diamondId: string, imgIndex: number) => {
    setProductImages((prev: any) => {
      const imgs = prev[diamondId] || [];
      return {
        ...prev,
        [diamondId]: imgs.filter((_: any, i: number) => i !== imgIndex),
      };
    });
  };

  // Reorder images - move image to new position
  const reorderImages = (
    diamondId: string,
    fromIndex: number,
    toIndex: number
  ) => {
    setProductImages((prev: any) => {
      const imgs = [...(prev[diamondId] || [])];
      const [movedItem] = imgs.splice(fromIndex, 1);
      imgs.splice(toIndex, 0, movedItem);

      return {
        ...prev,
        [diamondId]: imgs,
      };
    });
  };

  // Check if user can continue
  const canProceed = () => {
    return csvData.every((diamond: any) => {
      const imgs = productImages[diamond.id] || [];
      return imgs.length > 0;
    });
  };

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-xl font-bold text-gray-800 mb-4">
          Step 2: Upload Images for Each Diamond
        </h2>
        <p className="text-gray-600 mb-6">
          Upload product images for each diamond (maximum 4 images per diamond)
        </p>

        {csvData.map((diamond: any, index: number) => (
          <div
            key={diamond.id}
            className="mb-8 border-2 border-gray-200 rounded-lg p-6 bg-gray-50"
          >
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-lg font-bold text-gray-800">
                  {index + 1}. {diamond.name}
                </h3>
                <p className="text-sm text-gray-600">
                  Product No: {diamond.productno}
                </p>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-2 text-xs text-gray-500 mt-2">
                  <div>
                    <strong>Shape:</strong> {diamond.shape}
                  </div>
                  <div>
                    <strong>Cut:</strong> {diamond.cut}
                  </div>
                  <div>
                    <strong>Color:</strong> {diamond.color}
                  </div>
                  <div>
                    <strong>Clarity:</strong> {diamond.clarity}
                  </div>
                  <div>
                    <strong>Carat:</strong> {diamond.carat}
                  </div>
                  <div>
                    <strong>Price:</strong> ₹{diamond.baseprice}
                  </div>
                  <div>
                    <strong>Stock:</strong> {diamond.stockqty || 1}
                  </div>
                  <div>
                    <strong>Status:</strong> {diamond.status || "Active"}
                  </div>
                </div>
              </div>
              <span className="text-xs text-gray-500 bg-gray-100 px-3 py-1 rounded-full">
                {productImages[diamond.id]?.length || 0}/4 images
              </span>
            </div>

            {/* IMAGE UPLOAD */}
            <div>
              <label className="block text-sm font-medium mb-2">
                Product Images <span className="text-red-500">*</span>
              </label>

              {(!productImages[diamond.id] ||
                productImages[diamond.id].length < 4) && (
                <label className="flex items-center justify-center w-full px-4 py-6 border-2 border-dashed rounded-lg cursor-pointer hover:border-[#d4af37] transition-colors">
                  <div className="text-center">
                    <MdImage className="mx-auto text-4xl text-gray-400 mb-2" />
                    <span className="text-sm text-gray-600 font-medium">
                      Click to upload images for {diamond.name}
                    </span>
                    <p className="text-xs text-gray-500 mt-1">
                      Maximum 4 images (PNG, JPG)
                    </p>
                  </div>
                  <input
                    type="file"
                    multiple
                    accept="image/*"
                    onChange={(e) => handleImageUpload(diamond.id, e)}
                    className="hidden"
                  />
                </label>
              )}

              {/* PREVIEW */}
              {productImages[diamond.id]?.length > 0 && (
                <div className="grid grid-cols-4 gap-3 mt-3">
                  {productImages[diamond.id].map(
                    (file: File, imgIndex: number) => (
                      <div
                        key={imgIndex}
                        className="relative group aspect-square"
                      >
                        <img
                          src={URL.createObjectURL(file)}
                          alt={`${diamond.name} ${imgIndex + 1}`}
                          className="w-full h-full object-cover rounded-lg border"
                        />
                        {/* Order Badge */}
                        <div className="absolute top-1 left-1 bg-[#d4af37] text-white text-xs font-bold w-6 h-6 rounded-full flex items-center justify-center shadow-md">
                          {imgIndex + 1}
                        </div>
                        {/* Remove Button */}
                        <button
                          type="button"
                          onClick={() => removeImage(diamond.id, imgIndex)}
                          className="absolute top-1 right-1 bg-red-500 text-white p-1.5 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                        >
                          <MdClose size={16} />
                        </button>
                        {/* Reorder Controls */}
                        {imgIndex > 0 && (
                          <button
                            type="button"
                            onClick={() =>
                              reorderImages(diamond.id, imgIndex, imgIndex - 1)
                            }
                            className="absolute bottom-1 left-1 bg-blue-500 text-white p-1 rounded text-xs opacity-0 group-hover:opacity-100 transition-opacity"
                            title="Move left"
                          >
                            ←
                          </button>
                        )}
                        {imgIndex < productImages[diamond.id].length - 1 && (
                          <button
                            type="button"
                            onClick={() =>
                              reorderImages(diamond.id, imgIndex, imgIndex + 1)
                            }
                            className="absolute bottom-1 right-1 bg-blue-500 text-white p-1 rounded text-xs opacity-0 group-hover:opacity-100 transition-opacity"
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
        ))}
      </div>

      {/* Warning */}
      {!canProceed() && csvData.length > 0 && (
        <div className="bg-orange-50 border-l-4 border-orange-400 p-4 rounded">
          <p className="text-sm text-orange-700 font-medium">
            ⚠️ Please upload at least one image for ALL diamonds before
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
              alert("Please upload images for all diamonds.");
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

export default BulkDiamond2;
