const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

// const getRings = async (req, res) => {
//   const { type } = req.query;

//   // Base where clause - always filter by Ring category
//   const whereClause = {
//     category: {
//       name: "Ring",
//     },
//   };

//   // If type is provided, add subcategory filter
//   if (type) {
//     // Support both "bridal" and "Bridal Ring" formats
//     // Check if type already contains "Ring", if not, append it
//     const subcategoryName = type.toLowerCase().includes("Ring")
//       ? type
//       : `${type} Ring`;

//     whereClause.subcategory = {
//       name: {
//         equals: subcategoryName,
//         mode: "insensitive",
//       },
//     };
//   }

//   try {
//     const allproducts = await prisma.product.findMany({
//       where: whereClause,
//       include: {
//         category: true,
//         subcategory: true,
//         variants: {
//           include: {
//             images: true,
//           },
//           orderBy: {
//             createdAt: "asc",
//           },
//         },
//       },
//       orderBy: {
//         createdAt: "desc",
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
// const { PrismaClient } = require("@prisma/client");
// const prisma = new PrismaClient();

const getRings = async (req, res) => {
  try {
    // Add cache control headers to prevent 304 responses
    res.set("Cache-Control", "no-store, no-cache, must-revalidate, private");
    res.set("Pragma", "no-cache");
    res.set("Expires", "0");
    res.set("ETag", ""); // Disable ETag

    const {
      // Filtering
      type, // subcategory type (bridal, engagement, etc.)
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

    console.log("get Ring called", type);
    console.log("Full URL:", req.originalUrl);

    // Build WHERE clause for filtering
    const whereClause = {
      AND: [
        {
          category: {
            name: "Ring",
          },
        },
      ],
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

    // Subcategory type filter
    if (type) {
      const subcategoryName = type.toLowerCase().includes("Ring")
        ? type
        : `${type}`;

      whereClause.AND.push({
        subcategory: {
          name: {
            equals: subcategoryName,
            mode: "insensitive",
          },
        },
      });

      // Debug logging for specific types
      if (type === "Solitaire") {
        console.log("Debug: Solitaire filter applied");
        console.log("Debug: Subcategory name:", subcategoryName);

        // Additional debug query to verify the subcategory exists
        const debugSubcategory = await prisma.subcategory.findFirst({
          where: {
            name: {
              equals: subcategoryName,
              mode: "insensitive",
            },
          },
        });

        console.log("Debug: Found subcategory:", debugSubcategory);
      }
    }

    // Search filter (searches in name, description, and productNo)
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

    // Calculate pagination
    const skip = (parseInt(page) - 1) * parseInt(limit);
    const take = parseInt(limit);

    // Fetch total count for pagination
    const totalCount = await prisma.product.count({
      where: whereClause,
    });

    // Fetch Ring with filters
    let Ring = await prisma.product.findMany({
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
            { metalType: "asc" }, // ✅ tie-breaker
            { id: "asc" }, // ✅ final guarantee
          ],
        },
      },
      skip: skip,
      take: take,
    });

    // Debug logging for Solitaire results
    if (type === "Solitaire") {
      console.log("Debug: Number of Ring found:", Ring.length);
      if (Ring.length > 0) {
        console.log("Debug: First ring:", Ring[0].name);
        console.log(
          "Debug: First ring subcategory:",
          Ring[0].subcategory?.name
        );
      }
    }

    // Sort Ring based on sortBy parameter
    if (sortBy === "price") {
      Ring = Ring.sort((a, b) => {
        const minPriceA = Math.min(...a.variants.map((v) => v.price || 0));
        const minPriceB = Math.min(...b.variants.map((v) => v.price || 0));
        return sortOrder === "asc"
          ? minPriceA - minPriceB
          : minPriceB - minPriceA;
      });
    } else if (sortBy === "name") {
      Ring = Ring.sort((a, b) => {
        return sortOrder === "asc"
          ? a.name.localeCompare(b.name)
          : b.name.localeCompare(a.name);
      });
    } else if (sortBy === "createdAt") {
      Ring = Ring.sort((a, b) => {
        const dateA = new Date(a.createdAt);
        const dateB = new Date(b.createdAt);
        return sortOrder === "asc" ? dateA - dateB : dateB - dateA;
      });
    } else if (sortBy === "updatedAt") {
      Ring = Ring.sort((a, b) => {
        const dateA = new Date(a.updatedAt);
        const dateB = new Date(b.updatedAt);
        return sortOrder === "asc" ? dateA - dateB : dateB - dateA;
      });
    }

    // Calculate price range and aggregations for Ring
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

    // Get available filter options based on current ring results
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

    // Get available ring types (subcategories)
    const availableTypes = await prisma.subcategory.findMany({
      where: {
        category: {
          name: "Ring",
        },
        products: {
          some: {
            status: status || "active",
          },
        },
      },
      select: {
        id: true,
        name: true,
        _count: {
          select: {
            products: true,
          },
        },
      },
    });

    // Calculate statistics
    const statistics = {
      totalRings: totalCount,
      totalVariants: Ring.reduce((sum, r) => sum + r.variants.length, 0),
      totalImages: Ring.reduce(
        (sum, r) =>
          sum + r.variants.reduce((vSum, v) => vSum + v.images.length, 0),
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
      types: availableTypes.map((t) => ({
        id: t.id,
        name: t.name,
        productCount: t._count.products,
      })),
      metalTypes: availableMetalTypes.map((m) => m.metalType).filter(Boolean),
      goldKarats: availableGoldKt.map((g) => g.goldKt).filter(Boolean),
    };

    res.json({
      success: true,
      data: Ring,
      pagination: pagination,
      statistics: statistics,
      availableFilters: availableFilters,
      appliedFilters: {
        type,
        metalType,
        minPrice,
        maxPrice,
        goldKt,
        status,
        search,
        sortBy,
        sortOrder,
        inStock,
        minWeight,
        maxWeight,
        hasDiamond,
        minDiamondCt,
        maxDiamondCt,
      },
    });
  } catch (error) {
    console.error("❌ Error fetching Ring:", error);
    res.status(500).json({
      success: false,
      message: "Failed to fetch Ring",
      error: error.message,
    });
  }
};
const getRingById = async (req, res) => {
  try {
    const { id } = req.params;

    if (!id) {
      return res.status(400).json({
        success: false,
        message: "Ring ID is required",
      });
    }

    // Fetch the ring with all its details
    const ring = await prisma.product.findUnique({
      where: {
        id: id,
      },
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
          orderBy: [{ createdAt: "asc" }, { metalType: "asc" }, { id: "asc" }],
        },
      },
    });

    // Check if ring exists
    if (!ring) {
      return res.status(404).json({
        success: false,
        message: "Ring not found",
      });
    }

    // Check if ring belongs to "Ring" category
    if (ring.category?.name !== "Ring") {
      return res.status(400).json({
        success: false,
        message: "This product is not a ring",
      });
    }

    // Check if ring is active (optional - remove if you want to show all)
    if (ring.status !== "active") {
      return res.status(404).json({
        success: false,
        message: "Ring is not available",
      });
    }

    res.json({
      success: true,
      data: ring,
    });
  } catch (error) {
    console.error("❌ Error fetching ring by ID:", error);
    res.status(500).json({
      success: false,
      message: "Failed to fetch ring",
      error: error.message,
    });
  }
};
// Get all available filter options for Ring
const getRingFilterOptions = async (req, res) => {
  try {
    // Get all unique metal types for Ring
    const metalTypesRaw = await prisma.productVariant.findMany({
      select: {
        metalType: true,
      },
      distinct: ["metalType"],
      where: {
        product: {
          category: {
            name: "Ring",
          },
          status: "active",
        },
      },
    });

    // Get all unique gold karats for Ring
    const goldKaratsRaw = await prisma.productVariant.findMany({
      select: {
        goldKt: true,
      },
      distinct: ["goldKt"],
      where: {
        product: {
          category: {
            name: "Ring",
          },
          status: "active",
        },
      },
    });

    // Get all ring types (subcategories) with product counts
    const ringTypes = await prisma.subcategory.findMany({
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
        category: {
          name: "Ring",
        },
        products: {
          some: {
            status: "active",
          },
        },
      },
    });

    // Get price range for Ring only
    const priceRange = await prisma.productVariant.aggregate({
      _min: {
        price: true,
      },
      _max: {
        price: true,
      },
      where: {
        product: {
          category: {
            name: "Ring",
          },
          status: "active",
        },
      },
    });

    // Get weight range for Ring only
    const weightRange = await prisma.productVariant.aggregate({
      _min: {
        goldWeight: true,
      },
      _max: {
        goldWeight: true,
      },
      where: {
        product: {
          category: {
            name: "Ring",
          },
          status: "active",
        },
      },
    });

    // Get diamond carat range for Ring
    const diamondCtRange = await prisma.productVariant.aggregate({
      _min: {
        diamondCt: true,
      },
      _max: {
        diamondCt: true,
      },
      where: {
        product: {
          category: {
            name: "Ring",
          },
          status: "active",
        },
        diamondCt: {
          gt: 0,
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
        ringTypes: ringTypes.map((t) => ({
          id: t.id,
          name: t.name,
          productCount: t._count.products,
        })),
        metalTypes: metalTypes,
        goldKarats: goldKarats,
        priceRange: {
          min: priceRange._min.price || 0,
          max: priceRange._max.price || 0,
        },
        weightRange: {
          min: weightRange._min.goldWeight || 0,
          max: weightRange._max.goldWeight || 0,
        },
        diamondCtRange: {
          min: diamondCtRange._min.diamondCt || 0,
          max: diamondCtRange._max.diamondCt || 0,
        },
      },
    });
  } catch (error) {
    console.error("❌ Error fetching ring filter options:", error);
    res.status(500).json({
      success: false,
      message: "Failed to fetch ring filter options" + error,
      error: error.message,
    });
  }
};

module.exports = { getRings, getRingFilterOptions, getRingById };
// module.exports = { getRings };
