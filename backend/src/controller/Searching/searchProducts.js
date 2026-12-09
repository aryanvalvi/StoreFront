const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

/**
 * Search Controller
 * Handles search queries with debouncing on the frontend
 */

/**
 * Search products, categories, subcategories with fuzzy matching
 * GET /api/search?q=ring
 */
const searchProducts = async (req, res) => {
  try {
    const { q } = req.query;

    if (!q || typeof q !== "string" || q.trim().length === 0) {
      return res.status(400).json({
        success: false,
        message: "Search query is required",
      });
    }

    const searchTerm = q.trim().toLowerCase();
    const normalizedTerm = searchTerm.trim().toLowerCase();

    const searchVariants = Array.from(
      new Set([
        normalizedTerm,
        normalizedTerm.endsWith("s")
          ? normalizedTerm.slice(0, -1)
          : `${normalizedTerm}s`,
      ])
    );

    // Search in parallel for better performance
    // const [products, categories, subcategories, diamonds, gemstones] =
    //   await Promise.all([
    //     // Search Products
    //     prisma.product.findMany({
    //       where: {
    //         OR: [
    //           { name: { contains: searchTerm, mode: "insensitive" } },
    //           { description: { contains: searchTerm, mode: "insensitive" } },
    //           { productNo: { contains: searchTerm, mode: "insensitive" } },
    //         ],
    //         status: "active",
    //       },
    //       include: {
    //         category: { select: { id: true, name: true } },
    //         subcategory: { select: { id: true, name: true } },
    //         variants: {
    //           take: 1,
    //           include: {
    //             images: {
    //               take: 1,
    //               orderBy: { imageOrder: "asc" },
    //             },
    //           },
    //         },
    //       },
    //       take: 10,
    //     }),

    //     // Search Categories
    //     prisma.category.findMany({
    //       where: {
    //         name: { contains: searchTerm, mode: "insensitive" },
    //       },
    //       include: {
    //         _count: { select: { products: true } },
    //       },
    //       take: 5,
    //     }),

    //     // Search Subcategories
    //     prisma.subcategory.findMany({
    //       where: {
    //         name: { contains: searchTerm, mode: "insensitive" },
    //       },
    //       include: {
    //         category: { select: { id: true, name: true } },
    //         _count: { select: { products: true } },
    //       },
    //       take: 5,
    //     }),

    //     // Search Diamonds
    //     prisma.diamond.findMany({
    //       where: {
    //         OR: [
    //           { name: { contains: searchTerm, mode: "insensitive" } },
    //           { description: { contains: searchTerm, mode: "insensitive" } },
    //           { productNo: { contains: searchTerm, mode: "insensitive" } },
    //           { shape: { contains: searchTerm, mode: "insensitive" } },
    //         ],
    //         status: "Active",
    //       },
    //       include: {
    //         images: {
    //           take: 1,
    //           orderBy: { imageOrder: "asc" },
    //         },
    //       },
    //       take: 10,
    //     }),

    //     // Search Gemstones
    //     prisma.gemstone.findMany({
    //       where: {
    //         OR: [
    //           { name: { contains: searchTerm, mode: "insensitive" } },
    //           { description: { contains: searchTerm, mode: "insensitive" } },
    //           { productNo: { contains: searchTerm, mode: "insensitive" } },
    //           { gemstone: { contains: searchTerm, mode: "insensitive" } },
    //           { shape: { contains: searchTerm, mode: "insensitive" } },
    //         ],
    //         status: "Active",
    //       },
    //       include: {
    //         images: {
    //           take: 1,
    //           orderBy: { imageOrder: "asc" },
    //         },
    //       },
    //       take: 10,
    //     }),
    //   ]);

    const [products, categories, subcategories, diamonds, gemstones] =
      await Promise.all([
        // Search Products
        prisma.product.findMany({
          where: {
            OR: searchVariants.flatMap((term) => [
              { name: { contains: term, mode: "insensitive" } },
              { description: { contains: term, mode: "insensitive" } },
              { productNo: { contains: term, mode: "insensitive" } },
            ]),
            status: "active",
          },
          include: {
            category: { select: { id: true, name: true } },
            subcategory: { select: { id: true, name: true } },
            variants: {
              take: 1,
              include: {
                images: {
                  take: 1,
                  orderBy: { imageOrder: "asc" },
                },
              },
            },
          },
          take: 10,
        }),

        // Search Categories
        prisma.category.findMany({
          where: {
            OR: searchVariants.map((term) => ({
              name: { contains: term, mode: "insensitive" },
            })),
          },
          include: {
            _count: { select: { products: true } },
          },
          take: 5,
        }),

        // Search Subcategories
        prisma.subcategory.findMany({
          where: {
            OR: searchVariants.map((term) => ({
              name: { contains: term, mode: "insensitive" },
            })),
          },
          include: {
            category: { select: { id: true, name: true } },
            _count: { select: { products: true } },
          },
          take: 5,
        }),

        // Search Diamonds
        prisma.diamond.findMany({
          where: {
            OR: searchVariants.flatMap((term) => [
              { name: { contains: term, mode: "insensitive" } },
              { description: { contains: term, mode: "insensitive" } },
              { productNo: { contains: term, mode: "insensitive" } },
              { shape: { contains: term, mode: "insensitive" } },
            ]),
            status: "Active",
          },
          include: {
            images: {
              take: 1,
              orderBy: { imageOrder: "asc" },
            },
          },
          take: 10,
        }),

        // Search Gemstones
        prisma.gemstone.findMany({
          where: {
            OR: searchVariants.flatMap((term) => [
              { name: { contains: term, mode: "insensitive" } },
              { description: { contains: term, mode: "insensitive" } },
              { productNo: { contains: term, mode: "insensitive" } },
              { gemstone: { contains: term, mode: "insensitive" } },
              { shape: { contains: term, mode: "insensitive" } },
            ]),
            status: "Active",
          },
          include: {
            images: {
              take: 1,
              orderBy: { imageOrder: "asc" },
            },
          },
          take: 10,
        }),
      ]);

    // Format results with types
    const results = {
      products: products.map((p) => ({
        id: p.id,
        type: "product",
        title: p.name,
        subtitle: p.category?.name || "Product",
        productNo: p.productNo,
        image: p.variants[0]?.images[0]?.filePath || null,
        price: p.variants[0]?.price || p.basePrice,
        url: `/products/${p.id}`,
      })),

      categories: categories.map((c) => ({
        id: c.id,
        type: "category",
        title: c.name,
        subtitle: `${c._count.products} products`,
        url: `/category/${c.id}`,
      })),

      subcategories: subcategories.map((s) => ({
        id: s.id,
        type: "subcategory",
        title: s.name,
        subtitle: s.category.name,
        url: `/subcategory/${s.id}`,
      })),

      diamonds: diamonds.map((d) => ({
        id: d.id,
        type: "diamond",
        title: d.name,
        subtitle: `${d.carat}ct ${d.shape} ${d.color} ${d.clarity}`,
        productNo: d.productNo,
        image: d.images[0]?.filePath || null,
        price: d.basePrice,
        url: `/diamonds/${d.id}`,
      })),

      gemstones: gemstones.map((g) => ({
        id: g.id,
        type: "gemstone",
        title: g.name,
        subtitle: `${g.carat}ct ${g.gemstone}`,
        productNo: g.productNo,
        image: g.images[0]?.filePath || null,
        price: g.basePrice,
        url: `/gemstones/${g.id}`,
      })),
    };

    const totalResults =
      results.products.length +
      results.categories.length +
      results.subcategories.length +
      results.diamonds.length +
      results.gemstones.length;

    return res.status(200).json({
      success: true,
      query: searchTerm,
      totalResults,
      results,
    });
  } catch (error) {
    console.error("Search error:", error);
    return res.status(500).json({
      success: false,
      message: "Error performing search",
      error: error.message,
    });
  }
};

