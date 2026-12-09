const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

// Helper: Ring size chart (same as frontend)
const ringSizeChart = {
  3: 14.0,
  3.5: 14.4,
  4: 14.8,
  4.5: 15.3,
  5: 15.7,
  5.5: 16.1,
  6: 16.5,
  6.5: 16.9,
  7: 17.3,
  7.5: 17.7,
  8: 18.2,
  8.5: 18.6,
  9: 19.0,
  9.5: 19.4,
  10: 19.8,
  10.5: 20.2,
  11: 20.6,
  11.5: 21.0,
  12: 21.4,
  12.5: 21.8,
  13: 22.2,
};

// SERVER-SIDE price calculation (source of truth)
const calculateActualPrice = (variant, selectedRingSizeMm) => {
  const basePrice = variant.price || 0;
  const baseMm = variant.baseRingSizeMm;
  const perMm = variant.pricePerMmChange;

  // If no dynamic pricing configured, return base price
  if (perMm == null || baseMm == null || selectedRingSizeMm == null) {
    return basePrice;
  }

  // Calculate adjustment using signed difference so smaller sizes reduce price
  // diff is negative when selectedRingSizeMm < baseMm
  const diff = selectedRingSizeMm - baseMm;
  const adjustment = diff * perMm;
  const price = Math.round(basePrice + adjustment);

  // Ensure price never goes negative
  return Math.max(0, price);
};

