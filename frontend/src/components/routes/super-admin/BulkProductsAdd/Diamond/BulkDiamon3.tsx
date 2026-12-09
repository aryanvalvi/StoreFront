import { useState } from "react";
import { MdCheckCircle, MdImage } from "react-icons/md";

const BulkDiamond3 = ({ csvData, productImages, setCurrentStep }: any) => {
  const [loading, setLoading] = useState(false);
  const API_URL = import.meta.env.VITE_API_URL_API;

  const handleSubmit = async () => {
    setLoading(true);

    try {
      const formData = new FormData();

      // Prepare diamonds payload
      const diamondsPayload = csvData.map((diamond: any) => ({
        productNo: diamond.productno,
        name: diamond.name,
        description: diamond.description || "",
        shape: diamond.shape,
        cut: diamond.cut,
        color: diamond.color,
        clarity: diamond.clarity,
        carat: diamond.carat,
        basePrice: diamond.baseprice,
        status: diamond.status || "Active",
        stockQty: diamond.stockqty || 1,
        diamondId: diamond.id, // Important for matching images
      }));

      formData.append("diamondsData", JSON.stringify(diamondsPayload));

      // Attach images for each diamond
      csvData.forEach((diamond: any) => {
        const images = productImages[diamond.id] || [];

        images.forEach((file: File) => {
          const fieldName = `image_${diamond.id}`;
          formData.append(fieldName, file);
        });
      });

      console.log("===== SUBMITTING TO BACKEND =====");
      console.log("Total diamonds:", csvData.length);
      for (const pair of formData.entries()) {
        console.log(pair[0], typeof pair[1] === "object" ? "File" : pair[1]);
      }

      const response = await fetch(`${API_URL}/diamonds/bulk`, {
        method: "POST",
        credentials: "include",
        body: formData,
      });

      const result = await response.json();

      if (result.success) {
        alert(
          `✅ Successfully created ${result.data.successful.length} diamonds!`
        );

        // Show failed items if any
        if (result.data.failed.length > 0) {
          let failedMsg = "\n\n⚠️ Failed items:\n";
          result.data.failed.forEach((item: any) => {
            failedMsg += `\n• ${item.productNo} - ${item.name}: ${item.reason}`;
          });
          alert(failedMsg);
        }

        // Optional: redirect or reset form
        window.location.reload(); // or navigate to diamonds page
      } else {
        alert(`❌ Error: ${result.message}`);
      }
    } catch (error) {
      console.error("❌ Upload error:", error);
      alert("Failed to upload diamonds. Check console for details.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-xl font-bold text-gray-800 mb-4">
          Step 3: Review & Submit
        </h2>

        <div className="space-y-6">
          {csvData.map((diamond: any, index: number) => {
            const images = productImages[diamond.id] || [];

            return (
              <div
                key={diamond.id}
                className="border-2 border-gray-200 rounded-lg p-5 bg-gray-50"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <h3 className="font-bold text-gray-800 text-lg mb-2">
                      {index + 1}. {diamond.name}
                    </h3>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-2 text-sm text-gray-600 mb-3">
                      <div>
                        <strong>Product No:</strong> {diamond.productno}
                      </div>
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
                        <strong>Base Price:</strong> ₹{diamond.baseprice}
                      </div>
                      <div>
                        <strong>Stock:</strong> {diamond.stockqty || 1}
                      </div>
                      <div>
                        <strong>Status:</strong> {diamond.status || "Active"}
                      </div>
                    </div>

                    {diamond.description && (
                      <div className="text-xs text-gray-500 mt-2 bg-white p-2 rounded">
                        <strong>Description:</strong> {diamond.description}
                      </div>
                    )}

                    {/* Image Preview Thumbnails */}
                    {images.length > 0 && (
                      <div className="mt-3">
                        <div className="flex gap-2">
                          {images.map((file: File, imgIdx: number) => (
                            <div
                              key={imgIdx}
                              className="relative w-16 h-16 rounded border"
                            >
                              <img
                                src={URL.createObjectURL(file)}
                                alt={`Preview ${imgIdx + 1}`}
                                className="w-full h-full object-cover rounded"
                              />
                              <div className="absolute -top-1 -right-1 bg-[#d4af37] text-white text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center">
                                {imgIdx + 1}
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="flex items-center gap-2 ml-4">
                    <MdCheckCircle
                      className={`text-2xl ${
                        images.length > 0 ? "text-green-500" : "text-gray-300"
                      }`}
                    />
                    <MdImage className="text-gray-400" />
                    <span className="text-sm font-medium">
                      {images.length} images
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <div className="text-2xl font-bold text-blue-900">
            {csvData.length}
          </div>
          <div className="text-sm text-blue-700">Total Diamonds</div>
        </div>
        <div className="bg-green-50 border border-green-200 rounded-lg p-4">
          <div className="text-2xl font-bold text-green-900">
            {csvData.reduce(
              (sum: number, diamond: any) =>
                sum + (productImages[diamond.id]?.length || 0),
              0
            )}
          </div>
          <div className="text-sm text-green-700">Total Images</div>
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
            : `Submit All (${csvData.length} diamonds)`}
        </button>
      </div>
    </div>
  );
};

export default BulkDiamond3;
