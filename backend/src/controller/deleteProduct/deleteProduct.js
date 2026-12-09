const { PrismaClient } = require("@prisma/client");
const fs = require("fs");
const path = require("path");

const prisma = new PrismaClient();

/**
 * Delete a product with all its variants and images
 * DELETE /api/products/:id
 */
const deleteProduct = async (req, res) => {
  const { id } = req.params;

  try {
    // 1. Check if product exists
    const product = await prisma.product.findUnique({
      where: { id },
      include: {
        variants: {
          include: {
            images: true,
          },
        },
      },
    });

    if (!product) {
      return res.status(404).json({
        success: false,
        error: "Product not found",
      });
    }

    // 2. Check if any variant is associated with orders
    const variantIds = product.variants.map((v) => v.id);

    if (variantIds.length > 0) {
      const orderItemsCount = await prisma.orderItem.count({
        where: {
          colorVariantId: {
            in: variantIds,
          },
        },
      });

      if (orderItemsCount > 0) {
        return res.status(400).json({
          success: false,
          error: "Cannot delete product. It has associated orders.",
          message: `This product has ${orderItemsCount} order(s) associated with it.`,
        });
      }
    }

    // 3. Collect all image file paths before deletion
    const imageFilePaths = [];

    product.variants.forEach((variant) => {
      variant.images.forEach((image) => {
        imageFilePaths.push(image.filePath);
      });
    });

    // 4. Delete from database (Prisma will handle cascade deletion)
    // This will delete:
    // - Product
    // - ProductVariants (cascade)
    // - VariantImages (cascade through variants)
    await prisma.product.delete({
      where: { id },
    });

    // 5. Delete image files from filesystem
    let deletedImagesCount = 0;
    let failedDeletions = [];

    for (const filePath of imageFilePaths) {
      try {
        // Construct absolute path (adjust based on your project structure)
        const absolutePath = path.join(process.cwd(), filePath);

        // Check if file exists before attempting deletion
        if (fs.existsSync(absolutePath)) {
          fs.unlinkSync(absolutePath);
          deletedImagesCount++;
        }
      } catch (error) {
        console.error(`Failed to delete image: ${filePath}`, error);
        failedDeletions.push(filePath);
      }
    }

    // 6. Send success response
    return res.status(200).json({
      success: true,
      message: "Product deleted successfully",
      data: {
        deletedProduct: {
          id: product.id,
          name: product.name,
          productNo: product.productNo,
        },
        variantsDeleted: product.variants.length,
        imagesDeleted: deletedImagesCount,
        totalImages: imageFilePaths.length,
        failedImageDeletions:
          failedDeletions.length > 0 ? failedDeletions : undefined,
      },
    });
  } catch (error) {
    console.error("Error deleting product:", error);
    return res.status(500).json({
      success: false,
      error: "Failed to delete product",
      message: error.message,
    });
  }
};

/**
 * Bulk delete multiple products
 * DELETE /api/products/bulk
 * Body: { productIds: ["id1", "id2"] }
 */
const bulkDeleteProducts = async (req, res) => {
  const { productIds } = req.body;

  if (!Array.isArray(productIds) || productIds.length === 0) {
    return res.status(400).json({
      success: false,
      error: "Please provide an array of product IDs",
    });
  }

  try {
    const results = {
      successful: [],
      failed: [],
      totalImagesDeleted: 0,
    };

    for (const productId of productIds) {
      try {
        // Fetch product with variants and images
        const product = await prisma.product.findUnique({
          where: { id: productId },
          include: {
            variants: {
              include: {
                images: true,
              },
            },
          },
        });

        if (!product) {
          results.failed.push({
            id: productId,
            reason: "Product not found",
          });
          continue;
        }

        // Check for order associations
        const variantIds = product.variants.map((v) => v.id);

        if (variantIds.length > 0) {
          const orderItemsCount = await prisma.orderItem.count({
            where: {
              colorVariantId: {
                in: variantIds,
              },
            },
          });

          if (orderItemsCount > 0) {
            results.failed.push({
              id: productId,
              reason: `Has ${orderItemsCount} associated order(s)`,
            });
            continue;
          }
        }

        // Collect image paths
        const imageFilePaths = [];
        product.variants.forEach((variant) => {
          variant.images.forEach((image) => {
            imageFilePaths.push(image.filePath);
          });
        });

        // Delete from database
        await prisma.product.delete({
          where: { id: productId },
        });

        // Delete images from filesystem
        for (const filePath of imageFilePaths) {
          try {
            const absolutePath = path.join(process.cwd(), filePath);
            if (fs.existsSync(absolutePath)) {
              fs.unlinkSync(absolutePath);
              results.totalImagesDeleted++;
            }
          } catch (error) {
            console.error(`Failed to delete image: ${filePath}`, error);
          }
        }

        results.successful.push(productId);
      } catch (error) {
        results.failed.push({
          id: productId,
          reason: error.message,
        });
      }
    }

    return res.status(200).json({
      success: true,
      message: "Bulk delete completed",
      data: {
        totalRequested: productIds.length,
        successfulDeletions: results.successful.length,
        failedDeletions: results.failed.length,
        imagesDeleted: results.totalImagesDeleted,
        successful: results.successful,
        failed: results.failed.length > 0 ? results.failed : undefined,
      },
    });
  } catch (error) {
    console.error("Error in bulk delete:", error);
    return res.status(500).json({
      success: false,
      error: "Failed to perform bulk delete",
      message: error.message,
    });
  }
};

/**
 * Soft delete product (mark as inactive instead of deleting)
 * PATCH /api/products/:id/deactivate
 */
const deactivateProduct = async (req, res) => {
  const { id } = req.params;

  try {
    const product = await prisma.product.update({
      where: { id },
      data: {
        status: "inactive",
      },
      include: {
        variants: {
          include: {
            images: true,
          },
        },
      },
    });

    return res.status(200).json({
      success: true,
      message: "Product deactivated successfully",
      data: product,
    });
  } catch (error) {
    console.error("Error deactivating product:", error);
    return res.status(500).json({
      success: false,
      error: "Failed to deactivate product",
      message: error.message,
    });
  }
};

module.exports = {
  deleteProduct,
  bulkDeleteProducts,
  deactivateProduct,
};
