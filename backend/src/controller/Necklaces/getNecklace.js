const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

const getNecklace = async (req, res) => {
  try {
    const {
      // Filtering
      type, // subcategory type (tanmaniya, pendant, etc.)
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
      AND: [
        {
          category: {
            name: {
              in: ["Necklace", "Pendants"], // Include both categories
              mode: "insensitive",
            },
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
      whereClause.AND.push({
        subcategory: {
          name: {
            equals: type,
            mode: "insensitive",
          },
        },
      });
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

    // Fetch Necklace with filters
    let Necklace = await prisma.product.findMany({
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

    // Sort Necklace based on sortBy parameter
    if (sortBy === "price") {
      Necklace = Necklace.sort((a, b) => {
        const minPriceA = Math.min(...a.variants.map((v) => v.price || 0));
        const minPriceB = Math.min(...b.variants.map((v) => v.price || 0));
        return sortOrder === "asc"
          ? minPriceA - minPriceB
          : minPriceB - minPriceA;
      });
    } else if (sortBy === "name") {
      Necklace = Necklace.sort((a, b) => {
        return sortOrder === "asc"
          ? a.name.localeCompare(b.name)
          : b.name.localeCompare(a.name);
      });
    } else if (sortBy === "createdAt") {
      Necklace = Necklace.sort((a, b) => {
        const dateA = new Date(a.createdAt);
        const dateB = new Date(b.createdAt);
        return sortOrder === "asc" ? dateA - dateB : dateB - dateA;
      });
    } else if (sortBy === "updatedAt") {
      Necklace = Necklace.sort((a, b) => {
        const dateA = new Date(a.updatedAt);
        const dateB = new Date(b.updatedAt);
        return sortOrder === "asc" ? dateA - dateB : dateB - dateA;
      });
    }

    // Calculate price range and aggregations for Necklace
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

    // Get available filter options based on current necklace results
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

    // Get available necklace types (subcategories)
    const availableTypes = await prisma.subcategory.findMany({
      where: {
        category: {
          name: {
            in: ["Necklace", "Pendants"], // Include both categories
            mode: "insensitive",
          },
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
      totalNecklaces: totalCount,
      totalVariants: Necklace.reduce((sum, n) => sum + n.variants.length, 0),
      totalImages: Necklace.reduce(
        (sum, n) =>
          sum + n.variants.reduce((vSum, v) => vSum + v.images.length, 0),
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
      data: Necklace,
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
    console.error("❌ Error fetching Necklace:", error);
    res.status(500).json({
      success: false,
      message: "Failed to fetch Necklace",
      error: error.message,
    });
  }
};
const getNecklaceFilterOptions = async (req, res) => {
  try {
    // Get all unique metal types for Necklace (from multiple categories)
    const metalTypesRaw = await prisma.productVariant.findMany({
      select: {
        metalType: true,
      },
      distinct: ["metalType"],
      where: {
        product: {
          category: {
            name: {
              in: ["Necklace", "Pendants"], // Include both categories
              mode: "insensitive",
            },
          },
          status: "active",
        },
      },
    });

    // Get all unique gold karats for Necklace
    const goldKaratsRaw = await prisma.productVariant.findMany({
      select: {
        goldKt: true,
      },
      distinct: ["goldKt"],
      where: {
        product: {
          category: {
            name: {
              in: ["Necklace", "Pendants"], // Include both categories
              mode: "insensitive",
            },
          },
          status: "active",
        },
        goldKt: {
          not: null,
        },
      },
    });

    // Get all necklace types (subcategories) with product counts
    const necklaceTypes = await prisma.subcategory.findMany({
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
          name: {
            in: ["Necklace", "Pendants"], // Include both categories
            mode: "insensitive",
          },
        },
        products: {
          some: {
            status: "active",
          },
        },
      },
    });

    // Get price range for Necklace only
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
            name: {
              in: ["Necklace", "Pendants"], // Include both categories
              mode: "insensitive",
            },
          },
          status: "active",
        },
        price: {
          not: null,
        },
      },
    });

    // Get weight range for Necklace only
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
            name: {
              in: ["Necklace", "Pendants"], // Include both categories
              mode: "insensitive",
            },
          },
          status: "active",
        },
        goldWeight: {
          not: null,
        },
      },
    });

    // Get diamond carat range for Necklace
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
            name: {
              in: ["Necklace", "Pendants"], // Include both categories
              mode: "insensitive",
            },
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
        necklaceTypes: necklaceTypes.map((t) => ({
          id: t.id,
          name: t.name,
          productCount: t._count.products,
        })),
        metalTypes: metalTypes,
        goldKarats: goldKarats,
        priceRange: {
          min: priceRange._min.price || 0,
          max: priceRange._max.price || 100000,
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
    console.error("❌ Error fetching necklace filter options:", error);
    res.status(500).json({
      success: false,
      message: "Failed to fetch necklace filter options",
      error: error.message,
    });
  }
};
module.exports = { getNecklace, getNecklaceFilterOptions };
