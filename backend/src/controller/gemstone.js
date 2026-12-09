const { PrismaClient } = require("@prisma/client");
const fs = require("fs");

const prisma = new PrismaClient();

/**
 * @route   POST /api/gemstones/add
 * @desc    Add a new gemstone product
 * @access  Private/Admin
 */
const addGemstone = async (req, res) => {
  try {
    // Parsing the gemstone data from request body
    const {
      productNo,
      productName: name,
      description,
      gemstone,
      shape,
      carat,
      basePrice,
      status,
      stockQty,
    } = req.body;

    console.log("Processing Gemstone:", name);
    console.log("Uploaded images:", req.files?.length || 0);

    // Custom validation
    if (!productNo || !name || !gemstone || !shape || !carat || !basePrice) {
      return res.status(400).json({
        success: false,
        message:
          "Missing required fields: productNo, name, gemstone, shape, carat, basePrice",
      });
    }

    // Validate images (max 4)
    const uploadedFiles = req.files || [];
    if (uploadedFiles.length === 0) {
      return res.status(400).json({
        success: false,
        message: "At least 1 image is required",
      });
    }

    if (uploadedFiles.length > 4) {
      uploadedFiles.forEach((file) => {
        fs.unlink(file.path, (err) => {
          if (err) console.error("Error deleting file:", file.path, err);
        });
      });
      return res.status(400).json({
        success: false,
        message: "Maximum 4 images are allowed",
      });
    }

    // Checking for duplicate product
    const existingGemstone = await prisma.gemstone.findUnique({
      where: { productNo: productNo },
    });

    if (existingGemstone) {
      uploadedFiles.forEach((file) => {
        fs.unlink(file.path, (err) => {
          if (err) console.error("Error deleting file:", file.path, err);
        });
      });

      return res.status(409).json({
        success: false,
        message: `Gemstone with Product No "${productNo}" already exists`,
      });
    }

    // Prepare image data
    const imageData = uploadedFiles.map((file, index) => ({
      filePath: file.path,
      filename: file.filename,
      imageOrder: index, // 0,1,2,3
    }));

    console.log(`📸 Processing ${imageData.length} images`);

    // Create new gemstone with images
    const newGemstone = await prisma.gemstone.create({
      data: {
        productNo,
        gemstone,
        name,
        description: description || null,
        shape,
        carat: parseFloat(carat),
        basePrice: parseFloat(basePrice),
        status: status || "Active",
        stockQty: stockQty ? parseInt(stockQty) : 1,
        // Create images
        images: {
          create: imageData,
        },
      },
      include: {
        images: true,
      },
    });

    console.log(
      `✅ Created Gemstone: ${newGemstone.name} with ${newGemstone.images.length} images`
    );

    return res.status(201).json({
      success: true,
      message: "Gemstone created successfully",
      data: newGemstone,
    });
  } catch (error) {
    console.error("❌ Error in addGemstone:", error);

    // Clean up uploaded files if there's an error
    if (req.files && Array.isArray(req.files)) {
      req.files.forEach((file) => {
        fs.unlink(file.path, (err) => {
          if (err) console.error("Error deleting file:", file.path, err);
        });
      });
    }

    return res.status(500).json({
      success: false,
      message: error.message || "Error creating gemstone",
      error: process.env.NODE_ENV === "development" ? error.stack : undefined,
    });
  }
};

/**
 * @route   GET /api/gemstones
 * @desc    Get all gemstones with pagination
 * @access  Public
 */
const getAllGemstones = async (req, res) => {
  try {
    const { page = 1, limit = 20, status } = req.query;
    const skip = (parseInt(page) - 1) * parseInt(limit);

    const where = status ? { status } : {};

    const [gemstones, total] = await Promise.all([
      prisma.gemstone.findMany({
        where,
        skip,
        take: parseInt(limit),
        include: {
          images: {
            orderBy: {
              imageOrder: "asc",
            },
          },
        },
        orderBy: {
          createdAt: "desc",
        },
      }),
      prisma.gemstone.count({ where }),
    ]);

    return res.status(200).json({
      success: true,
      data: gemstones,
      pagination: {
        total,
        page: parseInt(page),
        limit: parseInt(limit),
        totalPages: Math.ceil(total / parseInt(limit)),
      },
    });
  } catch (error) {
    console.error("❌ Error in getAllGemstones:", error);
    return res.status(500).json({
      success: false,
      message: "Error fetching gemstones",
    });
  }
};

/**
 * @route   GET /api/gemstones/:id
 * @desc    Get single gemstone by ID
 * @access  Public
 */
const getGemstoneById = async (req, res) => {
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
        message: "Gemstone not found",
      });
    }

    return res.status(200).json({
      success: true,
      data: gemstone,
    });
  } catch (error) {
    console.error("❌ Error in getGemstoneById:", error);
    return res.status(500).json({
      success: false,
      message: "Error fetching gemstone",
    });
  }
};

/**
 * @route   PUT /api/gemstones/:id
 * @desc    Update gemstone
 * @access  Private/Admin
 */
const updateGemstone = async (req, res) => {
  try {
    const { id } = req.params;
    const {
      name,
      description,
      gemstone: gemstoneType,
      shape,
      carat,
      basePrice,
      status,
      stockQty,
    } = req.body;

    const existingGemstone = await prisma.gemstone.findUnique({
      where: { id },
    });

    if (!existingGemstone) {
      return res.status(404).json({
        success: false,
        message: "Gemstone not found",
      });
    }

    const updatedGemstone = await prisma.gemstone.update({
      where: { id },
      data: {
        name: name || existingGemstone.name,
        description:
          description !== undefined
            ? description
            : existingGemstone.description,
        gemstone: gemstoneType || existingGemstone.gemstone,
        shape: shape || existingGemstone.shape,
        carat: carat ? parseFloat(carat) : existingGemstone.carat,
        basePrice: basePrice
          ? parseFloat(basePrice)
          : existingGemstone.basePrice,
        status: status || existingGemstone.status,
        stockQty: stockQty ? parseInt(stockQty) : existingGemstone.stockQty,
      },
      include: {
        images: {
          orderBy: {
            imageOrder: "asc",
          },
        },
      },
    });

    return res.status(200).json({
      success: true,
      message: "Gemstone updated successfully",
      data: updatedGemstone,
    });
  } catch (error) {
    console.error("❌ Error in updateGemstone:", error);
    return res.status(500).json({
      success: false,
      message: "Error updating gemstone",
    });
  }
};

/**
 * @route   DELETE /api/gemstones/:id
 * @desc    Delete gemstone
 * @access  Private/Admin
 */
const deleteGemstone = async (req, res) => {
  try {
    const { id } = req.params;

    const gemstone = await prisma.gemstone.findUnique({
      where: { id },
      include: {
        images: true,
      },
    });

    if (!gemstone) {
      return res.status(404).json({
        success: false,
        message: "Gemstone not found",
      });
    }

    // Delete image files from filesystem
    gemstone.images.forEach((image) => {
      fs.unlink(image.filePath, (err) => {
        if (err) console.error("Error deleting file:", image.filePath, err);
      });
    });

    // Delete from database (cascade will delete images)
    await prisma.gemstone.delete({
      where: { id },
    });

    return res.status(200).json({
      success: true,
      message: "Gemstone deleted successfully",
    });
  } catch (error) {
    console.error("❌ Error in deleteGemstone:", error);
    return res.status(500).json({
      success: false,
      message: "Error deleting gemstone",
    });
  }
};

module.exports = {
  addGemstone,
  getAllGemstones,
  getGemstoneById,
  updateGemstone,
  deleteGemstone,
};