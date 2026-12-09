const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

/**
 * Get all products with variants and images
 * Updated for new schema: Product -> ProductVariant -> VariantImage
 */
// const getAllProducts = async (req, res) => {
//   const { type } = req.query;

//   try {
//     const whereClause = {};

//     const allproducts = await prisma.product.findMany({
//       include: {
//         category: true, // Include category details
//         subcategory: true, // Include subcategory details

//         variants: {
//           // Changed from colorVariants to variants
//           include: {
//             images: true, // Changed from ColorImage to VariantImage
//           },
//           orderBy: {
//             createdAt: "asc", // Optional: order variants by creation date
//           },
//         },
//       },
//       orderBy: {
//         createdAt: "desc", // Optional: show newest products first
//       },
//     });

//     // Optional: Add summary statistics
//     const summary = {
//       totalProducts: allproducts.length,
//       totalVariants: allproducts.reduce((sum, p) => sum + p.variants.length, 0),
//       totalImages: allproducts.reduce(
//         (sum, p) =>
//           sum + p.variants.reduce((vSum, v) => vSum + v.images.length, 0),
//         0
//       ),
//     };

//     res.json({
//       success: true,
//       data: allproducts,
//       summary: summary,
//     });
//   } catch (error) {
//     console.error("❌ Error fetching products:", error);
//     res.status(500).json({
//       success: false,
//       message: "Failed to fetch products",
//       error: error.message,
//     });
//   }
// };
const getSingleProduct = async (req, res) => {
  try {
    const { id } = req.params;

    const product = await prisma.product.findUnique({
      where: { id },
      include: {
        category: true,
        subcategory: true,
        variants: {
          include: {
            images: true,
          },
          orderBy: {
            createdAt: "asc",
          },
        },
      },
    });

    if (!product) {
      return res.json({
        success: false,
        message: "Product not found",
      });
    }

    // Create summary for this single product
    const summary = {
      totalVariants: product.variants.length,
      totalImages: product.variants.reduce(
        (sum, v) => sum + v.images.length,
        0
      ),
    };

    res.json({
      success: true,
      data: product,
      summary,
    });
  } catch (error) {
    console.error("❌ Error fetching product:", error);
    res.status(500).json({
      success: false,
      message: "Failed to fetch product",
      error: error.message,
    });
  }
};
const getAllProducts = async (req, res) => {
  try {
    const {
      // Filtering
      category,
      subcategory,
      metalType,
      minPrice,
      maxPrice,
      goldKt,
      status,
      search,

      // Sorting
      sortBy = "createdAt",
      sortOrder = "desc",

      // Pagination
      page = 1,
      limit = 20,

      // Additional filters
      inStock,
      minWeight,
      maxWeight,
      hasDiamond,
      minDiamondCt,
      maxDiamondCt,
    } = req.query;

    // Build WHERE clause for filtering
    const whereClause = {
      AND: [],
    };

    // Status filter (default to active)
    if (status) {
      whereClause.AND.push({
        status: status,
      });
    } else {
      whereClause.AND.push({
        status: "active",
      });
    }

    // Category filter
    if (category) {
      whereClause.AND.push({
        category: {
          name: {
            contains: category,
            mode: "insensitive",
          },
        },
      });
    }

    // Subcategory filter
    if (subcategory) {
      whereClause.AND.push({
        subcategory: {
          name: {
            contains: subcategory,
            mode: "insensitive",
          },
        },
      });
    }

    // Search filter (searches in name and description)
    if (search) {
      whereClause.AND.push({
        OR: [
          {
            name: {
              contains: search,
              mode: "insensitive",
            },
          },
          {
            description: {
              contains: search,
              mode: "insensitive",
            },
          },
          {
            productNo: {
              contains: search,
              mode: "insensitive",
            },
          },
        ],
      });
    }

    // Variant-based filters
    const variantFilters = {};

    if (metalType) {
      variantFilters.metalType = {
        contains: metalType,
        mode: "insensitive",
      };
    }

    if (goldKt) {
      variantFilters.goldKt = {
        contains: goldKt,
        mode: "insensitive",
      };
    }

    if (minWeight || maxWeight) {
      variantFilters.goldWeight = {};
      if (minWeight) variantFilters.goldWeight.gte = parseFloat(minWeight);
      if (maxWeight) variantFilters.goldWeight.lte = parseFloat(maxWeight);
    }

    if (minPrice || maxPrice) {
      variantFilters.price = {};
      if (minPrice) variantFilters.price.gte = parseFloat(minPrice);
      if (maxPrice) variantFilters.price.lte = parseFloat(maxPrice);
    }

    if (inStock === "true") {
      variantFilters.stockQty = {
        gt: 0,
      };
    }

    if (hasDiamond === "true") {
      variantFilters.diamondCt = {
        gt: 0,
      };
    }

    if (minDiamondCt || maxDiamondCt) {
      variantFilters.diamondCt = variantFilters.diamondCt || {};
      if (minDiamondCt) variantFilters.diamondCt.gte = parseFloat(minDiamondCt);
      if (maxDiamondCt) variantFilters.diamondCt.lte = parseFloat(maxDiamondCt);
    }

    // Add variant filters if any exist
    if (Object.keys(variantFilters).length > 0) {
      whereClause.AND.push({
        variants: {
          some: variantFilters,
        },
      });
    }

    // Remove AND wrapper if empty
    if (whereClause.AND.length === 0) {
      delete whereClause.AND;
    }

    // Calculate pagination
    const skip = (parseInt(page) - 1) * parseInt(limit);
    const take = parseInt(limit);

    // Fetch total count for pagination
    const totalCount = await prisma.product.count({
      where: whereClause,
    });

    // Fetch products with filters
    let products = await prisma.product.findMany({
      where: whereClause,
      include: {
        category: {
          select: {
            id: true,
            name: true,
          },
        },
        subcategory: {
          select: {
            id: true,
            name: true,
          },
        },
        variants: {
          include: {
            images: {
              orderBy: {
                imageOrder: "asc",
              },
            },
          },
          orderBy: [
            { createdAt: "asc" },
            { metalType: "asc" }, // Add this
            { id: "asc" }, // Add this
          ],
        },
      },
      skip: skip,
      take: take,
    });

    // Sort products based on sortBy parameter
    if (sortBy === "price") {
      // Sort by minimum variant price
      products = products.sort((a, b) => {
        const minPriceA = Math.min(...a.variants.map((v) => v.price || 0));
        const minPriceB = Math.min(...b.variants.map((v) => v.price || 0));

        if (sortOrder === "asc") {
          return minPriceA - minPriceB;
        } else {
          return minPriceB - minPriceA;
        }
      });
    } else if (sortBy === "name") {
      products = products.sort((a, b) => {
        if (sortOrder === "asc") {
          return a.name.localeCompare(b.name);
        } else {
          return b.name.localeCompare(a.name);
        }
      });
    } else if (sortBy === "createdAt") {
      products = products.sort((a, b) => {
        const dateA = new Date(a.createdAt);
        const dateB = new Date(b.createdAt);

        if (sortOrder === "asc") {
          return dateA - dateB;
        } else {
          return dateB - dateA;
        }
      });
    } else if (sortBy === "updatedAt") {
      products = products.sort((a, b) => {
        const dateA = new Date(a.updatedAt);
        const dateB = new Date(b.updatedAt);

        if (sortOrder === "asc") {
          return dateA - dateB;
        } else {
          return dateB - dateA;
        }
      });
    }

    // Calculate price range and other aggregations
    const priceAggregation = await prisma.productVariant.aggregate({
      _min: {
        price: true,
      },
      _max: {
        price: true,
      },
      where: {
        product: whereClause,
      },
    });

    // Get available filter options based on current results
    const availableMetalTypes = await prisma.productVariant.findMany({
      where: {
        product: whereClause,
      },
      select: {
        metalType: true,
      },
      distinct: ["metalType"],
    });

    const availableGoldKt = await prisma.productVariant.findMany({
      where: {
        product: whereClause,
        goldKt: {
          not: null,
        },
      },
      select: {
        goldKt: true,
      },
      distinct: ["goldKt"],
    });

    const availableCategories = await prisma.category.findMany({
      where: {
        products: {
          some: whereClause,
        },
      },
      select: {
        id: true,
        name: true,
      },
    });

    const availableSubcategories = await prisma.subcategory.findMany({
      where: {
        products: {
          some: whereClause,
        },
      },
      select: {
        id: true,
        name: true,
      },
    });

    // Calculate statistics
    const statistics = {
      totalProducts: totalCount,
      totalVariants: products.reduce((sum, p) => sum + p.variants.length, 0),
      totalImages: products.reduce(
        (sum, p) =>
          sum + p.variants.reduce((vSum, v) => vSum + v.images.length, 0),
        0
      ),
      priceRange: {
        min: priceAggregation._min.price || 0,
        max: priceAggregation._max.price || 0,
      },
    };

    // Pagination info
    const pagination = {
      currentPage: parseInt(page),
      totalPages: Math.ceil(totalCount / take),
      totalItems: totalCount,
      itemsPerPage: take,
      hasNextPage: skip + take < totalCount,
      hasPreviousPage: parseInt(page) > 1,
    };

    // Available filters info
    const availableFilters = {
      categories: availableCategories.map((c) => c.name),
      subcategories: availableSubcategories.map((s) => s.name),
      metalTypes: availableMetalTypes.map((m) => m.metalType).filter(Boolean),
      goldKarats: availableGoldKt.map((g) => g.goldKt).filter(Boolean),
    };

    res.json({
      success: true,
      data: products,
      pagination: pagination,
      statistics: statistics,
      availableFilters: availableFilters,
      appliedFilters: {
        category,
        subcategory,
        metalType,
        minPrice,
        maxPrice,
        goldKt,
        status,
        search,
        sortBy,
        sortOrder,
      },
    });
  } catch (error) {
    console.error("❌ Error fetching products:", error);
    res.status(500).json({
      success: false,
      message: "Failed to fetch products",
      error: error.message,
    });
  }
};

