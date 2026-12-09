const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

// const getBracelet = async (req, res) => {
//   const { type } = req.query;

//   try {
//     const whereClause = {
//       category: {
//         name: {
//           in: ["Bracelet", "bangle", "Bracelet", "Bracelet"],
//           mode: "insensitive",
//         },
//       },
//     };

//     // If ?type is provided → filter directly
//     if (type) {
//       whereClause.subcategory = {
//         name: {
//           contains: type, // <--- IMPORTANT
//           mode: "insensitive",
//         },
//       };
//     }

//     const allproducts = await prisma.product.findMany({
//       where: whereClause,
//       include: {
//         category: true,
//         subcategory: true,
//         variants: {
//           include: { images: true },
//           orderBy: { createdAt: "asc" },
//         },
//       },
//       orderBy: { createdAt: "desc" },
//     });

//     const summary = {
//       totalProducts: allproducts.length,
//       totalVariants: allproducts.reduce((s, p) => s + p.variants.length, 0),
//       totalImages: allproducts.reduce(
//         (s, p) => s + p.variants.reduce((x, v) => x + v.images.length, 0),
//         0
//       ),
//     };

//     res.json({ success: true, data: allproducts, summary });
//   } catch (error) {
//     console.error("❌ Error fetching products:", error);
//     res.status(500).json({
//       success: false,
//       message: "Failed to fetch products",
//       error: error.message,
//     });
//   }
// };

const getBracelet = async (req, res) => {
  try {
    const {
      type, // <-- ADD THIS - this comes from ?type=bangles
      category,
      subcategory,
      metalType,
      goldKt,
      minPrice,
      maxPrice,
      search,
      sortBy = "createdAt",
      sortOrder = "desc",
      page = 1,
      limit = 20,
      inStock,
      hasDiamond,
    } = req.query;

    // Build where clause
    const where = {
      status: "active",
      category: {
        name: "Bracelet", // Always filter by Bracelet category
      },
      // Filter by type (from URL) OR subcategory (from filter)
      ...(type && {
        subcategory: {
          name: {
            equals: type,
            mode: "insensitive", // Case-insensitive match
          },
        },
      }),
      ...(subcategory &&
        !type && {
          subcategory: {
            name: subcategory,
          },
        }),
      // Add category filter (if provided)
      ...(category && {
        category: {
          name: category,
        },
      }),
      // Search filter
      ...(search && {
        OR: [
          { name: { contains: search, mode: "insensitive" } },
          { description: { contains: search, mode: "insensitive" } },
        ],
      }),
      // Variants filters
      variants: {
        some: {
          ...(metalType && { metalType }),
          ...(goldKt && { goldKt }),
          ...(minPrice && { price: { gte: parseFloat(minPrice) } }),
          ...(maxPrice && { price: { lte: parseFloat(maxPrice) } }),
          ...(inStock === "true" && { stockQty: { gt: 0 } }),
          ...(hasDiamond === "true" && { diamondCt: { gt: 0 } }),
        },
      },
    };

    // Count total items
    const totalItems = await prisma.product.count({ where });

    // Fetch products
    const products = await prisma.product.findMany({
      where,
      include: {
        category: true,
        subcategory: true,
        variants: {
          include: {
            images: {
              orderBy: { imageOrder: "asc" },
            },
          },
        },
      },
      orderBy: {
        [sortBy]: sortOrder,
      },
      skip: (parseInt(page) - 1) * parseInt(limit),
      take: parseInt(limit),
    });

    // Pagination info
    const totalPages = Math.ceil(totalItems / parseInt(limit));
    const pagination = {
      currentPage: parseInt(page),
      totalPages,
      totalItems,
      itemsPerPage: parseInt(limit),
      hasNextPage: parseInt(page) < totalPages,
      hasPreviousPage: parseInt(page) > 1,
    };

    res.json({
      success: true,
      data: products,
      pagination,
    });
  } catch (error) {
    console.error("❌ Error fetching Bracelet:", error);
    res.status(500).json({
      success: false,
      message: "Failed to fetch Bracelet",
      error: error.message,
    });
  }
};

// const getBraceletFilterOptions = async (req, res) => {
//   try {
//     // Get all unique metal types for Bracelet
//     const metalTypesRaw = await prisma.productVariant.findMany({
//       select: {
//         metalType: true,
//       },
//       distinct: ["metalType"],
//       where: {
//         product: {
//           category: {
//             name: "Bracelet",
//           },
//           status: "active",
//         },
//       },
//     });

//     // Get all unique gold karats for Bracelet
//     const goldKaratsRaw = await prisma.productVariant.findMany({
//       select: {
//         goldKt: true,
//       },
//       distinct: ["goldKt"],
//       where: {
//         product: {
//           category: {
//             name: "Bracelet",
//           },
//           status: "active",
//         },
//         goldKt: {
//           not: null,
//         },
//       },
//     });

