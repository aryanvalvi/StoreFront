// controllers/diamondController.js
const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

/**
 * @route   GET /api/diamonds/filter
 * @desc    Filter diamonds based on multiple criteria
 * @access  Public
 */
// controllers/diamondController.js

const filterDiamonds = async (req, res) => {
  console.log("filter diamonds called");
  try {
    const {
      diamondType,
      shape,
      priceMin,
      priceMax,
      caratMin,
      caratMax,
      cutStart,
      cutEnd,
      colorStart,
      colorEnd,
      clarityStart,
      clarityEnd,
      page = "1",
      limit = "20",
      sortBy = "basePrice",
      sortOrder = "asc",
    } = req.query;
    console.log("filter diamonds called");
    // Arrays MUST MATCH FRONTEND EXACTLY (now using proper casing)
    const cuts = ["Good", "Very Good", "Excellent", "Ideal"];
    const colors = ["K", "J", "I", "H", "G", "F", "E", "D"];
    const clarities = ["SI2", "SI1", "VS2", "VS1", "VVS2", "VVS1", "IF", "FL"];

    // Build where clause dynamically
    const where = {
      status: "Active",
    };

    // Filter by shape
    if (shape && shape !== "all") {
      where.shape = {
        equals: shape,
        mode: "insensitive",
      };
    }

    // Filter by price range
    if (priceMin || priceMax) {
      where.basePrice = {};
      if (priceMin) where.basePrice.gte = parseFloat(priceMin);
      if (priceMax) where.basePrice.lte = parseFloat(priceMax);
    }

    // Filter by carat range
    if (caratMin || caratMax) {
      where.carat = {};
      if (caratMin) where.carat.gte = parseFloat(caratMin);
      if (caratMax) where.carat.lte = parseFloat(caratMax);
    }

    // Filter by cut range
    if (cutStart !== undefined && cutEnd !== undefined) {
      const startIdx = parseInt(cutStart);
      const endIdx = parseInt(cutEnd);
      const selectedCuts = cuts.slice(startIdx, endIdx + 1);
      where.cut = {
        in: selectedCuts,
        mode: "insensitive",
      };
    }

    // Filter by color range
    if (colorStart !== undefined && colorEnd !== undefined) {
      const startIdx = parseInt(colorStart);
      const endIdx = parseInt(colorEnd);
      const selectedColors = colors.slice(startIdx, endIdx + 1);
      where.color = {
        in: selectedColors,
        mode: "insensitive",
      };
    }

    // Filter by clarity range
    if (clarityStart !== undefined && clarityEnd !== undefined) {
      const startIdx = parseInt(clarityStart);
      const endIdx = parseInt(clarityEnd);
      const selectedClarities = clarities.slice(startIdx, endIdx + 1);
      where.clarity = {
        in: selectedClarities,
        mode: "insensitive",
      };
    }

    // Pagination
    const pageNum = parseInt(page);
    const limitNum = parseInt(limit);
    const skip = (pageNum - 1) * limitNum;

    // Sorting
    const orderBy = {};
    orderBy[sortBy] = sortOrder;

    // Execute query
    const [diamonds, totalCount] = await Promise.all([
      prisma.diamond.findMany({
        where,
        include: {
          images: {
            orderBy: {
              imageOrder: "asc",
            },
          },
        },
        orderBy,
        skip,
        take: limitNum,
      }),
      prisma.diamond.count({ where }),
    ]);

    // Calculate pagination metadata
    const totalPages = Math.ceil(totalCount / limitNum);
    const hasNextPage = pageNum < totalPages;
    const hasPrevPage = pageNum > 1;

    return res.status(200).json({
      success: true,
      data: diamonds,
      pagination: {
        currentPage: pageNum,
        totalPages,
        totalCount,
        limit: limitNum,
        hasNextPage,
        hasPrevPage,
      },
      filters: {
        diamondType,
        shape,
        priceRange: { min: priceMin, max: priceMax },
        caratRange: { min: caratMin, max: caratMax },
        cutRange: { start: cutStart, end: cutEnd },
        colorRange: { start: colorStart, end: colorEnd },
        clarityRange: { start: clarityStart, end: clarityEnd },
      },
    });
  } catch (error) {
    console.error("Error filtering diamonds:", error);
    return res.status(500).json({
      success: false,
      message: "Error filtering diamonds",
      error: error.message,
    });
  }
};

