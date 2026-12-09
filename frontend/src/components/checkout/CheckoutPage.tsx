"use client";
import React, { useState } from "react";
import { motion } from "motion/react";
import {
  AiOutlineLeft,
  AiOutlineShoppingCart,
  AiOutlineCheckCircle,
  AiOutlineCreditCard,
  AiOutlineHome,
  AiOutlineDelete,
} from "react-icons/ai";
import { BsTruck } from "react-icons/bs";
import { MdOutlinePayment } from "react-icons/md";
import {
  useAppDispatch,
  useAppSelector,
} from "../../ReduxStore/hook/ReduxCustomHook";
import {
  clearCart,
  decrementQuantity,
  incrementQuantity,
  removeFromCart,
} from "../../ReduxStore/slices/cart";
import { Link } from "react-router-dom";

const CheckoutPage = () => {
  const [currentStep, setCurrentStep] = useState(1);

  // Get cart data from Redux
  const cartData = useAppSelector((state) => state.cartSlice);
  const dispatch = useAppDispatch();

  console.log("cart data is ", cartData);

  // Convert variants object to array if needed (non-mutating)
  const normalizeCartItems = (items: any) => {
    if (!items) return [];

    const list = Array.isArray(items) ? items : Object.values(items);

    return list.map((item: any) => {
      return {
        ...item,
        variants: item.variants
          ? Array.isArray(item.variants)
            ? item.variants
            : Object.values(item.variants)
          : undefined,
      };
    });
  };

  const cartItems = normalizeCartItems(cartData?.items || cartData);

  const [formData, setFormData] = useState({
    // Shipping Info
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    pincode: "",
    // Payment Info
    cardNumber: "",
    cardName: "",
    expiryDate: "",
    cvv: "",
    paymentMethod: "card",
  });

  const steps = [
    { number: 1, title: "Cart", icon: AiOutlineShoppingCart },
    { number: 2, title: "Shipping", icon: AiOutlineHome },
    { number: 3, title: "Payment", icon: AiOutlineCreditCard },
    { number: 4, title: "Confirmation", icon: AiOutlineCheckCircle },
  ];

  const handleInputChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const calculateSubtotal = () => {
    return cartItems.reduce((total, item) => {
      const price = item.price || 0;
      const quantity = item.quantity || 1;
      return total + price * quantity;
    }, 0);
  };

  const shippingCost = 0;
  const taxRate = 0.03; // 3% tax
  const tax = calculateSubtotal() * taxRate;
  const codFee = formData.paymentMethod === "cod" ? 50 : 0;
  const total = calculateSubtotal() + shippingCost + tax + codFee;

  const handleNextStep = () => {
    if (currentStep < 4) setCurrentStep(currentStep + 1);
  };

  const handlePrevStep = () => {
    if (currentStep > 1) setCurrentStep(currentStep - 1);
  };
  const Api = import.meta.env.VITE_API_URL_API;
  const orderPlace = async () => {
    try {
      const res = await fetch(`${Api}/orders`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify({ formData, cartItems }),
      });
      const data = await res.json();
      console.log(data);

      if (data.success) {
        // Check if server recalculated different price
        const clientTotal = total;
        const serverTotal = data.data.totalPrice;

        if (Math.abs(clientTotal - serverTotal) > 1) {
          // Price was different - inform user
          const userConfirmed = confirm(
            `The total price has been updated to ₹${serverTotal.toLocaleString()} based on current product prices. Do you want to proceed?`
          );

          if (!userConfirmed) {
            return;
          }
        }

        dispatch(clearCart());
        setCurrentStep(4);
        // setOrderNumber(data.data.orderNumber);
      } else {
        alert(data.message || "Failed to place order");
      }
    } catch (error) {
      console.log(error);
    }
  };
  return (
    <div className="min-h-screen bg-gray-50 pt-35 px-4 md:px-8 lg:px-16 pb-20">
      <div className="max-w-[1400px] mx-auto">
        {/* Back Button */}
        <button
          onClick={handlePrevStep}
          className="flex items-center gap-2 text-gray-700 hover:text-[#523A25] transition-colors mb-8"
        >
          <AiOutlineLeft size={16} />
          <span className="font-medium">Back</span>
        </button>

        {/* Progress Steps */}
        <div className="mb-12">
          <div className="flex items-center justify-between max-w-3xl mx-auto">
            {steps.map((step, index) => {
              const Icon = step.icon;
              const isActive = currentStep >= step.number;
              const isCurrent = currentStep === step.number;

              return (
                <React.Fragment key={step.number}>
                  {/* Step Circle */}
                  <div className="flex flex-col items-center gap-2">
                    <motion.div
                      initial={{ scale: 0.8 }}
                      animate={{ scale: isCurrent ? 1.1 : 1 }}
                      className={`w-14 h-14 rounded-full flex items-center justify-center transition-all ${
                        isActive
                          ? "bg-[#0E333D] text-white"
                          : "bg-gray-200 text-gray-500"
                      }`}
                    >
                      <Icon size={24} />
                    </motion.div>
                    <span
                      className={`text-sm font-medium ${
                        isActive ? "text-[#0E333D]" : "text-gray-500"
                      }`}
                    >
                      {step.title}
                    </span>
                  </div>

                  {/* Connector Line */}
                  {index < steps.length - 1 && (
                    <div
                      className={`flex-1 h-1 mx-4 transition-all ${
                        currentStep > step.number
                          ? "bg-[#0E333D]"
                          : "bg-gray-200"
                      }`}
                    />
                  )}
                </React.Fragment>
              );
            })}
          </div>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Forms */}
          <div className="lg:col-span-2">
            {/* Step 1: Cart */}
            {currentStep === 1 && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white rounded-2xl p-6 shadow-lg"
              >
                <h2 className="text-2xl font-medium text-[#161C2D] mb-6">
                  Shopping Cart
                </h2>

                {cartItems.length === 0 ? (
                  <div className="text-center py-12">
                    <AiOutlineShoppingCart
                      size={64}
                      className="mx-auto text-gray-300 mb-4"
                    />
                    <p className="text-gray-500">Your cart is empty</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {cartItems.map((item, index) => {
                      // Get first image from the cart item
                      const getItemImage = () => {
                        // First check if images array exists (from selected variant)
                        if (
                          item.images &&
                          Array.isArray(item.images) &&
                          item.images.length > 0
                        ) {
                          return item.images[0];
                        }
                        // Fallback to single image property
                        if (item.image) return item.image;
                        // Check selectedVariant images
                        if (item.selectedVariant?.images?.[0]) {
                          const imgPath =
                            item.selectedVariant.images[0].filePath ||
                            item.selectedVariant.images[0];
                          if (imgPath.includes("http")) return imgPath;
                          const filename = imgPath
                            .split("\\")
                            .pop()
                            .split("/")
                            .pop();
                          return `${Api}/uploads/products/${filename}`;
                        }
                        return "/placeholder.jpg";
                      };

                      // Get display name with variant info
                      const getItemName = () => {
                        const baseName = item.name || "Product";
                        const metalType =
                          item.metalType || item.selectedVariant?.metalType;
                        const goldKt =
                          item.goldKt || item.selectedVariant?.goldKt;

                        if (metalType) {
                          return `${baseName} - ${metalType}${
                            goldKt ? ` (${goldKt})` : ""
                          }`;
                        }
                        return baseName;
                      };

                      return (
                        <div
                          key={`${
                            item._id || item.id || item.productId || index
                          }-${
                            item.selectedVariant?.id ||
                            item.selectedVariant?.skuNo ||
                            item.selectedVariantIndex ||
                            ""
                          }-${
                            typeof item.selectedRingSizeMm === "number"
                              ? item.selectedRingSizeMm
                              : item.selectedRingSize || ""
                          }`}
                          className="flex gap-4 p-4 border border-gray-200 rounded-xl hover:border-[#523A25] transition-colors"
                        >
                          <img
                            src={getItemImage()}
                            alt={getItemName()}
                            className="w-24 h-24 object-contain rounded-lg"
                          />
                          <div className="flex-1">
                            <h3 className="font-medium text-[#161C2D] mb-1">
                              {getItemName()}
                            </h3>
                            <p className="text-sm text-gray-500 mb-2">
                              {item.category?.name ||
                                item.subcategory?.name ||
                                ""}
                            </p>
                            <p className="text-lg font-medium text-[#000000]">
                              ₹
                              {(
                                item.price * item.quantity || 0
                              ).toLocaleString()}
                            </p>
                          </div>
                          <div className="flex flex-col items-end justify-between">
                            <button
                              onClick={() =>
                                dispatch(
                                  removeFromCart({
                                    _id: item._id || item.productId,
                                    variantId: item.selectedVariant?.id,
                                    skuNo: item.selectedVariant?.skuNo,
                                    ringSizeMm: item.selectedRingSizeMm,
                                    ringSize: item.selectedRingSize,
                                  })
                                )
                              }
                              className="text-red-500 hover:text-red-700 transition-colors"
                            >
                              <AiOutlineDelete size={20} />
                            </button>
                            <div className="flex items-center gap-3 border border-gray-300 rounded-lg">
                              <button
                                onClick={() =>
                                  dispatch(
                                    decrementQuantity({
                                      _id: item._id || item.productId,
                                      variantId: item.selectedVariant?.id,
                                      skuNo: item.selectedVariant?.skuNo,
                                      ringSizeMm: item.selectedRingSizeMm,
                                      ringSize: item.selectedRingSize,
                                    })
                                  )
                                }
                                className="px-3 py-1 hover:bg-gray-100 transition-colors"
                              >
                                -
                              </button>
                              <span className="font-medium">
                                {item.quantity || 1}
                              </span>
                              <button
                                onClick={() =>
                                  dispatch(
                                    incrementQuantity({
                                      _id: item._id || item.productId,
                                      variantId: item.selectedVariant?.id,
                                      skuNo: item.selectedVariant?.skuNo,
                                      ringSizeMm: item.selectedRingSizeMm,
                                      ringSize: item.selectedRingSize,
                                    })
                                  )
                                }
                                className="px-3 py-1 hover:bg-gray-100 transition-colors"
                              >
                                +
                              </button>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
                <Link to="/products" className="C">
                  <div className=" flex flex-col items-center justify-center">
                    <p className="text-gray-500 mb-6">
                      Start adding items you love to your wishlist
                    </p>
                    <button className="px-6 py-3 bg-teal-700 text-white rounded-lg hover:bg-teal-800 transition-colors font-medium">
                      Browse Products
                    </button>
                  </div>
                </Link>
              </motion.div>
            )}

            {/* Step 2: Shipping Information */}
            {currentStep === 2 && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white rounded-2xl p-6 shadow-lg"
              >
                <h2 className="text-2xl font-bold text-[#161C2D] mb-6">
                  Shipping Information
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <input
                    type="text"
                    name="firstName"
                    placeholder="First Name *"
                    value={formData.firstName}
                    onChange={handleInputChange}
                    className="px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-[#523A25] transition-colors"
                  />
                  <input
                    type="text"
                    name="lastName"
                    placeholder="Last Name *"
                    value={formData.lastName}
                    onChange={handleInputChange}
                    className="px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-[#523A25] transition-colors"
                  />
                  <input
                    type="email"
                    name="email"
                    placeholder="Email Address *"
                    value={formData.email}
                    onChange={handleInputChange}
                    className="px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-[#523A25] transition-colors md:col-span-2"
                  />
                  <input
                    type="tel"
                    name="phone"
                    placeholder="Phone Number *"
                    value={formData.phone}
                    onChange={handleInputChange}
                    className="px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-[#523A25] transition-colors md:col-span-2"
                  />
                  <input
                    type="text"
                    name="address"
                    placeholder="Address *"
                    value={formData.address}
                    onChange={handleInputChange}
                    className="px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-[#523A25] transition-colors md:col-span-2"
                  />
                  <input
                    type="text"
                    name="city"
                    placeholder="City *"
                    value={formData.city}
                    onChange={handleInputChange}
                    className="px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-[#523A25] transition-colors"
                  />
                  <input
                    type="text"
                    name="state"
                    placeholder="State *"
                    value={formData.state}
                    onChange={handleInputChange}
                    className="px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-[#523A25] transition-colors"
                  />
                  <input
                    type="text"
                    name="pincode"
                    placeholder="Pincode *"
                    value={formData.pincode}
                    onChange={handleInputChange}
                    className="px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-[#523A25] transition-colors"
                  />
                </div>
              </motion.div>
            )}

            {/* Step 3: Payment */}
            {currentStep === 3 && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white rounded-2xl p-6 shadow-lg"
              >
                <h2 className="text-2xl font-bold text-[#161C2D] mb-6">
                  Payment Method
                </h2>

                {/* Payment Method Selection */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                  <button
                    onClick={() =>
                      setFormData((prev) => ({
                        ...prev,
                        paymentMethod: "card",
                      }))
                    }
                    className={`p-4 border-2 rounded-xl transition-all ${
                      formData.paymentMethod === "card"
                        ? "border-[#523A25] bg-[#523A25]/5"
                        : "border-gray-300 hover:border-gray-400"
                    }`}
                  >
                    <AiOutlineCreditCard size={32} className="mx-auto mb-2" />
                    <p className="font-medium">Credit Card</p>
                  </button>
                  <button
                    onClick={() =>
                      setFormData((prev) => ({ ...prev, paymentMethod: "upi" }))
                    }
                    className={`p-4 border-2 rounded-xl transition-all ${
                      formData.paymentMethod === "upi"
                        ? "border-[#523A25] bg-[#523A25]/5"
                        : "border-gray-300 hover:border-gray-400"
                    }`}
                  >
                    <MdOutlinePayment size={32} className="mx-auto mb-2" />
                    <p className="font-medium">UPI</p>
                  </button>
                  <button
                    onClick={() =>
                      setFormData((prev) => ({ ...prev, paymentMethod: "cod" }))
                    }
                    className={`p-4 border-2 rounded-xl transition-all ${
                      formData.paymentMethod === "cod"
                        ? "border-[#523A25] bg-[#523A25]/5"
                        : "border-gray-300 hover:border-gray-400"
                    }`}
                  >
                    <BsTruck size={32} className="mx-auto mb-2" />
                    <p className="font-medium">Cash on Delivery</p>
                  </button>
                </div>

                {/* Card Details Form */}
                {formData.paymentMethod === "card" && (
                  <div className="space-y-4">
                    <input
                      type="text"
                      name="cardNumber"
                      placeholder="Card Number *"
                      value={formData.cardNumber}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-[#523A25] transition-colors"
                    />
                    <input
                      type="text"
                      name="cardName"
                      placeholder="Name on Card *"
                      value={formData.cardName}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-[#523A25] transition-colors"
                    />
                    <div className="grid grid-cols-2 gap-4">
                      <input
                        type="text"
                        name="expiryDate"
                        placeholder="MM/YY *"
                        value={formData.expiryDate}
                        onChange={handleInputChange}
                        className="px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-[#523A25] transition-colors"
                      />
                      <input
                        type="text"
                        name="cvv"
                        placeholder="CVV *"
                        value={formData.cvv}
                        onChange={handleInputChange}
                        className="px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-[#523A25] transition-colors"
                      />
                    </div>
                  </div>
                )}

                {formData.paymentMethod === "upi" && (
                  <input
                    type="text"
                    placeholder="Enter UPI ID *"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-[#523A25] transition-colors"
                  />
                )}

                {formData.paymentMethod === "cod" && (
                  <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                    <p className="text-sm text-yellow-800">
                      Pay in cash when your order is delivered. Extra ₹50
                      handling fee applies.
                    </p>
                  </div>
                )}
              </motion.div>
            )}

            {/* Step 4: Confirmation */}
            {currentStep === 4 && (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-white rounded-2xl p-8 shadow-lg text-center"
              >
                <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <AiOutlineCheckCircle size={48} className="text-green-600" />
                </div>
                <h2 className="text-3xl font-bold text-[#161C2D] mb-4">
                  Order Confirmed!
                </h2>
                <p className="text-gray-600 mb-6">
                  Thank you for your purchase. Your order has been placed
                  successfully.
                </p>
                <div className="bg-gray-50 rounded-xl p-6 mb-6">
                  <p className="text-sm text-gray-600 mb-2">Order Number</p>
                  <p className="text-2xl font-bold text-[#523A25]">
                    #ORD{Math.floor(Math.random() * 100000)}
                  </p>
                </div>
                <p className="text-sm text-gray-500 mb-8">
                  A confirmation email has been sent to{" "}
                  {formData.email || "your email"}
                </p>
                <button className="px-8 py-3 bg-[#523A25] text-white rounded-xl font-medium hover:bg-[#6b4d30] transition-colors">
                  Track Your Order
                </button>
              </motion.div>
            )}
          </div>

          {/* Right Column - Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl p-6 shadow-lg sticky top-32">
              <h3 className="text-xl font-medium text-[#161C2D] mb-6">
                Order Summary
              </h3>

              <div className="space-y-4 mb-6">
                <div className="flex font-medium justify-between text-gray-600">
                  <span>Subtotal</span>
                  <span className="text-[18px]">
                    ₹{calculateSubtotal().toLocaleString()}
                  </span>
                </div>
                <div className="flex font-medium justify-between text-gray-600">
                  <span>Shipping</span>
                  <span className="text-green-600 font-medium">FREE</span>
                </div>
                <div className="flex font-medium justify-between text-gray-600">
                  <span>Tax (3%)</span>
                  <span className="text-[18px]">
                    ₹{tax.toFixed(0).toLocaleString()}
                  </span>
                </div>
                <div className="border-t border-gray-200 pt-4">
                  <div className="flex font-medium justify-between text-xl text-[#161C2D]">
                    <span>Total</span>
                    <span className="text-[18px]">
                      ₹{total.toFixed(0).toLocaleString()}
                    </span>
                  </div>
                </div>
              </div>

              {currentStep < 4 && (
                <button
                  onClick={() => {
                    if (currentStep === 3) {
                      // Place order: clear cart and go to confirmation
                      if (cartItems.length === 0) return;
                      orderPlace();
                    } else {
                      handleNextStep();
                    }
                  }}
                  disabled={currentStep === 1 ? cartItems.length === 0 : false}
                  title={
                    currentStep === 1 && cartItems.length === 0
                      ? "Your cart is empty"
                      : undefined
                  }
                  className="w-full py-4 bg-[#0E333D] text-white rounded-xl font-medium hover:bg-[#144d5d] transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed"
                >
                  {currentStep === 3 ? "Place Order" : "Continue"}
                </button>
              )}

              {/* Trust Badges */}
              <div className="mt-6 pt-6 border-t border-gray-200">
                <div className="space-y-3 text-sm text-gray-600">
                  <div className="flex items-center gap-2">
                    <AiOutlineCheckCircle className="text-green-600" />
                    <span>100% Secure Payment</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <BsTruck className="text-green-600" />
                    <span>Free Shipping on all orders</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <AiOutlineCheckCircle className="text-green-600" />
                    <span>Easy Returns within 30 days</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CheckoutPage;
