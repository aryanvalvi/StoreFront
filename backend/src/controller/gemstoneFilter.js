// controllers/gemstoneController.js
const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

/**
 * @route   GET /api/gemstones/filter
 * @desc    Filter gemstones based on multiple criteria
 * @access  Public
 */
const filtergemstones = async (req, res) => {
  console.log("filter gemstones called");
  console.log("Query params:", req.query);
  
  try {
    const {
      gemstoneType,
      shape,
      priceMin,
      priceMax,
      caratMin,
      caratMax,
      page = "1",
      limit = "20",
      sortBy = "basePrice",
      sortOrder = "asc",
    } = req.query;

    // Build where clause dynamically
    const where = {
      status: "Active",
    };

    // Filter by gemstone type (only if provided and not "all")
    if (gemstoneType && gemstoneType !== "all" && gemstoneType.toLowerCase() !== "all") {
      where.gemstone = {
        equals: gemstoneType,
        mode: "insensitive",
      };
    }

    // Filter by shape (only if not "all")
    if (shape && shape !== "all" && shape.toLowerCase() !== "all") {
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

    console.log("Filter where clause:", JSON.stringify(where, null, 2));

    // Pagination
    const pageNum = parseInt(page);
    const limitNum = parseInt(limit);
    const skip = (pageNum - 1) * limitNum;

    // Sorting
    const orderBy = {};
    orderBy[sortBy] = sortOrder;

    // Execute query
    const [gemstones, totalCount] = await Promise.all([
      prisma.gemstone.findMany({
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
      prisma.gemstone.count({ where }),
    ]);

    console.log(`Found ${totalCount} gemstones matching filters`);

    // Calculate pagination metadata
    const totalPages = Math.ceil(totalCount / limitNum);
    const hasNextPage = pageNum < totalPages;
    const hasPrevPage = pageNum > 1;

    return res.status(200).json({
      success: true,
      data: gemstones,
      pagination: {
        currentPage: pageNum,
        totalPages,
        totalCount,
        limit: limitNum,
        hasNextPage,
        hasPrevPage,
      },
      filters: {
        gemstoneType,
        shape,
        priceRange: { min: priceMin, max: priceMax },
        caratRange: { min: caratMin, max: caratMax },
      },
    });
  } catch (error) {
    console.error("Error filtering gemstones:", error);
    return res.status(500).json({
      success: false,
      message: "Error filtering gemstones",
      error: error.message,
    });
  }
};

/**
 * @route   GET /api/gemstones/filter-options
 * @desc    Get all available filter options (shapes, gemstone types)
 * @access  Public
 */
const getFilterOptions = async (req, res) => {
  try {
    // Get unique shapes from database
    const shapes = await prisma.gemstone.findMany({
      where: { status: "Active" },
      select: { shape: true },
      distinct: ["shape"],
    });

    // Get unique gemstone types
    const gemstoneTypes = await prisma.gemstone.findMany({
      where: { status: "Active" },
      select: { gemstone: true },
      distinct: ["gemstone"],
    });

    // Get price range
    const priceStats = await prisma.gemstone.aggregate({
      where: { status: "Active" },
      _min: { basePrice: true },
      _max: { basePrice: true },
    });

    // Get carat range
    const caratStats = await prisma.gemstone.aggregate({
      where: { status: "Active" },
      _min: { carat: true },
      _max: { carat: true },
    });

    const filterOptions = {
      shapes: shapes.map((s) => s.shape).sort(),
      gemstoneTypes: gemstoneTypes.map((g) => g.gemstone).sort(),
      priceRange: {
        min: priceStats._min.basePrice || 200,
        max: priceStats._max.basePrice || 5000000,
      },
      caratRange: {
        min: caratStats._min.carat || 1.0,
        max: caratStats._max.carat || 30.0,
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
 * @route   GET /api/gemstones/:id
 * @desc    Get single gemstone by ID
 * @access  Public
 */
const getgemstoneById = async (req, res) => {
  try {
    const { id } = req.params;

    const gemstone = await prisma.gemstone.findUnique({
      where: { id },
      include: {
        images: {
          orderBy: {
            imageOrder: "asc",
          },
        },
      },
    });

    if (!gemstone) {
      return res.status(404).json({
        success: false,
        message: "gemstone not found",
      });
    }

    return res.status(200).json({
      success: true,
      data: gemstone,
    });
  } catch (error) {
    console.error("Error getting gemstone:", error);
    return res.status(500).json({
      success: false,
      message: "Error getting gemstone",
      error: error.message,
    });
  }
};

/**
 * @route   GET /api/gemstones/stats
 * @desc    Get statistics for gemstone inventory
 * @access  Public
 */
const getgemstoneStats = async (req, res) => {
  try {
    const [totalgemstones, avgPrice, minPrice, maxPrice, totalStock] =
      await Promise.all([
        prisma.gemstone.count({ where: { status: "Active" } }),
        prisma.gemstone.aggregate({
          where: { status: "Active" },
          _avg: { basePrice: true },
        }),
        prisma.gemstone.aggregate({
          where: { status: "Active" },
          _min: { basePrice: true },
        }),
        prisma.gemstone.aggregate({
          where: { status: "Active" },
          _max: { basePrice: true },
        }),
        prisma.gemstone.aggregate({
          where: { status: "Active" },
          _sum: { stockQty: true },
        }),
      ]);

    return res.status(200).json({
      success: true,
      data: {
        totalgemstones,
        averagePrice: avgPrice._avg.basePrice || 0,
        minPrice: minPrice._min.basePrice || 0,
        maxPrice: maxPrice._max.basePrice || 0,
        totalStock: totalStock._sum.stockQty || 0,
      },
    });
  } catch (error) {
    console.error("Error getting gemstone stats:", error);
    return res.status(500).json({
      success: false,
      message: "Error getting gemstone statistics",
      error: error.message,
    });
  }
};

module.exports = {
  filtergemstones,
  getFilterOptions,
  getgemstoneById,
  getgemstoneStats,
};