// Additional helper endpoint to get all available filter options
const getFilterOptions = async (req, res) => {
  try {
    // Get all unique metal types (filter null values after fetching)
    const metalTypesRaw = await prisma.productVariant.findMany({
      select: {
        metalType: true,
      },
      distinct: ["metalType"],
      where: {
        product: {
          status: "active",
        },
      },
    });

    // Get all unique gold karats (filter null values after fetching)
    const goldKaratsRaw = await prisma.productVariant.findMany({
      select: {
        goldKt: true,
      },
      distinct: ["goldKt"],
      where: {
        product: {
          status: "active",
        },
      },
    });

    // Get all categories with product counts
    const categories = await prisma.category.findMany({
      select: {
        id: true,
        name: true,
        _count: {
          select: {
            products: {
              where: {
                status: "active",
              },
            },
          },
        },
      },
      where: {
        products: {
          some: {
            status: "active",
          },
        },
      },
    });

    // Get all subcategories with product counts
    const subcategories = await prisma.subcategory.findMany({
      select: {
        id: true,
        name: true,
        categoryId: true,
        category: {
          select: {
            name: true,
          },
        },
        _count: {
          select: {
            products: {
              where: {
                status: "active",
              },
            },
          },
        },
      },
      where: {
        products: {
          some: {
            status: "active",
          },
        },
      },
    });

    // Get price range from active products only
    const priceRange = await prisma.productVariant.aggregate({
      _min: {
        price: true,
      },
      _max: {
        price: true,
      },
      where: {
        product: {
          status: "active",
        },
      },
    });

    // Get weight range from active products only
    const weightRange = await prisma.productVariant.aggregate({
      _min: {
        goldWeight: true,
      },
      _max: {
        goldWeight: true,
      },
      where: {
        product: {
          status: "active",
        },
      },
    });

    // Filter out null values and format response
    const metalTypes = metalTypesRaw
      .map((m) => m.metalType)
      .filter((mt) => mt !== null && mt !== undefined && mt !== "");

    const goldKarats = goldKaratsRaw
      .map((g) => g.goldKt)
      .filter((gk) => gk !== null && gk !== undefined && gk !== "");

    res.json({
      success: true,
      filters: {
        metalTypes: metalTypes,
        goldKarats: goldKarats,
        categories: categories,
        subcategories: subcategories,
        priceRange: {
          min: priceRange._min.price || 0,
          max: priceRange._max.price || 0,
        },
        weightRange: {
          min: weightRange._min.goldWeight || 0,
          max: weightRange._max.goldWeight || 0,
        },
      },
    });
  } catch (error) {
    console.error("❌ Error fetching filter options:", error);
    res.status(500).json({
      success: false,
      message: "Failed to fetch filter options",
      error: error.message,
    });
  }
};
// const getproduct = async (req, res) => {
//   try {
//     const products = await prisma.product.findMany({});
//     res.json({ products });
//   } catch (error) {
//     console.error(error);
//     res.status(500).json({ message: "Server error" });
//   }
// };
const searchProductsResult = async (req, res) => {
  try {
    const { q, limit = 10, page = 1 } = req.query;

    // Validate search query
    if (!q || q.trim().length === 0) {
      return res.status(400).json({
        success: false,
        message: "Search query is required",
      });
    }

    const searchTerm = q.trim();
    const skip = (parseInt(page) - 1) * parseInt(limit);
    const take = parseInt(limit);

    // Build comprehensive search query
    const whereClause = {
      status: "active", // Only search active products
      OR: [
        // Search in product fields
        {
          name: {
            contains: searchTerm,
            mode: "insensitive",
          },
        },
        {
          description: {
            contains: searchTerm,
            mode: "insensitive",
          },
        },
        {
          productNo: {
            contains: searchTerm,
            mode: "insensitive",
          },
        },
        // Search in category name
        {
          category: {
            name: {
              contains: searchTerm,
              mode: "insensitive",
            },
          },
        },
        // Search in subcategory name
        {
          subcategory: {
            name: {
              contains: searchTerm,
              mode: "insensitive",
            },
          },
        },
        // Search in variant fields - using only valid fields from ProductVariant model
        {
          variants: {
            some: {
              OR: [
                {
                  metalType: {
                    contains: searchTerm,
                    mode: "insensitive",
                  },
                },
                {
                  goldKt: {
                    contains: searchTerm,
                    mode: "insensitive",
                  },
                },
                {
                  skuNo: {
                    contains: searchTerm,
                    mode: "insensitive",
                  },
                },
              ],
            },
          },
        },
      ],
    };

    // Get total count
    const totalCount = await prisma.product.count({
      where: whereClause,
    });

    // Fetch products
    const products = await prisma.product.findMany({
      where: whereClause,
      include: {
        category: {
          select: {
            id: true,
            name: true,
          },
        },
        subcategory: {
          select: {
            id: true,
            name: true,
          },
        },
        variants: {
          include: {
            images: {
              orderBy: {
                imageOrder: "asc",
              },
              take: 1, // Only get first image for search results
            },
          },
          orderBy: {
            price: "asc",
          },
          take: 1, // Only get cheapest variant for search results
        },
      },
      skip: skip,
      take: take,
      orderBy: {
        updatedAt: "desc", // Show recently updated products first
      },
    });

    // Return products in same format as getAllProducts for compatibility
    // This ensures ProductsDisplay component works seamlessly

    // Pagination info
    const pagination = {
      currentPage: parseInt(page),
      totalPages: Math.ceil(totalCount / take),
      totalItems: totalCount,
      itemsPerPage: take,
      hasNextPage: skip + take < totalCount,
      hasPreviousPage: parseInt(page) > 1,
    };

    res.json({
      success: true,
      message: `Found ${totalCount} product(s) matching "${searchTerm}"`,
      query: searchTerm,
      data: products, // Return full products like getAllProducts
      pagination: pagination,
    });
  } catch (error) {
    console.error("❌ Error searching products:", error);
    res.status(500).json({
      success: false,
      message: "Failed to search products",
      error: error.message,
    });
  }
};
module.exports = {
  getAllProducts,
  getFilterOptions,
  getSingleProduct,
  searchProductsResult,
  // getproduct,
};

// module.exports = { getAllProducts, getSingleProduct };
