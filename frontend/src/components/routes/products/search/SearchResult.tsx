import React, { useEffect, useState } from "react";
import ProductsDisplay from "../../../productDisplayComponent/ProductsDisplay";
import { useNavigate, useSearchParams } from "react-router-dom";

const SearchResult = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [key, setKey] = useState(0);

  // Get search query parameter from URL
  const searchQuery = searchParams.get("q") || searchParams.get("search");

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    // Force re-render when URL parameters change
    setKey((prev) => prev + 1);
  }, [searchParams]);

  // If no search query, redirect to products page
  useEffect(() => {
    if (!searchQuery) {
      navigate("/products");
    }
  }, [searchQuery, navigate]);

  return (
    <div>
      <ProductsDisplay
        key={key}
        category="products"
        title={`Search Results for "${searchQuery}"`}
        apiEndpoint="/search/product" // Use search endpoint
        filterOptionsEndpoint="/products/filter-options"
        searchParams={{ q: searchQuery }} // Make sure to pass 'q' for search query
        isSearchMode={true} // Add flag to indicate search mode
      />
    </div>
  );
};

export default SearchResult;
