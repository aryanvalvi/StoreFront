const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();
const bcrypt = require("bcrypt");
// GET /api/user/orders - Fetch all orders for authenticated user
const getUserOrders = async (req, res) => {
  try {
    const userId = req.user.id; // Assuming user ID comes from auth middleware
    const { status, limit = 10, page = 1 } = req.query;

    // Build filter object
    const where = {
      userId: userId,
    };

    // Add status filter if provided
    if (
      status &&
      ["PENDING", "PAID", "SHIPPED", "DELIVERED"].includes(status.toUpperCase())
    ) {
      where.status = status.toUpperCase();
    }

    // Calculate pagination
    const skip = (parseInt(page) - 1) * parseInt(limit);
    const take = parseInt(limit);

    // Fetch orders with all related data
    const [orders, totalCount] = await Promise.all([
      prisma.order.findMany({
        where,
        skip,
        take,
        orderBy: {
          createdAt: "desc",
        },
        include: {
          items: {
            include: {
              colorVariant: {
                include: {
                  product: {
                    select: {
                      name: true,
                      productNo: true,
                    },
                  },
                  images: {
                    orderBy: {
                      imageOrder: "asc",
                    },
                    take: 1, // Get first image only
                  },
                },
              },
              diamond: {
                select: {
                  name: true,
                  productNo: true,
                  shape: true,
                  carat: true,
                  cut: true,
                  color: true,
                  clarity: true,
                  images: {
                    orderBy: {
                      imageOrder: "asc",
                    },
                    take: 1,
                  },
                },
              },
              gemstone: {
                select: {
                  name: true,
                  productNo: true,
                  gemstone: true,
                  shape: true,
                  carat: true,
                  images: {
                    orderBy: {
                      imageOrder: "asc",
                    },
                    take: 1,
                  },
                },
              },
            },
          },
        },
      }),
      prisma.order.count({ where }),
    ]);

    // Format response
    const formattedOrders = orders.map((order) => ({
      id: order.id,
      totalPrice: order.totalPrice,
      status: order.status,
      shippingAddress: order.shippingAddress,
      trackingNumber: order.trackingNumber,
      createdAt: order.createdAt,
      updatedAt: order.updatedAt,
      items: order.items.map((item) => {
        const baseItem = {
          id: item.id,
          quantity: item.quantity,
          price: item.price,
          basePrice: item.basePrice,
        };

        // Add variant details (jewelry)
        if (item.colorVariant) {
          baseItem.type = "jewelry";
          baseItem.name = item.colorVariant.product.name;
          baseItem.productNo = item.colorVariant.product.productNo;
          baseItem.skuNo = item.colorVariant.skuNo;
          baseItem.metalType = item.colorVariant.metalType;
          baseItem.image = item.colorVariant.images[0]?.filePath || null;

          // Add ring size info if available
          if (item.customRingSizeMm) {
            baseItem.customRingSize = {
              mm: item.customRingSizeMm,
              us: item.customRingSizeUS,
              adjustment: item.ringSizeAdjustment,
            };
          }
        }

        // Add diamond details if present
        if (item.diamond) {
          baseItem.diamond = {
            name: item.diamond.name,
            productNo: item.diamond.productNo,
            shape: item.diamond.shape,
            carat: item.diamond.carat,
            cut: item.diamond.cut,
            color: item.diamond.color,
            clarity: item.diamond.clarity,
            image: item.diamond.images[0]?.filePath || null,
          };
        }

        // Add gemstone details if present
        if (item.gemstone) {
          baseItem.gemstone = {
            name: item.gemstone.name,
            productNo: item.gemstone.productNo,
            gemstone: item.gemstone.gemstone,
            shape: item.gemstone.shape,
            carat: item.gemstone.carat,
            image: item.gemstone.images[0]?.filePath || null,
          };
        }

        return baseItem;
      }),
    }));

    return res.status(200).json({
      success: true,
      data: {
        orders: formattedOrders,
        pagination: {
          currentPage: parseInt(page),
          totalPages: Math.ceil(totalCount / take),
          totalOrders: totalCount,
          hasMore: skip + take < totalCount,
        },
      },
    });
  } catch (error) {
    console.error("Error fetching user orders:", error);
    return res.status(500).json({
      success: false,
      error: "Failed to fetch orders",
      message: error.message,
    });
  }
};

