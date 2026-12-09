import { useSearchParams, useLocation } from "react-router-dom";
import { useEffect, useRef } from "react";
import ProductsDisplay from "../../productDisplayComponent/ProductsDisplay";

const Product = () => {
  const [searchParams] = useSearchParams();
  const location = useLocation();
  const isFirst = searchParams.get("first");
  const hasRestoredScroll = useRef(false);

  useEffect(() => {
    // If it's a fresh visit (first=yes), scroll to top
    if (isFirst === "yes") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      sessionStorage.removeItem("productsScrollY");
      hasRestoredScroll.current = true;
      return;
    }

    // Restore scroll position when navigating back
    if (!hasRestoredScroll.current) {
      const savedScroll = sessionStorage.getItem("productsScrollY");
      if (savedScroll) {
        // Use setTimeout to ensure DOM is fully rendered
        setTimeout(() => {
          window.scrollTo({ top: Number(savedScroll), behavior: "auto" });
          hasRestoredScroll.current = true;
        }, 100);
      }
    }
  }, [isFirst]);

  // Clean up scroll position when navigating away
  useEffect(() => {
    return () => {
      // Don't clear if we're navigating to a product detail page
      if (!location.pathname.includes("/products/")) {
        sessionStorage.removeItem("productsScrollY");
      }
    };
  }, [location.pathname]);

  return (
    <ProductsDisplay
      category="products"
      title="All Products"
      apiEndpoint="/get-all-products"
      filterOptionsEndpoint="/get-filter-options"
    />
  );
};

export default Product;
