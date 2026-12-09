import { useMemo } from "react";
import type { Pagination as PaginationType } from "./ProductsDisplay";

interface PaginationProps {
  pagination: PaginationType;
  onPageChange: (page: number) => void;
}

const Pagination = ({ pagination, onPageChange }: PaginationProps) => {
  const pageNumbers = useMemo(() => {
    const { currentPage, totalPages } = pagination;
    const delta = 2; // Number of pages to show on each side of the current page
    const range = [];
    const rangeWithDots: any = [];
    let l: any;

    for (let i = 1; i <= totalPages; i++) {
      if (
        i === 1 ||
        i === totalPages ||
        (i >= currentPage - delta && i <= currentPage + delta)
      ) {
        range.push(i);
      }
    }

    range.forEach((i) => {
      if (l) {
        if (i - l === 2) {
          rangeWithDots.push(l + 1);
        } else if (i - l !== 1) {
          rangeWithDots.push("...");
        }
      }
      rangeWithDots.push(i);
      l = i;
    });

    return rangeWithDots;
  }, [pagination.currentPage, pagination.totalPages]);

  return (
    <div className="flex justify-center items-center gap-2 mt-12">
      <button
        onClick={() => onPageChange(pagination.currentPage - 1)}
        disabled={!pagination.hasPreviousPage}
        className="px-4 py-2 border border-gray-300 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:border-[#523A25] transition-colors"
      >
        Previous
      </button>

      <div className="flex gap-2">
        {pageNumbers.map((pageNum: any, index: any) => (
          <button
            key={index}
            onClick={() => typeof pageNum === "number" && onPageChange(pageNum)}
            disabled={typeof pageNum !== "number"}
            className={`px-4 py-2 border rounded-lg transition-colors ${
              pageNum === pagination.currentPage
                ? "bg-[#523A25] text-white border-[#523A25]"
                : typeof pageNum === "number"
                ? "border-gray-300 hover:border-[#523A25]"
                : "border-transparent cursor-default"
            }`}
          >
            {pageNum}
          </button>
        ))}
      </div>

      <button
        onClick={() => onPageChange(pagination.currentPage + 1)}
        disabled={!pagination.hasNextPage}
        className="px-4 py-2 border border-gray-300 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:border-[#523A25] transition-colors"
      >
        Next
      </button>
    </div>
  );
};

export default Pagination;
