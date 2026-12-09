import React, { useState, useEffect, useRef } from "react";
import {
  FaSearch,
  FaTimes,
  FaBox,
  FaTags,
  FaLayerGroup,
  FaGem,
} from "react-icons/fa";

const SearchComponent = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [results, setResults] = useState<any>(null);
  const [isSearching, setIsSearching] = useState(false);
  const [showResults, setShowResults] = useState(false);
  const debounceTimerRef = useRef<any>(null);
  const searchInputRef = useRef<any>(null);

  // Debounced search function
  useEffect(() => {
    if (searchQuery.trim().length === 0) {
      setResults(null);
      setShowResults(false);
      return;
    }

    setIsSearching(true);

    // Clear previous timer
    if (debounceTimerRef.current) {
      clearTimeout(debounceTimerRef.current);
    }

    // Set new timer for 1-1.5 seconds
    debounceTimerRef.current = setTimeout(async () => {
      try {
        // Using fetch to call your API
        const response = await fetch(
          `http://localhost:5000/search?q=${encodeURIComponent(searchQuery)}`
        );
        const data = await response.json();

        console.log("Search results:", data); // Debug log

        if (data.success) {
          setResults(data.results);
          setShowResults(true);
        }
      } catch (error) {
        console.error("Search error:", error);
      } finally {
        setIsSearching(false);
      }
    }, 1200); // 1.2 seconds delay

    return () => {
      if (debounceTimerRef.current) {
        clearTimeout(debounceTimerRef.current);
      }
    };
  }, [searchQuery]);

  const handleClearSearch = () => {
    setSearchQuery("");
    setResults(null);
    setShowResults(false);
    searchInputRef.current?.focus();
  };

  const handleResultClick = (url: any) => {
    // Navigate to the product/category page
    window.location.href = url;
  };

  const getTypeIcon = (type: any) => {
    switch (type) {
      case "product":
        return <FaBox className="w-4 h-4" />;
      case "diamond":
      case "gemstone":
        return <FaGem className="w-4 h-4" />;
      case "category":
        return <FaLayerGroup className="w-4 h-4" />;
      case "subcategory":
        return <FaTags className="w-4 h-4" />;
      default:
        return <FaSearch className="w-4 h-4" />;
    }
  };

  const getTypeColor = (type: any) => {
    switch (type) {
      case "product":
        return "text-blue-600 bg-blue-50";
      case "diamond":
        return "text-purple-600 bg-purple-50";
      case "gemstone":
        return "text-pink-600 bg-pink-50";
      case "category":
        return "text-green-600 bg-green-50";
      case "subcategory":
        return "text-orange-600 bg-orange-50";
      default:
        return "text-gray-600 bg-gray-50";
    }
  };

  const allResults = results
    ? [
        ...(results.categories || []),
        ...(results.subcategories || []),
        ...(results.products || []),
        ...(results.diamonds || []),
        ...(results.gemstones || []),
      ]
    : [];

  return (
    <div className="w-full max-w-2xl mx-auto p-4 mt-30">
      {/* Search Input */}
      <div className="relative">
        <div className="relative">
          <FaSearch className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
          <input
            ref={searchInputRef}
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search for rings, diamonds, categories..."
            className="w-full pl-12 pr-12 py-3 border-2 border-gray-300 rounded-lg focus:border-blue-500 focus:outline-none text-gray-900 placeholder-gray-400"
          />
          {searchQuery && (
            <button
              onClick={handleClearSearch}
              className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
            >
              <FaTimes className="w-5 h-5" />
            </button>
          )}
        </div>

        {/* Loading Indicator */}
        {isSearching && (
          <div className="absolute right-14 top-1/2 transform -translate-y-1/2">
            <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-blue-500"></div>
          </div>
        )}
      </div>

      {/* Search Results Dropdown */}
      {showResults && allResults.length > 0 && (
        <div className="mt-2 bg-white rounded-lg shadow-xl border border-gray-200 max-h-96 overflow-y-auto">
          <div className="p-2">
            <div className="text-xs font-semibold text-gray-500 px-3 py-2">
              {allResults.length} results found
            </div>

            {allResults.map((result, index) => (
              <button
                key={`${result.type}-${result.id}-${index}`}
                onClick={() => handleResultClick(result.url)}
                className="w-full flex items-center gap-3 p-3 hover:bg-gray-50 rounded-lg transition-colors text-left"
              >
                {/* Result Icon */}
                <div
                  className={`flex-shrink-0 w-10 h-10 rounded-lg flex items-center justify-center ${getTypeColor(
                    result.type
                  )}`}
                >
                  {getTypeIcon(result.type)}
                </div>

                {/* Result Image (for products/diamonds/gemstones) */}
                {result.image && (
                  <div className="flex-shrink-0 w-12 h-12 rounded-lg overflow-hidden bg-gray-100">
                    <img
                      src={result.image}
                      alt={result.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}

                {/* Result Info */}
                <div className="flex-1 min-w-0">
                  <div className="font-medium text-gray-900 truncate">
                    {result.title}
                  </div>
                  <div className="text-sm text-gray-500 truncate">
                    {result.subtitle}
                  </div>
                </div>

                {/* Price (for products) */}
                {result.price && (
                  <div className="flex-shrink-0 text-right">
                    <div className="font-semibold text-gray-900">
                      ${result.price.toLocaleString()}
                    </div>
                  </div>
                )}

                {/* Type Badge */}
                <div className="flex-shrink-0">
                  <span
                    className={`text-xs px-2 py-1 rounded-full font-medium capitalize ${getTypeColor(
                      result.type
                    )}`}
                  >
                    {result.type}
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* No Results */}
      {showResults && allResults.length === 0 && !isSearching && (
        <div className="mt-2 bg-white rounded-lg shadow-xl border border-gray-200 p-8 text-center">
          <div className="text-gray-400 mb-2">
            <FaSearch className="w-12 h-12 mx-auto" />
          </div>
          <div className="text-gray-600 font-medium">No results found</div>
          <div className="text-sm text-gray-500 mt-1">
            Try searching with different keywords
          </div>
        </div>
      )}

      {/* Demo Instructions */}
      <div className="mt-8 p-4 bg-blue-50 rounded-lg border border-blue-200">
        <h3 className="font-semibold text-blue-900 mb-2">How it works:</h3>
        <ul className="text-sm text-blue-800 space-y-1">
          <li>• Type "ring" or "r" in the search box</li>
          <li>• Wait 1-1.5 seconds for results to appear</li>
          <li>• Click on any result to navigate to that page</li>
          <li>
            • Results include products, categories, subcategories, diamonds, and
            gemstones
          </li>
        </ul>
      </div>
    </div>
  );
};

export default SearchComponent;