// GET /api/user/orders/:orderId - Fetch single order details
const getOrderById = async (req, res) => {
  try {
    const userId = req.user.id;
    const { orderId } = req.params;

    const order = await prisma.order.findFirst({
      where: {
        id: orderId,
        userId: userId, // Ensure user can only access their own orders
      },
      include: {
        items: {
          include: {
            colorVariant: {
              include: {
                product: true,
                images: {
                  orderBy: {
                    imageOrder: "asc",
                  },
                },
              },
            },
            diamond: {
              include: {
                images: {
                  orderBy: {
                    imageOrder: "asc",
                  },
                },
              },
            },
            gemstone: {
              include: {
                images: {
                  orderBy: {
                    imageOrder: "asc",
                  },
                },
              },
            },
          },
        },
      },
    });

    if (!order) {
      return res.status(404).json({
        success: false,
        error: "Order not found",
      });
    }

    return res.status(200).json({
      success: true,
      data: order,
    });
  } catch (error) {
    console.error("Error fetching order:", error);
    return res.status(500).json({
      success: false,
      error: "Failed to fetch order",
      message: error.message,
    });
  }
};

// GET /api/user/orders/stats - Get order statistics
const getOrderStats = async (req, res) => {
  try {
    const userId = req.user.id;

    const [totalOrders, pendingOrders, shippedOrders, deliveredOrders] =
      await Promise.all([
        prisma.order.count({ where: { userId } }),
        prisma.order.count({ where: { userId, status: "PENDING" } }),
        prisma.order.count({ where: { userId, status: "SHIPPED" } }),
        prisma.order.count({ where: { userId, status: "DELIVERED" } }),
      ]);

    const totalSpent = await prisma.order.aggregate({
      where: { userId, status: { in: ["PAID", "SHIPPED", "DELIVERED"] } },
      _sum: {
        totalPrice: true,
      },
    });

    return res.status(200).json({
      success: true,
      data: {
        totalOrders,
        pendingOrders,
        shippedOrders,
        deliveredOrders,
        totalSpent: totalSpent._sum.totalPrice || 0,
      },
    });
  } catch (error) {
    console.error("Error fetching order stats:", error);
    return res.status(500).json({
      success: false,
      error: "Failed to fetch order statistics",
      message: error.message,
    });
  }
};
const getUserdata = async (req, res) => {
  console.log("getuserData called");
  const userId = req.user.id;
  if (!userId) {
    return res
      .status(404)
      .json({ success: false, error: "user id not defined" });
  }
  try {
    const data = await prisma.user.findUnique({
      where: {
        id: userId,
      },
      select: {
        id: true,
        name: true,
        email: true,
        address: true,
        role: true,
        createdAt: true,
        updatedAt: true,
        wishlist: true,
      },
    });
    if (data) {
      res.status(200).json({
        success: true,
        data: data,
      });
    }

    console.log("data from get user data contrller", data);
  } catch (error) {
    res.status(500).json({
      success: false,
      error: "server error",
    });
  }
};
const updateUserName = async (req, res) => {
  const userId = req.user.id;
  const { name } = req.body;

  if (!name || !name.trim()) {
    return res.status(400).json({
      success: false,
      error: "Name is required",
    });
  }

  try {
    const updatedUser = await prisma.user.update({
      where: { id: userId },
      data: { name: name.trim() },
      select: {
        id: true,
        name: true,
        email: true,
        address: true,
        role: true,
      },
    });

    res.status(200).json({
      success: true,
      message: "Name updated successfully",
      data: updatedUser,
    });
  } catch (error) {
    console.error("Error updating name:", error);
    res.status(500).json({
      success: false,
      error: "Failed to update name",
    });
  }
};

// Update user address
const updateUserAddress = async (req, res) => {
  const userId = req.user.id;
  const { address } = req.body;

  if (!address || !address.trim()) {
    return res.status(400).json({
      success: false,
      error: "Address is required",
    });
  }

  try {
    const updatedUser = await prisma.user.update({
      where: { id: userId },
      data: { address: address.trim() },
      select: {
        id: true,
        name: true,
        email: true,
        address: true,
        role: true,
      },
    });

    res.status(200).json({
      success: true,
      message: "Address updated successfully",
      data: updatedUser,
    });
  } catch (error) {
    console.error("Error updating address:", error);
    res.status(500).json({
      success: false,
      error: "Failed to update address",
    });
  }
};