const orders = async (req, res) => {
  try {
    const { formData, cartItems } = req.body;

    // 1. VALIDATION
    if (!formData || !cartItems || cartItems.length === 0) {
      return res.status(400).json({
        success: false,
        message: "Invalid order data. Cart is empty or form data is missing.",
      });
    }

    // Validate required fields
    const requiredFields = [
      "firstName",
      "lastName",
      "email",
      "phone",
      "address",
      "city",
      "state",
      "pincode",
    ];
    const missingFields = requiredFields.filter((field) => !formData[field]);

    if (missingFields.length > 0) {
      return res.status(400).json({
        success: false,
        message: `Missing required fields: ${missingFields.join(", ")}`,
      });
    }

    // 2. FETCH ACTUAL PRODUCT DATA FROM DATABASE AND RECALCULATE PRICES
    const validatedItems = [];
    let serverCalculatedSubtotal = 0;

    for (const item of cartItems) {
      // Get variant from database (NEVER trust client data)
      const variant = await prisma.productVariant.findUnique({
        where: { id: item.selectedVariant?.id },
        include: {
          product: true,
          images: true,
        },
      });

      if (!variant) {
        return res.status(404).json({
          success: false,
          message: `Product variant not found: ${item.name}`,
        });
      }

      // Check stock
      if (variant.stockQty < item.quantity) {
        return res.status(400).json({
          success: false,
          message: `Insufficient stock for ${variant.product.name}. Available: ${variant.stockQty}, Requested: ${item.quantity}`,
        });
      }

      // RECALCULATE ACTUAL PRICE (ignore client price completely)
      const selectedRingSizeMm = item.selectedRingSizeMm || null;
      const actualPrice = calculateActualPrice(variant, selectedRingSizeMm);

      // Check if client tried to manipulate price
      const clientPrice = item.price || 0;
      const priceDifference = Math.abs(actualPrice - clientPrice);

      if (priceDifference > 0.01) {
        // Allow 1 paisa tolerance for rounding
        console.warn(`⚠️ PRICE MANIPULATION DETECTED!`);
        console.warn(`Product: ${variant.product.name}`);
        console.warn(`Client sent: ₹${clientPrice}`);
        console.warn(`Actual price: ₹${actualPrice}`);
        console.warn(`Difference: ₹${priceDifference}`);

        // Optional: Log this to security monitoring system
        // await logSecurityEvent('PRICE_MANIPULATION', { item, clientPrice, actualPrice });
      }

      // Store validated item with ACTUAL price
      validatedItems.push({
        variantId: variant.id,
        productName: variant.product.name,
        quantity: item.quantity,
        actualPrice: actualPrice, // Use server-calculated price
        clientPrice: clientPrice, // Store for audit trail
        selectedRingSizeMm: selectedRingSizeMm,
        selectedRingSizeUS: item.selectedRingSize,
        variant: variant,
      });

      // Calculate subtotal with ACTUAL prices
      serverCalculatedSubtotal += actualPrice * item.quantity;
    }

    // 3. CALCULATE ORDER TOTALS (server-side)
    const shippingCost = 0;
    const taxRate = 0.03;
    const tax = serverCalculatedSubtotal * taxRate;
    const codFee = formData.paymentMethod === "cod" ? 50 : 0;
    const actualTotalPrice =
      serverCalculatedSubtotal + shippingCost + tax + codFee;

    // Log if client tried to manipulate total
    const clientSubtotal = cartItems.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    );
    const clientTax = clientSubtotal * taxRate;
    const clientCodFee = formData.paymentMethod === "cod" ? 50 : 0;
    const clientTotalWithCharges =
      clientSubtotal + shippingCost + clientTax + clientCodFee;

    if (Math.abs(actualTotalPrice - clientTotalWithCharges) > 1) {
      console.warn(`⚠️ TOTAL PRICE MANIPULATION DETECTED!`);
      console.warn(
        `Client subtotal: ₹${clientSubtotal} | client total (incl. tax & fees): ₹${clientTotalWithCharges}`
      );
      console.warn(`Actual total: ₹${actualTotalPrice}`);
    }

    // 4. PROCESS PAYMENT with ACTUAL price
    console.log("Processing payment for actual amount:", actualTotalPrice);
    const paymentResponse = await simulateRazorpayPayment(
      formData.paymentMethod,
      actualTotalPrice // Use server-calculated price
    );

    if (!paymentResponse.success) {
      return res.status(400).json({
        success: false,
        message: "Payment failed. Please try again.",
      });
    }

    // 5. CREATE ORDER with ACTUAL prices
    // Attach userId only if the authenticated user exists in DB (avoid guest placeholder causing FK violations)
    let connectedUserId = null;
    if (req.user?.id) {
      const userExists = await prisma.user.findUnique({
        where: { id: req.user.id },
      });
      if (userExists) connectedUserId = req.user.id;
    }

    const order = await prisma.$transaction(async (tx) => {
      const newOrder = await tx.order.create({
        data: {
          ...(connectedUserId ? { userId: connectedUserId } : {}),
          totalPrice: actualTotalPrice, // Use actual calculated price
          status: formData.paymentMethod === "cod" ? "PENDING" : "PAID",
          shippingAddress: `${formData.address}, ${formData.city}, ${formData.state} - ${formData.pincode}`,
          trackingNumber: null,
          items: {
            create: validatedItems.map((item) => ({
              colorVariantId: item.variantId,
              quantity: item.quantity,
              price: item.actualPrice, // Store ACTUAL price
              basePrice: item.variant.price, // Store base price for reference
              customRingSizeMm: item.selectedRingSizeMm,
              customRingSizeUS: item.selectedRingSizeUS,
              ringSizeAdjustment: item.actualPrice - item.variant.price, // Calculate adjustment
            })),
          },
        },
        include: {
          items: {
            include: {
              colorVariant: {
                include: {
                  product: true,
                  images: true,
                },
              },
            },
          },
        },
      });

      // Update stock
      for (const item of validatedItems) {
        await tx.productVariant.update({
          where: { id: item.variantId },
          data: {
            stockQty: {
              decrement: item.quantity,
            },
          },
        });
      }

      return newOrder;
    });

    // 6. RETURN SUCCESS with ACTUAL prices
    return res.status(201).json({
      success: true,
      message: "Order placed successfully!",
      data: {
        orderId: order.id,
        orderNumber: `#ORD${order.id.substr(-6).toUpperCase()}`,
        totalPrice: order.totalPrice, // Actual price charged
        subtotal: serverCalculatedSubtotal,
        tax: tax,
        shippingCost: shippingCost,
        codFee: codFee,
        status: order.status,
        paymentDetails: {
          paymentId: paymentResponse.paymentId,
          method: formData.paymentMethod,
          status: paymentResponse.status,
          amountCharged: actualTotalPrice, // Show actual amount charged
        },
        shippingAddress: order.shippingAddress,
        items: order.items.map((item) => ({
          name: item.colorVariant.product.name,
          quantity: item.quantity,
          price: item.price, // Actual price per item
          basePrice: item.basePrice,
          ringSizeAdjustment: item.ringSizeAdjustment,
          image: item.colorVariant.images[0]?.filePath || null,
        })),
        customerInfo: {
          name: `${formData.firstName} ${formData.lastName}`,
          email: formData.email,
          phone: formData.phone,
        },
      },
    });
  } catch (error) {
    console.error("Order creation error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to process order. Please try again.",
      error: process.env.NODE_ENV === "development" ? error.message : undefined,
    });
  }
};

// Simulated Razorpay payment
const simulateRazorpayPayment = (paymentMethod, amount) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        success: true,
        paymentId: `pay_${Math.random().toString(36).substr(2, 9)}`,
        orderId: `order_${Math.random().toString(36).substr(2, 9)}`,
        signature: `sig_${Math.random().toString(36).substr(2, 16)}`,
        method: paymentMethod,
        amount: amount,
        status: "captured",
      });
    }, 5000);
  });
};

module.exports = { orders };