/**
 * Get products by category
 * GET /api/search/category/:categoryId
 */
const getProductsByCategory = async (req, res) => {
  try {
    const { categoryId } = req.params;
    const { page = 1, limit = 20 } = req.query;

    const skip = (Number(page) - 1) * Number(limit);

    const [products, total, category] = await Promise.all([
      prisma.product.findMany({
        where: {
          categoryId,
          status: "active",
        },
        include: {
          category: true,
          subcategory: true,
          variants: {
            include: {
              images: {
                take: 1,
                orderBy: { imageOrder: "asc" },
              },
            },
          },
        },
        skip,
        take: Number(limit),
      }),
      prisma.product.count({
        where: { categoryId, status: "active" },
      }),
      prisma.category.findUnique({
        where: { id: categoryId },
      }),
    ]);

    return res.status(200).json({
      success: true,
      category,
      products,
      pagination: {
        total,
        page: Number(page),
        limit: Number(limit),
        totalPages: Math.ceil(total / Number(limit)),
      },
    });
  } catch (error) {
    console.error("Category products error:", error);
    return res.status(500).json({
      success: false,
      message: "Error fetching category products",
    });
  }
};

/**
 * Get products by subcategory
 * GET /api/search/subcategory/:subcategoryId
 */
const getProductsBySubcategory = async (req, res) => {
  try {
    const { subcategoryId } = req.params;
    const { page = 1, limit = 20 } = req.query;

    const skip = (Number(page) - 1) * Number(limit);

    const [products, total, subcategory] = await Promise.all([
      prisma.product.findMany({
        where: {
          subcategoryId,
          status: "active",
        },
        include: {
          category: true,
          subcategory: true,
          variants: {
            include: {
              images: {
                take: 1,
                orderBy: { imageOrder: "asc" },
              },
            },
          },
        },
        skip,
        take: Number(limit),
      }),
      prisma.product.count({
        where: { subcategoryId, status: "active" },
      }),
      prisma.subcategory.findUnique({
        where: { id: subcategoryId },
        include: { category: true },
      }),
    ]);

    return res.status(200).json({
      success: true,
      subcategory,
      products,
      pagination: {
        total,
        page: Number(page),
        limit: Number(limit),
        totalPages: Math.ceil(total / Number(limit)),
      },
    });
  } catch (error) {
    console.error("Subcategory products error:", error);
    return res.status(500).json({
      success: false,
      message: "Error fetching subcategory products",
    });
  }
};

