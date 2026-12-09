import { Routes, Route, useLocation } from "react-router-dom";
import Navbar from "./components/topbar/Navbar";
import Authinitializer from "./components/protected/Authinitializer";
import ProtectedRoute from "./components/protected/ProtectedRoute";
import Home from "./components/routes/home/Home";
import SuperDashboard from "./components/routes/superDashboard/SuperDashboard";
import CheckoutPage from "./components/checkout/CheckoutPage";
import Dashboard from "./components/routes/dashboard/Dashboard";
import Diamonds from "./components/routes/diamonds/Diamonds";
import DiamondsDynamic from "./components/routes/diamonds/DiamondsDynamic";
import Gemstone from "./components/routes/gemstones/Gemstone";
import Guide from "./components/routes/guide/Guide";
import Login from "./components/routes/login/Login";
import Products from "./components/routes/products/Products";
import ProductsDynamic from "./components/routes/products/ProductsDynamic";
import Rings from "./components/routes/products/rings/Rings";
import RingsDynamic from "./components/routes/products/rings/RingsDynamic";
import Bracelets from "./components/routes/products/bracelets/Bracelets";
import Necklaces from "./components/routes/products/necklaces/Necklaces";
import Signup from "./components/routes/signup/Signup";
import "./App.css";
import SearchComponent from "./components/test/SearchComponent";
import SearchResult from "./components/routes/products/search/SearchResult";
import Footer from "./components/routes/home/Footer";
const App = () => {
  const location = useLocation();
  const isSuperDashboard = location.pathname.includes("/super-dashboard");

  return (
    <Authinitializer>
      {!isSuperDashboard && <Navbar />}

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/super-dashboard" element={<SuperDashboard />} />
        <Route path="/checkout" element={<CheckoutPage />} />

        <Route
          path="/dashboard/*"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />

        <Route path="/diamonds" element={<Diamonds />} />
        <Route path="/diamonds/:id" element={<DiamondsDynamic />} />
        <Route path="/gemstones" element={<Gemstone />} />
        <Route path="/gemstones/:id" element={<Gemstone />} />
        <Route path="/guide" element={<Guide />} />
        <Route path="/login" element={<Login />} />
        <Route path="/products" element={<Products />} />
        <Route path="/search" element={<SearchResult />} />
        <Route path="/products/:id" element={<ProductsDynamic />} />
        <Route path="/products/rings" element={<Rings />} />
        <Route path="/products/rings/:id" element={<RingsDynamic />} />
        <Route path="/products/bracelets" element={<Bracelets />} />
        <Route path="/products/necklaces" element={<Necklaces />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/test" element={<SearchComponent />} />
      </Routes>
      {!isSuperDashboard && <Footer />}
    </Authinitializer>
  );
};

export default App;
