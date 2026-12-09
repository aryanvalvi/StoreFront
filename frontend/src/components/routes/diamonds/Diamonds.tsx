import { useLocation, useSearchParams } from "react-router-dom";
import DiamondFilteration2 from "../../Diamonds/DiamondFilteration2";
import { useEffect, useRef } from "react";

const Diamonds = () => {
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
  useEffect(() => {
    return () => {
      // Don't clear if we're navigating to a product detail page
      if (!location.pathname.includes("/products/")) {
        sessionStorage.removeItem("productsScrollY");
      }
    };
  }, [location.pathname]);
  return (
    <div>
      {" "}
      <DiamondFilteration2></DiamondFilteration2>
    </div>
  );
};

export default Diamonds;
