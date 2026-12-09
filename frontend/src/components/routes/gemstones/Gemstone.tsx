import { useLocation, useSearchParams } from "react-router-dom";
import GemstoneFilter2 from "../../gemstone/GemstoneFilter2";
import { useEffect, useRef } from "react";

const Gemstone = () => {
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
  return (
    <div>
      <GemstoneFilter2></GemstoneFilter2>
    </div>
  );
};

export default Gemstone;