// Change password
const changePassword = async (req, res) => {
  const userId = req.user.id;
  const { currentPassword, newPassword } = req.body;

  // Validation
  if (!currentPassword || !newPassword) {
    return res.status(400).json({
      success: false,
      error: "Current password and new password are required",
    });
  }

  if (newPassword.length < 8) {
    return res.status(400).json({
      success: false,
      error: "New password must be at least 8 characters long",
    });
  }

  try {
    // Get user with password hash
    const user = await prisma.user.findUnique({
      where: { id: userId },
      select: { id: true, passwordHash: true },
    });

    if (!user) {
      return res.status(404).json({
        success: false,
        error: "User not found",
      });
    }

    // Verify current password
    const isPasswordValid = await bcrypt.compare(
      currentPassword,
      user.passwordHash
    );

    if (!isPasswordValid) {
      return res.status(401).json({
        success: false,
        error: "Current password is incorrect",
      });
    }

    // Hash new password
    const newPasswordHash = await bcrypt.hash(newPassword, 10);

    // Update password
    await prisma.user.update({
      where: { id: userId },
      data: { passwordHash: newPasswordHash },
    });

    res.status(200).json({
      success: true,
      message: "Password changed successfully",
    });
  } catch (error) {
    console.error("Error changing password:", error);
    res.status(500).json({
      success: false,
      error: "Failed to change password",
    });
  }
};

const userWishlist = async (req, res) => {
  const userId = req.user.id;
  const { productId } = req.body;

  try {
    // Check if product exists
    const product = await prisma.product.findUnique({
      where: { id: productId },
    });

    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found",
      });
    }

    // Get current user
    const user = await prisma.user.findUnique({
      where: { id: userId },
    });

    // Check if product is already in wishlist
    const isInWishlist = user.wishlist.includes(productId);

    // Update wishlist
    let updatedUser;
    if (isInWishlist) {
      // Remove from wishlist
      updatedUser = await prisma.user.update({
        where: { id: userId },
        data: {
          wishlist: {
            set: user.wishlist.filter((id) => id !== productId),
          },
        },
      });
    } else {
      // Add to wishlist
      updatedUser = await prisma.user.update({
        where: { id: userId },
        data: {
          wishlist: {
            push: productId,
          },
        },
      });
    }

    // Return updated wishlist
    return res.json({
      success: true,
      wishlist: updatedUser.wishlist,
      message: isInWishlist
        ? "Product removed from wishlist"
        : "Product added to wishlist",
    });
  } catch (error) {
    console.error("Wishlist error:", error);
    return res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};

const getWishlist = async (req, res) => {
  try {
    const userId = req.user.id; // From auth middleware
    // Fetch user with wishlist
    const user = await prisma.user.findUnique({
      where: { id: userId },
      select: { wishlist: true },
    });
    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }
    // If wishlist is empty
    if (!user.wishlist || user.wishlist.length === 0) {
      return res.status(200).json({
        success: true,
        data: [],
      });
    }
    // Fetch all products in wishlist
    const products = await prisma.product.findMany({
      where: {
        id: { in: user.wishlist },
      },
      include: {
        category: {
          select: { name: true },
        },
        subcategory: {
          select: { name: true },
        },
        variants: {
          take: 1, // Get first variant for display
          include: {
            images: {
              take: 1, // Get first image
              orderBy: { imageOrder: "asc" },
            },
          },
        },
      },
    });
    // Format response
    const formattedProducts = products.map((product) => ({
      id: product.id,
      productNo: product.productNo,
      name: product.name,
      description: product.description,
      basePrice: product.basePrice,
      category: product.category?.name,
      subcategory: product.subcategory?.name,
      status: product.status,
      // Get first variant's first image if available
      image: product.variants[0]?.images[0]?.filePath || null,
      // Get first variant's price if available
      variantPrice: product.variants[0]?.price || product.basePrice,
    }));
    return res.status(200).json({
      success: true,
      data: formattedProducts,
    });
  } catch (error) {
    console.error("Get wishlist error:", error);
    return res.status(500).json({
      success: false,
      message: "Failed to fetch wishlist",
      error: error.message,
    });
  }
};
module.exports = {
  getUserOrders,
  getOrderById,
  getOrderStats,
  getUserdata,
  updateUserName,
  updateUserAddress,
  changePassword,
  userWishlist,
  getWishlist,
};
