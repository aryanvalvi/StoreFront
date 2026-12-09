const { PrismaClient } = require("@prisma/client");
const fs = require("fs");

const prisma = new PrismaClient();

/**
 * Add single diamond with image upload (max 4 images)
 */
const addDiamond = async (req, res) => {
  try {
    // Parse diamond data from request body
    const {
      productNo,
      productName: name,
      description,
      shape,
      cut,
      color,
      clarity,
      carat,
      basePrice,
      status,
      stockQty,
    } = req.body;

    console.log("📦 Processing diamond:", name);
    console.log("🖼️ Uploaded files:", req.files?.length || 0);

    // ========================================
    // VALIDATION
    // ========================================
    if (
      !productNo ||
      !name ||
      !shape ||
      !cut ||
      !color ||
      !clarity ||
      !carat ||
      !basePrice
    ) {
      return res.status(400).json({
        success: false,
        message:
          "Missing required fields: productNo, name, shape, cut, color, clarity, carat, basePrice",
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
      // Clean up extra files
      uploadedFiles.forEach((file) => {
        fs.unlink(file.path, (err) => {
          if (err) console.error("Error deleting file:", file.path, err);
        });
      });
      return res.status(400).json({
        success: false,
        message: "Maximum 4 images allowed",
      });
    }

    // ========================================
    // CHECK FOR DUPLICATES
    // ========================================
    const existingDiamond = await prisma.diamond.findUnique({
      where: { productNo: productNo },
    });

    if (existingDiamond) {
      // Clean up uploaded files
      uploadedFiles.forEach((file) => {
        fs.unlink(file.path, (err) => {
          if (err) console.error("Error deleting file:", file.path, err);
        });
      });

      return res.status(409).json({
        success: false,
        message: `Diamond with Product No "${productNo}" already exists`,
      });
    }

    // ========================================
    // PREPARE IMAGE DATA
    // ========================================
    const imageData = uploadedFiles.map((file, index) => ({
      filePath: file.path,
      filename: file.filename,
      imageOrder: index, // 0, 1, 2, 3
    }));

    console.log(`📸 Processing ${imageData.length} images`);

    // ========================================
    // CREATE DIAMOND WITH IMAGES
    // ========================================
    const newDiamond = await prisma.diamond.create({
      data: {
        productNo,
        name,
        description: description || null,
        shape,
        cut,
        color,
        clarity,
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
      `✅ Created diamond: ${newDiamond.name} with ${newDiamond.images.length} images`
    );

    return res.status(201).json({
      success: true,
      message: "Diamond created successfully",
      data: newDiamond,
    });
  } catch (error) {
    console.error("❌ Error in addDiamond:", error);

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
      message: error.message || "Error creating diamond",
      error: process.env.NODE_ENV === "development" ? error.stack : undefined,
    });
  }
};
const addDiamondsBulk = async (req, res) => {
  try {
    // Parse diamonds data from JSON string
    const diamondsData = JSON.parse(req.body.diamondsData);
    console.log("diamonds data without json parse", req.body.diamondsData);
    console.log("diamonds data with json parse", diamondsData);

    if (!Array.isArray(diamondsData) || diamondsData.length === 0) {
      return res.status(400).json({
        success: false,
        message: "Diamonds array is required",
      });
    }

    // Group uploaded files by fieldname
    const uploadedFiles = req.files || [];
    const filesByField = {};
    console.log("uploaded files", uploadedFiles);
    uploadedFiles.forEach((file) => {
      if (!filesByField[file.fieldname]) {
        filesByField[file.fieldname] = [];
      }
      filesByField[file.fieldname].push(file);
    });

    console.log("📦 Processing", diamondsData.length, "diamonds");
    console.log("🖼️ Total uploaded files:", uploadedFiles.length);

    // ========================================
    // PRE-CHECK: Detect Duplicates
    // ========================================
    const duplicateProductNos = [];

    // Check for duplicate product numbers
    const productNos = diamondsData.map((d) => d.productNo);
    const existingDiamonds = await prisma.diamond.findMany({
      where: {
        productNo: {
          in: productNos,
        },
      },
      select: {
        productNo: true,
        name: true,
      },
    });

    if (existingDiamonds.length > 0) {
      duplicateProductNos.push(
        ...existingDiamonds.map((d) => `${d.name} (Product No: ${d.productNo})`)
      );
    }

    // If duplicates found, return error
    if (duplicateProductNos.length > 0) {
      // Clean up uploaded files
      if (req.files && Array.isArray(req.files)) {
        req.files.forEach((file) => {
          fs.unlink(file.path, (err) => {
            if (err) console.error("Error deleting file:", file.path, err);
          });
        });
      }

      return res.status(409).json({
        success: false,
        message: "Duplicate product numbers detected",
        duplicates: {
          products: duplicateProductNos,
        },
      });
    }

    console.log("✅ No duplicates found, proceeding with creation...");

    // ========================================
    // PROCEED WITH CREATION
    // ========================================
    const results = {
      successful: [],
      failed: [],
      totalProcessed: 0,
    };

    for (const diamond of diamondsData) {
      results.totalProcessed++;

      try {
        console.log("\n--- Processing:", diamond.name, "---");

        // ========================================
        // VALIDATION
        // ========================================
        if (
          !diamond.productNo ||
          !diamond.name ||
          !diamond.shape ||
          !diamond.cut ||
          !diamond.color ||
          !diamond.clarity ||
          !diamond.carat ||
          !diamond.basePrice
        ) {
          results.failed.push({
            productNo: diamond.productNo || "N/A",
            name: diamond.name || "N/A",
            reason: "Missing required fields",
          });
          continue;
        }

        // ========================================
        // GET IMAGES FOR THIS DIAMOND
        // ========================================
        const diamondId = diamond.diamondId;
        const fieldName = `image_${diamondId}`;

        // Get uploaded files for this diamond
        const diamondImageFiles = filesByField[fieldName] || [];

        console.log(
          `  📸 Diamond ${diamond.productNo}: ${diamondImageFiles.length} images`
        );

        // Validate: at least 1 image, max 4 images
        if (diamondImageFiles.length === 0) {
          results.failed.push({
            productNo: diamond.productNo,
            name: diamond.name,
            reason: "At least 1 image is required",
          });
          continue;
        }

        if (diamondImageFiles.length > 4) {
          results.failed.push({
            productNo: diamond.productNo,
            name: diamond.name,
            reason: "Maximum 4 images allowed",
          });
          continue;
        }

        // ========================================
        // PREPARE IMAGE DATA
        // ========================================
        const imageData = diamondImageFiles.map((file, index) => ({
          filePath: file.path,
          filename: file.filename,
          imageOrder: index, // 0, 1, 2, 3
        }));

        // ========================================
        // CREATE DIAMOND WITH IMAGES
        // ========================================
        const newDiamond = await prisma.diamond.create({
          data: {
            productNo: diamond.productNo,
            name: diamond.name,
            description: diamond.description || null,
            shape: diamond.shape,
            cut: diamond.cut,
            color: diamond.color,
            clarity: diamond.clarity,
            carat: parseFloat(diamond.carat),
            basePrice: parseFloat(diamond.basePrice),
            status: diamond.status || "Active",
            stockQty: diamond.stockQty ? parseInt(diamond.stockQty) : 1,

            // Create images
            images: {
              create: imageData,
            },
          },
          include: {
            images: true,
          },
        });

        results.successful.push({
          productNo: newDiamond.productNo,
          name: newDiamond.name,
          imagesCount: newDiamond.images.length,
        });

        console.log(
          `✅ Created: ${newDiamond.name} with ${newDiamond.images.length} images`
        );
      } catch (error) {
        console.error(
          `❌ Error processing diamond ${diamond.productNo}:`,
          error
        );
        results.failed.push({
          productNo: diamond.productNo || "N/A",
          name: diamond.name || "N/A",
          reason: error.message || "Unknown error",
        });
      }
    }

    // ========================================
    // CLEANUP UNUSED FILES
    // ========================================
    const usedFilenames = new Set();
    uploadedFiles.forEach((file) => {
      // Check if this file was used by any successful diamond
      const wasUsed = results.successful.some((diamond) => {
        const diamondData = diamondsData.find(
          (d) => d.productNo === diamond.productNo
        );
        if (!diamondData) return false;

        const fieldName = `image_${diamondData.diamondId}`;
        return file.fieldname === fieldName;
      });

      if (!wasUsed) {
        // Delete unused file
        fs.unlink(file.path, (err) => {
          if (err) console.error("Error deleting unused file:", file.path, err);
        });
      }
    });

    console.log("\n🎉 Bulk diamond upload complete!");
    console.log(
      `✅ Successful: ${results.successful.length} | ❌ Failed: ${results.failed.length}`
    );

    // ========================================
    // RESPONSE
    // ========================================
    const statusCode = results.failed.length === 0 ? 201 : 207; // 207 = Multi-Status

    return res.status(statusCode).json({
      success: results.failed.length === 0,
      message: `Processed ${results.totalProcessed} diamonds: ${results.successful.length} successful, ${results.failed.length} failed`,
      data: {
        successful: results.successful,
        failed: results.failed,
        summary: {
          total: results.totalProcessed,
          successCount: results.successful.length,
          failedCount: results.failed.length,
        },
      },
    });
  } catch (error) {
    console.error("❌ Error in addDiamondsBulk:", error);

    // Clean up all uploaded files on critical error
    if (req.files && Array.isArray(req.files)) {
      req.files.forEach((file) => {
        fs.unlink(file.path, (err) => {
          if (err) console.error("Error deleting file:", file.path, err);
        });
      });
    }

    return res.status(500).json({
      success: false,
      message: error.message || "Error creating diamonds",
      error: process.env.NODE_ENV === "development" ? error.stack : undefined,
    });
  }
};
/**
 * Get all diamonds with pagination
 */
const getAllDiamonds = async (req, res) => {
  try {
    const { page = 1, limit = 20, status } = req.query;
    const skip = (parseInt(page) - 1) * parseInt(limit);

    const where = status ? { status } : {};

    const [diamonds, total] = await Promise.all([
      prisma.diamond.findMany({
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
      prisma.diamond.count({ where }),
    ]);

    return res.status(200).json({
      success: true,
      data: diamonds,
      pagination: {
        total,
        page: parseInt(page),
        limit: parseInt(limit),
        totalPages: Math.ceil(total / parseInt(limit)),
      },
    });
  } catch (error) {
    console.error("❌ Error in getAllDiamonds:", error);
    return res.status(500).json({
      success: false,
      message: "Error fetching diamonds",
    });
  }
};

/**
 * Get single diamond by ID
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
    console.error("❌ Error in getDiamondById:", error);
    return res.status(500).json({
      success: false,
      message: "Error fetching diamond",
    });
  }
};

/**
 * Update diamond
 */
const updateDiamond = async (req, res) => {
  try {
    const { id } = req.params;
    const {
      name,
      description,
      shape,
      cut,
      color,
      clarity,
      carat,
      basePrice,
      status,
      stockQty,
    } = req.body;

    const diamond = await prisma.diamond.findUnique({
      where: { id },
    });

    if (!diamond) {
      return res.status(404).json({
        success: false,
        message: "Diamond not found",
      });
    }

    const updatedDiamond = await prisma.diamond.update({
      where: { id },
      data: {
        name: name || diamond.name,
        description:
          description !== undefined ? description : diamond.description,
        shape: shape || diamond.shape,
        cut: cut || diamond.cut,
        color: color || diamond.color,
        clarity: clarity || diamond.clarity,
        carat: carat ? parseFloat(carat) : diamond.carat,
        basePrice: basePrice ? parseFloat(basePrice) : diamond.basePrice,
        status: status || diamond.status,
        stockQty: stockQty ? parseInt(stockQty) : diamond.stockQty,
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
      message: "Diamond updated successfully",
      data: updatedDiamond,
    });
  } catch (error) {
    console.error("❌ Error in updateDiamond:", error);
    return res.status(500).json({
      success: false,
      message: "Error updating diamond",
    });
  }
};

/**
 * Delete diamond
 */
const deleteDiamond = async (req, res) => {
  try {
    const { id } = req.params;

    const diamond = await prisma.diamond.findUnique({
      where: { id },
      include: {
        images: true,
      },
    });

    if (!diamond) {
      return res.status(404).json({
        success: false,
        message: "Diamond not found",
      });
    }

    // Delete image files from filesystem
    diamond.images.forEach((image) => {
      fs.unlink(image.filePath, (err) => {
        if (err) console.error("Error deleting file:", image.filePath, err);
      });
    });

    // Delete from database (cascade will delete images)
    await prisma.diamond.delete({
      where: { id },
    });

    return res.status(200).json({
      success: true,
      message: "Diamond deleted successfully",
    });
  } catch (error) {
    console.error("❌ Error in deleteDiamond:", error);
    return res.status(500).json({
      success: false,
      message: "Error deleting diamond",
    });
  }
};

module.exports = {
  addDiamond,
  getAllDiamonds,
  getDiamondById,
  updateDiamond,
  deleteDiamond,
  addDiamondsBulk,
};
