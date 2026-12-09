const ErrorState = ({
  error,
  onRetry,
}: {
  error: string;
  onRetry: () => void;
}) => (
  <div className="max-w-[1920px] mx-auto text-center py-20">
    <div className="text-red-500 mb-4">
      <svg
        className="w-16 h-16 mx-auto"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
        />
      </svg>
    </div>
    <p className="text-gray-700 text-lg mb-4">Error loading products</p>
    <p className="text-gray-500 mb-6">{error}</p>
    <button
      onClick={onRetry}
      className="px-6 py-2 bg-[#523A25] text-white rounded-lg hover:bg-[#6b4d30]"
    >
      Try Again
    </button>
  </div>
);

export default ErrorState;