/**
 * @route   GET /api/diamonds/filter-options
 * @desc    Get all available filter options (shapes, cuts, colors, clarities)
 * @access  Public
 */
const getFilterOptions = async (req, res) => {
  try {
    // Get unique shapes from database
    const shapes = await prisma.diamond.findMany({
      where: { status: "Active" },
      select: { shape: true },
      distinct: ["shape"],
    });

    const filterOptions = {
      shapes: shapes.map((s) => s.shape).sort(),
      cuts: ["Good", "Very Good", "Excellent", "Ideal"],
      colors: ["K", "J", "I", "H", "G", "F", "E", "D"],
      clarities: ["SI2", "SI1", "VS2", "VS1", "VVS2", "VVS1", "IF", "FL"],
      priceRange: {
        min: 200,
        max: 5000000,
      },
      caratRange: {
        min: 1.0,
        max: 30.0,
      },
    };

    return res.status(200).json({
      success: true,
      data: filterOptions,
    });
  } catch (error) {
    console.error("Error getting filter options:", error);
    return res.status(500).json({
      success: false,
      message: "Error getting filter options",
      error: error.message,
    });
  }
};

/**
 * @route   GET /api/diamonds/:id
 * @desc    Get single diamond by ID
 * @access  Public
 */
const getDiamondById = async (req, res) => {
  try {
    const { id } = req.params;

    const diamond = await prisma.diamond.findUnique({
      where: { id },
      include: {
        images: {
          orderBy: {
            imageOrder: "asc",
          },
        },
      },
    });

    if (!diamond) {
      return res.status(404).json({
        success: false,
        message: "Diamond not found",
      });
    }

    return res.status(200).json({
      success: true,
      data: diamond,
    });
  } catch (error) {
    console.error("Error getting diamond:", error);
    return res.status(500).json({
      success: false,
      message: "Error getting diamond",
      error: error.message,
    });
  }
};

/**
 * @route   GET /api/diamonds/stats
 * @desc    Get statistics for diamond inventory
 * @access  Public
 */
const getDiamondStats = async (req, res) => {
  try {
    const [totalDiamonds, avgPrice, minPrice, maxPrice, totalStock] =
      await Promise.all([
        prisma.diamond.count({ where: { status: "Active" } }),
        prisma.diamond.aggregate({
          where: { status: "Active" },
          _avg: { basePrice: true },
        }),
        prisma.diamond.aggregate({
          where: { status: "Active" },
          _min: { basePrice: true },
        }),
        prisma.diamond.aggregate({
          where: { status: "Active" },
          _max: { basePrice: true },
        }),
        prisma.diamond.aggregate({
          where: { status: "Active" },
          _sum: { stockQty: true },
        }),
      ]);

    return res.status(200).json({
      success: true,
      data: {
        totalDiamonds,
        averagePrice: avgPrice._avg.basePrice || 0,
        minPrice: minPrice._min.basePrice || 0,
        maxPrice: maxPrice._max.basePrice || 0,
        totalStock: totalStock._sum.stockQty || 0,
      },
    });
  } catch (error) {
    console.error("Error getting diamond stats:", error);
    return res.status(500).json({
      success: false,
      message: "Error getting diamond statistics",
      error: error.message,
    });
  }
};

module.exports = {
  filterDiamonds,
  getFilterOptions,
  getDiamondById,
  getDiamondStats,
};
