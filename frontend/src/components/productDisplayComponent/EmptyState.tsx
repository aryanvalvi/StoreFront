const EmptyState = ({ onClearFilters }: { onClearFilters: () => void }) => (
  <div className="text-center py-20">
    <p className="text-gray-500 text-lg">No products found</p>
    <button
      onClick={onClearFilters}
      className="mt-4 px-6 py-2 bg-[#523A25] text-white rounded-lg hover:bg-[#6b4d30]"
    >
      Clear Filters
    </button>
  </div>
);

export default EmptyState;