//     // Get all bracelet types (subcategories) with product counts
//     const braceletTypes = await prisma.subcategory.findMany({
//       select: {
//         id: true,
//         name: true,
//         _count: {
//           select: {
//             products: {
//               where: {
//                 status: "active",
//               },
//             },
//           },
//         },
//       },
//       where: {
//         category: {
//           name: "Bracelet",
//         },
//         products: {
//           some: {
//             status: "active",
//           },
//         },
//       },
//     });

//     // Get price range for Bracelet only
//     const priceRange = await prisma.productVariant.aggregate({
//       _min: {
//         price: true,
//       },
//       _max: {
//         price: true,
//       },
//       where: {
//         product: {
//           category: {
//             name: "Bracelet",
//           },
//           status: "active",
//         },
//       },
//     });

//     // Get weight range for Bracelet only
//     const weightRange = await prisma.productVariant.aggregate({
//       _min: {
//         goldWeight: true,
//       },
//       _max: {
//         goldWeight: true,
//       },
//       where: {
//         product: {
//           category: {
//             name: "Bracelet",
//           },
//           status: "active",
//         },
//       },
//     });

//     // Get diamond carat range for Bracelet
//     const diamondCtRange = await prisma.productVariant.aggregate({
//       _min: {
//         diamondCt: true,
//       },
//       _max: {
//         diamondCt: true,
//       },
//       where: {
//         product: {
//           category: {
//             name: "Bracelet",
//           },
//           status: "active",
//         },
//         diamondCt: {
//           gt: 0,
//         },
//       },
//     });

//     // Filter out null values and format response
//     const metalTypes = metalTypesRaw
//       .map((m) => m.metalType)
//       .filter((mt) => mt !== null && mt !== undefined && mt !== "");

//     const goldKarats = goldKaratsRaw
//       .map((g) => g.goldKt)
//       .filter((gk) => gk !== null && gk !== undefined && gk !== "");

//     res.json({
//       success: true,
//       filters: {
//         braceletTypes: braceletTypes.map((t) => ({
//           id: t.id,
//           name: t.name,
//           productCount: t._count.products,
//         })),
//         metalTypes: metalTypes,
//         goldKarats: goldKarats,
//         priceRange: {
//           min: priceRange._min.price || 0,
//           max: priceRange._max.price || 0,
//         },
//         weightRange: {
//           min: weightRange._min.goldWeight || 0,
//           max: weightRange._max.goldWeight || 0,
//         },
//         diamondCtRange: {
//           min: diamondCtRange._min.diamondCt || 0,
//           max: diamondCtRange._max.diamondCt || 0,
//         },
//       },
//     });
//   } catch (error) {
//     console.error("❌ Error fetching bracelet filter options:", error);
//     res.status(500).json({
//       success: false,
//       message: "Failed to fetch bracelet filter options",
//       error: error.message,
//     });
//   }
// };
const getBraceletFilterOptions = async (req, res) => {
  try {
    // Get all unique metal types for Bracelet
    const metalTypesRaw = await prisma.productVariant.findMany({
      select: {
        metalType: true,
      },
      distinct: ["metalType"],
      where: {
        product: {
          category: {
            name: "Bracelet",
          },
          status: "active",
        },
      },
    });

    // Get all unique gold karats for Bracelet
    const goldKaratsRaw = await prisma.productVariant.findMany({
      select: {
        goldKt: true,
      },
      distinct: ["goldKt"],
      where: {
        product: {
          category: {
            name: "Bracelet",
          },
          status: "active",
        },
      },
    });

    // Get all bracelet types (subcategories) with product counts
    const ringTypesRaw = await prisma.subcategory.findMany({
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
          name: "Bracelet",
        },
        products: {
          some: {
            status: "active",
          },
        },
      },
    });

    // --- START: Deduplication Logic ---
    // Create a Map to store unique subcategories by name
    const uniqueRingTypesMap = new Map();

    ringTypesRaw.forEach((type) => {
      // If we've seen this name before, just add to its product count
      if (uniqueRingTypesMap.has(type.name)) {
        const existing = uniqueRingTypesMap.get(type.name);
        existing.productCount += type._count.products;
      } else {
        // If it's the first time, add it to the map
        uniqueRingTypesMap.set(type.name, {
          id: type.id, // We'll keep the ID of the first one we find
          name: type.name,
          productCount: type._count.products,
        });
      }
    });

    // Convert the Map values back to an array for the response
    const ringTypes = Array.from(uniqueRingTypesMap.values());
    // --- END: Deduplication Logic ---

    // Get price range for Bracelet only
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
            name: "Bracelet",
          },
          status: "active",
        },
      },
    });

    // Get weight range for Bracelet only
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
            name: "Bracelet",
          },
          status: "active",
        },
      },
    });

    // Get diamond carat range for Bracelet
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
            name: "Bracelet",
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
        ringTypes: ringTypes, // Use the new deduplicated array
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
    console.error("❌ Error fetching bracelet filter options:", error);
    res.status(500).json({
      success: false,
      // Corrected the error message to be more accurate
      message: "Failed to fetch bracelet filter options: " + error.message,
      error: error.message,
    });
  }
};
module.exports = { getBracelet, getBraceletFilterOptions };