/**
 * Get search suggestions (for autocomplete)
 * GET /api/search/suggestions?q=rin
 */
const getSearchSuggestions = async (req, res) => {
  try {
    const { q } = req.query;

    if (!q || typeof q !== "string" || q.trim().length < 2) {
      return res.status(200).json({
        success: true,
        suggestions: [],
      });
    }

    const searchTerm = q.trim().toLowerCase();

    // Get quick suggestions
    const [productNames, categoryNames, subcategoryNames] = await Promise.all([
      prisma.product.findMany({
        where: {
          name: { contains: searchTerm, mode: "insensitive" },
          status: "active",
        },
        select: { name: true },
        take: 5,
      }),
      prisma.category.findMany({
        where: {
          name: { contains: searchTerm, mode: "insensitive" },
        },
        select: { name: true },
        take: 3,
      }),
      prisma.subcategory.findMany({
        where: {
          name: { contains: searchTerm, mode: "insensitive" },
        },
        select: { name: true },
        take: 3,
      }),
    ]);

    const suggestions = [
      ...productNames.map((p) => p.name),
      ...categoryNames.map((c) => c.name),
      ...subcategoryNames.map((s) => s.name),
    ].slice(0, 8);

    return res.status(200).json({
      success: true,
      suggestions: [...new Set(suggestions)], // Remove duplicates
    });
  } catch (error) {
    console.error("Suggestions error:", error);
    return res.status(500).json({
      success: false,
      suggestions: [],
    });
  }
};

// Export all functions
module.exports = {
  searchProducts,
  getProductsByCategory,
  getProductsBySubcategory,
  getSearchSuggestions,
};
