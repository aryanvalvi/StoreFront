import React, { useEffect, useState, useRef } from "react";
import Top from "./Top";
import {
  AiOutlineShopping,
  AiOutlineUser,
  AiOutlineMenu,
  AiOutlineClose,
} from "react-icons/ai";
import { motion, AnimatePresence } from "motion/react";
import {
  FaSearch,
  FaTimes,
  FaBox,
  FaTags,
  FaLayerGroup,
  FaGem,
} from "react-icons/fa";
import { Link, useNavigate, useLocation } from "react-router-dom";
import {
  useAppDispatch,
  useAppSelector,
} from "../../ReduxStore/hook/ReduxCustomHook";
import { getItemImage } from "../dashboard/utils/getImage";

const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  // Search state from SearchComponent
  const [searchQuery, setSearchQuery] = useState("");
  const [results, setResults] = useState<any>(null);
  const [isSearching, setIsSearching] = useState(false);
  const [showResults, setShowResults] = useState(false);
  const [searchFocused, setSearchFocused] = useState(false);
  const debounceTimerRef = useRef<any>(null);
  const searchInputRef = useRef<any>(null);
  const navbarRef = useRef<any>(null);

  const navigate = useNavigate();
  const location = useLocation(); // Add this to detect route changes
  const dispatch = useAppDispatch();
  const cartData = useAppSelector((state) => state.cartSlice);
  const authState = useAppSelector((state) => state.authReducer);

  // Access user data properly
  const user = authState?.user?.data;
  const isLoggedIn = Boolean(user?.id);

  const navigationItems = [
    {
      name: "Ring",
      submenu: [
        { name: "Bridal Rings", href: "/products/rings?type=Bridal Ring" },
        { name: "Designer Rings", href: "/products/rings?type=Designer Ring" },
      ],
      href: "/products/rings",
    },
    {
      name: "Necklace",
      submenu: [
        {
          name: "Half Necklaces",
          href: "/products/necklaces?type=Half Necklace",
        },
        {
          name: "Heart Pendants",
          href: "/products/necklaces?type=Heart Pendant",
        },
      ],
      href: "/products/necklaces",
    },
    {
      name: "Bracelet",
      submenu: [{ name: "Bangles", href: "/products/bracelets?type=bangle" }],
      href: "/products/bracelets",
    },
    {
      name: "Diamond",
      // submenu: [
      //   { name: "Natural Diamonds", href: "/diamonds/natural" },
      //   { name: "Lab Grown", href: "/diamonds/lab-grown" },
      // ],
      href: "/diamonds",
    },
    {
      name: "Gemstone",
      // submenu: [
      //   { name: "Natural Diamonds", href: "/gemstone/natural" },
      //   { name: "Lab Grown", href: "/gemstone/lab-grown" },
      // ],
      href: "/gemstones",
    },
  ];

  // Reset search state when route changes
  useEffect(() => {
    handleClearSearch();
    setSearchFocused(false);
  }, [location.pathname]);

  // Debounced search function from SearchComponent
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
    const API_URL = import.meta.env.VITE_API_URL_API;
    // Set new timer for 1-1.5 seconds
    debounceTimerRef.current = setTimeout(async () => {
      try {
        // Using fetch to call your API
        const response = await fetch(
          `${API_URL}/search?q=${encodeURIComponent(searchQuery)}`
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

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const closeMobileMenu = () => setMobileOpen(false);

  const handleClearSearch = () => {
    setSearchQuery("");
    setResults(null);
    setShowResults(false);
    if (searchInputRef.current) {
      searchInputRef.current.blur(); // Blur the input to reset focus state
    }
  };

  const handleResultClick = (url: any, result: any) => {
    // Navigate to the product/category page

    if (result.type === "category" || result.type === "subcategory") {
      navigate(`/search?search=${result.title}`);
    } else {
      navigate(url);
    }
    console.log(
      "user clicked on this",
      url,
      "and the result is",
      result,
      "and the title is",
      result.title
    );
    handleClearSearch();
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
    <div className="fixed top-0 left-0 right-0 z-50">
      {/* Top Banner - Hidden when scrolled */}
      <motion.div
        initial={{ height: "auto", opacity: 1 }}
        animate={{
          height: isScrolled ? 0 : "auto",
          opacity: isScrolled ? 0 : 1,
        }}
        transition={{ duration: 0.3, ease: "easeInOut" }}
        className="overflow-hidden"
      >
        <Top />
      </motion.div>

      {/* Main Navbar - Always visible and moves to top */}
      <motion.div
        ref={navbarRef}
        initial={{ opacity: 0, filter: "blur(10px)" }}
        animate={{ opacity: 1, filter: "blur(0px)" }}
        transition={{ duration: 0.3, ease: "easeInOut" }}
        className={` transition-all duration-300 ${
          isScrolled ? "bg-white shadow-lg" : "bg-white"
        }`}
      >
        <div className="flex items-center justify-center flex-col relative z-50 ">
          {/* Main Header */}
          <div className="flex w-full items-center justify-between max-w-[1920px] pl-5 pr-5 lg:pl-10 lg:pr-10 py-1">
            {/* Mobile Hamburger Menu */}
            <div className="lg:hidden flex items-center">
              <button
                onClick={() => setMobileOpen(!mobileOpen)}
                className="text-[#161C2D] p-2"
                aria-label="Open menu"
              >
                <AiOutlineMenu size={28} />
              </button>
            </div>

            {/* Desktop Navigation */}
            <nav className="text-[#161C2D] flex-1 hidden lg:block">
              <ul className="uppercase flex gap-5 font-medium">
                {navigationItems.map((item) => (
                  <Link
                    key={item.name}
                    className="relative text-sm group transition-all duration-300 hover:text-[#523A25] cursor-pointer py-2"
                    onMouseEnter={() => setActiveDropdown(item.name)}
                    onMouseLeave={() => setActiveDropdown(null)}
                    to={item.href}
                  >
                    <li>
                      {item.name}
                      {item.submenu && (
                        <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-[#523A25] transition-all duration-300 group-hover:w-full"></span>
                      )}

                      {/* Dropdown Menu */}
                      <AnimatePresence>
                        {activeDropdown === item.name && item.submenu && (
                          <motion.div
                            initial={{ opacity: 0, y: -10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            transition={{ duration: 0.2, ease: "easeOut" }}
                            className="absolute top-full left-0 mt-2 bg-white shadow-xl rounded-lg py-4 px-6 min-w-[220px] border border-gray-100"
                          >
                            <ul className="flex flex-col gap-3 normal-case font-medium text-sm">
                              {item.submenu?.map((subItem) => (
                                <Link key={subItem.name} to={subItem.href}>
                                  <li className="text-[#161C2D] hover:text-[#523A25] transition-all duration-200 hover:translate-x-1 cursor-pointer whitespace-nowrap">
                                    {subItem.name}
                                  </li>
                                </Link>
                              ))}
                            </ul>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </li>
                  </Link>
                ))}
              </ul>
            </nav>

            {/* Logo - Center */}
            <Link to={"/"}>
              <div className="flex flex-col items-center flex-1 cursor-pointer">
                <img
                  src="/logo.png"
                  height={50}
                  width={50}
                  alt="StoreFront logo"
                  className="max-sm:h-10 max-sm:w-10 object-contain"
                />
                <p className="text-slate-900 font-semibold tracking-wider text-[17px] lg:text-[20px] -mt-2">
                  StoreFront
                </p>
              </div>
            </Link>

            {/* Desktop Right Side Icons */}
            <div className="hidden lg:flex flex-1 items-center justify-end gap-10 text-sm text-md">
              {/* Search Input - Integrated from SearchComponent */}
              <div className="relative w-90">
                <div className="relative">
                  <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                  <input
                    ref={searchInputRef}
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    onFocus={() => setSearchFocused(true)}
                    onBlur={() => {
                      // Delay hiding results to allow clicking on them
                      setTimeout(() => setSearchFocused(false), 200);
                    }}
                    placeholder="Search..."
                    className="w-full pl-9 pr-8 py-2 border border-gray-300 rounded-md focus:border-[#523A25] focus:outline-none text-sm"
                  />
                  {searchQuery && (
                    <button
                      onClick={handleClearSearch}
                      className="absolute right-2 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                    >
                      <FaTimes className="w-4 h-4" />
                    </button>
                  )}
                </div>

                {/* Loading Indicator */}
                {isSearching && (
                  <div className="absolute right-8 top-1/2 transform -translate-y-1/2">
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-[#523A25]"></div>
                  </div>
                )}

                {/* Search Results Dropdown */}
                <AnimatePresence>
                  {showResults && searchFocused && allResults.length > 0 && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.2 }}
                      className="absolute top-full left-0 right-0 mt-1 bg-white rounded-lg shadow-xl border border-gray-200 max-h-80 overflow-y-auto z-50"
                    >
                      <div className="p-2">
                        <div className="text-xs font-semibold text-gray-500 px-3 py-2">
                          {allResults.length} results found
                        </div>

                        {allResults.map((result, index) => (
                          <button
                            key={`${result.type}-${result.id}-${index}`}
                            onClick={() =>
                              handleResultClick(result.url, result)
                            }
                            className="w-full flex items-center gap-3 p-3 hover:bg-gray-50 rounded-lg transition-colors text-left"
                          >
                            {/* Result Image (for products/diamonds/gemstones) */}
                            {result.image && (
                              <div className="flex-shrink-0 w-10 h-10 rounded-lg overflow-hidden bg-gray-100">
                                <img
                                  src={getItemImage(result.image)}
                                  alt={result.title}
                                  className="w-full h-full object-cover"
                                />
                              </div>
                            )}

                            {/* Result Info */}
                            <div className="flex-1 min-w-0">
                              <div className="font-medium text-gray-900 truncate text-sm">
                                {result.title}
                              </div>
                            </div>

                            {/* Price (for products) */}
                            {result.price && (
                              <div className="flex-shrink-0 text-right">
                                <div className="font-semibold text-gray-900 text-sm">
                                  ${result.price.toLocaleString()}
                                </div>
                              </div>
                            )}
                          </button>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* No Results */}
                <AnimatePresence>
                  {showResults &&
                    searchFocused &&
                    allResults.length === 0 &&
                    !isSearching && (
                      <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.2 }}
                        className="absolute top-full left-0 right-0 mt-1 bg-white rounded-lg shadow-xl border border-gray-200 p-4 text-center z-50"
                      >
                        <div className="text-gray-400 mb-2">
                          <FaSearch className="w-8 h-8 mx-auto" />
                        </div>
                        <div className="text-gray-600 font-medium text-sm">
                          No results found
                        </div>
                        <div className="text-xs text-gray-500 mt-1">
                          Try searching with different keywords
                        </div>
                      </motion.div>
                    )}
                </AnimatePresence>
              </div>

              {/* User Account */}
              <div className="flex items-center gap-1 cursor-pointer transition-all duration-300 hover:text-[#523A25] hover:scale-105">
                {isLoggedIn && user ? (
                  <Link to={"/dashboard"}>
                    <div className="flex flex-col items-center justify-center">
                      <AiOutlineUser size={25} />
                      <p className="text-xs">{user.name}</p>
                    </div>
                  </Link>
                ) : (
                  <Link to={"/login"}>
                    <div className="flex items-center justify-center gap-1">
                      <AiOutlineUser size={25} />
                      <p className="whitespace-nowrap">Login</p>
                    </div>
                  </Link>
                )}
              </div>

              {/* Cart */}
              <Link to={"/checkout"}>
                <div className="flex items-center gap-1 cursor-pointer transition-all duration-300 hover:text-[#523A25] hover:scale-105">
                  <span className="relative">
                    <AiOutlineShopping size={30} />
                    {cartData?.items?.length > 0 && (
                      <span className="bg-[#0E333D] rounded-full h-4.5 w-4.5 text-center absolute -bottom-1 right-0 flex items-center justify-center">
                        <p className="text-[12px] text-white">
                          {cartData.items.length}
                        </p>
                      </span>
                    )}
                  </span>
                  <p className="whitespace-nowrap">Cart</p>
                </div>
              </Link>
            </div>

            {/* Mobile Right Side Icons */}
            <div className="lg:hidden flex items-center gap-4">
              <Link to={"/checkout"}>
                <div className="relative">
                  <AiOutlineShopping size={24} className="cursor-pointer" />
                  {cartData?.items?.length > 0 && (
                    <span className="bg-[#0E333D] rounded-full h-4 w-4 text-center absolute -bottom-1 -right-1 flex items-center justify-center">
                      <p className="text-[10px] text-white">
                        {cartData.items.length}
                      </p>
                    </span>
                  )}
                </div>
              </Link>
            </div>
          </div>

          {/* Mobile Search Bar - Below Main Header */}
          <div className="lg:hidden  w-full px-5 pb-3">
            <div className="relative">
              <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onFocus={() => setSearchFocused(true)}
                onBlur={() => {
                  setTimeout(() => setSearchFocused(false), 200);
                }}
                placeholder="Search products, diamonds, gemstones..."
                className="w-full pl-10 pr-10 py-2.5 border border-gray-300 rounded-lg focus:border-[#523A25] focus:outline-none text-sm"
              />
              {searchQuery && (
                <button
                  onClick={handleClearSearch}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                  <FaTimes className="w-4 h-4" />
                </button>
              )}
              {isSearching && (
                <div className="absolute right-10 top-1/2 transform -translate-y-1/2">
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-[#523A25]"></div>
                </div>
              )}
            </div>
          </div>

          {/* Mobile Search Results - Below Navbar */}
          <AnimatePresence>
            {showResults && searchFocused && allResults.length > 0 && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.2 }}
                className="lg:hidden w-full bg-white border-t border-gray-200 shadow-lg max-h-[60vh] overflow-y-auto"
              >
                <div className="p-3">
                  <div className="text-xs font-semibold text-gray-500 px-2 py-1 mb-2">
                    {allResults.length} results found
                  </div>

                  {allResults.map((result, index) => (
                    <button
                      key={`${result.type}-${result.id}-${index}`}
                      onClick={() => handleResultClick(result.url, result)}
                      className="w-full flex items-center gap-3 p-3 hover:bg-gray-50 rounded-lg transition-colors text-left mb-1"
                    >
                      {/* Result Image */}
                      {result.image && (
                        <div className="flex-shrink-0 w-12 h-12 rounded-lg overflow-hidden bg-gray-100">
                          <img
                            src={getItemImage(result.image)}
                            alt={result.title}
                            className="w-full h-full object-cover"
                          />
                        </div>
                      )}

                      {/* Result Info */}
                      <div className="flex-1 min-w-0">
                        <div className="font-medium text-gray-900 text-sm">
                          {result.title}
                        </div>
                        {result.price && (
                          <div className="text-xs text-gray-600 mt-1">
                            ${result.price.toLocaleString()}
                          </div>
                        )}
                      </div>
                    </button>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Mobile No Results - Below Navbar */}
          <AnimatePresence>
            {showResults &&
              searchFocused &&
              allResults.length === 0 &&
              !isSearching && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.2 }}
                  className="lg:hidden w-full bg-white border-t border-gray-200 shadow-lg p-6 text-center"
                >
                  <div className="text-gray-400 mb-2">
                    <FaSearch className="w-8 h-8 mx-auto" />
                  </div>
                  <div className="text-gray-600 font-medium text-sm">
                    No results found
                  </div>
                  <div className="text-xs text-gray-500 mt-1">
                    Try searching with different keywords
                  </div>
                </motion.div>
              )}
          </AnimatePresence>

          {/* Mobile Sidebar Menu */}
          <AnimatePresence>
            {mobileOpen && (
              <>
                {/* Overlay */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="fixed inset-0 h-screen bg-black/50 z-[9998] lg:hidden"
                  onClick={closeMobileMenu}
                />

                {/* Sidebar */}
                <motion.div
                  initial={{ x: "-100%" }}
                  animate={{ x: 0 }}
                  exit={{ x: "-100%" }}
                  transition={{ duration: 0.3, ease: "easeInOut" }}
                  className="fixed top-0 left-0 h-screen w-[280px] bg-white z-[9999] shadow-2xl lg:hidden overflow-y-auto"
                >
                  {/* Header */}
                  <div className="flex items-center justify-between p-5 border-b border-gray-200">
                    <p className="text-[#523A25] font-bold text-[24px]">Menu</p>
                    <button
                      onClick={closeMobileMenu}
                      className="text-[#161C2D] p-2"
                      aria-label="Close menu"
                    >
                      <AiOutlineClose size={24} />
                    </button>
                  </div>

                  {/* Navigation Links */}
                  <nav className="p-5">
                    <ul className="flex flex-col gap-4 font-medium text-[#161C2D] uppercase">
                      {navigationItems.map((item) => (
                        <li key={item.name}>
                          <div
                            className="cursor-pointer hover:text-[#523A25] transition-all duration-300 hover:translate-x-1"
                            onClick={() =>
                              setActiveDropdown(
                                activeDropdown === item.name ? null : item.name
                              )
                            }
                          >
                            {item.name}
                          </div>

                          {/* Mobile Submenu */}
                          <AnimatePresence>
                            {activeDropdown === item.name && item.submenu && (
                              <motion.ul
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: "auto", opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                transition={{ duration: 0.3 }}
                                className="overflow-hidden pl-4 mt-2 flex flex-col gap-2 normal-case font-medium text-sm"
                              >
                                {item.submenu?.map((subItem) => (
                                  <Link key={subItem.name} to={subItem.href}>
                                    <li
                                      className="text-[#161C2D] hover:text-[#523A25] transition-colors cursor-pointer"
                                      onClick={closeMobileMenu}
                                    >
                                      {subItem.name}
                                    </li>
                                  </Link>
                                ))}
                              </motion.ul>
                            )}
                          </AnimatePresence>
                        </li>
                      ))}
                    </ul>

                    {/* Divider */}
                    <div className="border-t border-gray-200 my-6"></div>

                    {/* User Actions */}
                    <div className="flex flex-col gap-4">
                      {isLoggedIn && user ? (
                        <Link to="/dashboard" onClick={closeMobileMenu}>
                          <div className="flex items-center gap-3 cursor-pointer hover:text-[#523A25] transition-colors">
                            <AiOutlineUser size={24} />
                            <p className="font-medium">{user.name}</p>
                          </div>
                        </Link>
                      ) : (
                        <Link to="/login" onClick={closeMobileMenu}>
                          <div className="flex items-center gap-3 cursor-pointer hover:text-[#523A25] transition-colors">
                            <AiOutlineUser size={24} />
                            <p className="font-medium">Log in</p>
                          </div>
                        </Link>
                      )}
                      <Link to="/checkout" onClick={closeMobileMenu}>
                        <div className="flex items-center gap-3 cursor-pointer hover:text-[#523A25] transition-colors">
                          <AiOutlineShopping size={24} />
                          <p className="font-medium">
                            Cart ({cartData?.items?.length || 0})
                          </p>
                        </div>
                      </Link>
                    </div>
                  </nav>
                </motion.div>
              </>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </div>
  );
};

export default Navbar;
