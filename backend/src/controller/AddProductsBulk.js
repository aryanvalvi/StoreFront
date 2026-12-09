// const { PrismaClient } = require("@prisma/client");
// const fs = require("fs");
// const path = require("path");

// const prisma = new PrismaClient();

// /**
//  * Bulk product creation with file upload support
//  * Updated for new schema: Product -> ProductVariant -> VariantImage
//  * Includes duplicate detection
//  */
// const addProductsBulk = async (req, res) => {
//   try {
//     // Parse products data from JSON string
//     const productsData = JSON.parse(req.body.productsData);
//     console.log("products data without json parse", req.body.productsData);
//     console.log("products data with json parse", productsData);

//     if (!Array.isArray(productsData) || productsData.length === 0) {
//       return res.status(400).json({
//         success: false,
//         message: "Products array is required",
//       });
//     }

//     // Group uploaded files by fieldname
//     const uploadedFiles = req.files || [];
//     const filesByField = {};
//     console.log("uploaded files", uploadedFiles);
//     uploadedFiles.forEach((file) => {
//       if (!filesByField[file.fieldname]) {
//         filesByField[file.fieldname] = [];
//       }
//       filesByField[file.fieldname].push(file);
//     });

//     console.log("📦 Processing", productsData.length, "products");
//     console.log("🖼️ Total uploaded files:", uploadedFiles.length);

//     // ========================================
//     // PRE-CHECK: Detect Duplicates
//     // ========================================
//     const duplicateChecks = {
//       products: [],
//       skus: [],
//     };

//     // Check for duplicate product numbers
//     const productNos = productsData.map((p) => p.product_no);
//     const existingProducts = await prisma.product.findMany({
//       where: {
//         productNo: {
//           in: productNos,
//         },
//       },
//       select: {
//         productNo: true,
//         name: true,
//       },
//     });

//     if (existingProducts.length > 0) {
//       duplicateChecks.products = existingProducts.map(
//         (p) => `${p.name} (Product No: ${p.productNo})`
//       );
//     }

//     // Check for duplicate SKUs
//     const allSkus = [];
//     productsData.forEach((product) => {
//       product.variants?.forEach((variant) => {
//         if (variant.sku_no) {
//           allSkus.push(variant.sku_no);
//         }
//       });
//     });

//     const existingVariants = await prisma.productVariant.findMany({
//       where: {
//         skuNo: {
//           in: allSkus,
//         },
//       },
//       select: {
//         skuNo: true,
//         product: {
//           select: {
//             name: true,
//           },
//         },
//       },
//     });

//     if (existingVariants.length > 0) {
//       duplicateChecks.skus = existingVariants.map(
//         (v) => `${v.skuNo} (from ${v.product.name})`
//       );
//     }

//     // If duplicates found, return error
//     if (
//       duplicateChecks.products.length > 0 ||
//       duplicateChecks.skus.length > 0
//     ) {
//       // Clean up uploaded files
//       if (req.files && Array.isArray(req.files)) {
//         req.files.forEach((file) => {
//           fs.unlink(file.path, (err) => {
//             if (err) console.error("Error deleting file:", file.path, err);
//           });
//         });
//       }

//       return res.status(409).json({
//         success: false,
//         message: "Duplicate products or SKUs detected",
//         duplicates: {
//           products:
//             duplicateChecks.products.length > 0
//               ? duplicateChecks.products
//               : undefined,
//           skus:
//             duplicateChecks.skus.length > 0 ? duplicateChecks.skus : undefined,
//         },
//       });
//     }

//     console.log("✅ No duplicates found, proceeding with creation...");

//     // ========================================
//     // PROCEED WITH CREATION
//     // ========================================
//     const createdProducts = [];

//     for (const product of productsData) {
//       console.log("\n--- Processing:", product.name, "---");

//       // ========================================
//       // STEP 1: Find or Create Category
//       // ========================================
//       let categoryId = null;

//       if (product.category) {
//         let category = await prisma.category.findFirst({
//           where: { name: product.category },
//         });

//         if (!category) {
//           category = await prisma.category.create({
//             data: { name: product.category },
//           });
//           console.log(`✅ Created category: ${product.category}`);
//         }

//         categoryId = category.id;
//       }

//       // ========================================
//       // STEP 2: Find or Create Subcategory
//       // ========================================
//       let subcategoryId = null;

//       if (product.subcategory && categoryId) {
//         let subcategory = await prisma.subcategory.findFirst({
//           where: {
//             name: product.subcategory,
//             categoryId: categoryId,
//           },
//         });

//         if (!subcategory) {
//           subcategory = await prisma.subcategory.create({
//             data: {
//               name: product.subcategory,
//               categoryId: categoryId,
//             },
//           });
//           console.log(`✅ Created subcategory: ${product.subcategory}`);
//         }

//         subcategoryId = subcategory.id;
//       }

//       // ========================================
//       // STEP 3: Process Variants with Images
//       // ========================================
//       const variantsData = [];

//       for (const variant of product.variants || []) {
//         const variantId = variant.variantId;
//         const fieldName = `image_${variantId}`;

//         // Get uploaded files for this variant
//         const variantImageFiles = filesByField[fieldName] || [];

//         console.log(
//           `  📸 Variant ${variant.sku_no}: ${variantImageFiles.length} images`
//         );

//         // Validate: at least 1 image required
//         if (variantImageFiles.length === 0) {
//           throw new Error(
//             `No images uploaded for ${product.name} - ${variant.metal_type} (SKU: ${variant.sku_no})`
//           );
//         }

//         // Create image data with file paths
//         const imageData = variantImageFiles.map((file, index) => ({
//           filePath: file.path,
//           filename: file.filename,
//           imageOrder: index,
//         }));

//         // Parse and validate ring sizing inputs (if provided)
//         const parsedMinRingSizeMm =
//           variant.min_ring_size_mm !== undefined &&
//           variant.min_ring_size_mm !== null
//             ? parseFloat(variant.min_ring_size_mm)
//             : null;
//         const parsedMaxRingSizeMm =
//           variant.max_ring_size_mm !== undefined &&
//           variant.max_ring_size_mm !== null
//             ? parseFloat(variant.max_ring_size_mm)
//             : null;
//         const parsedBaseRingSizeMm =
//           variant.base_ring_size_mm !== undefined &&
//           variant.base_ring_size_mm !== null
//             ? parseFloat(variant.base_ring_size_mm)
//             : null;
//         const parsedPricePerMmChange =
//           variant.price_per_mm_change !== undefined &&
//           variant.price_per_mm_change !== null
//             ? parseFloat(variant.price_per_mm_change)
//             : null;

//         // If any sizing value exists but parsing failed, throw
//         if (
//           (variant.min_ring_size_mm ||
//             variant.max_ring_size_mm ||
//             variant.base_ring_size_mm ||
//             variant.price_per_mm_change) &&
//           ((Number.isNaN(parsedMinRingSizeMm) &&
//             parsedMinRingSizeMm !== null) ||
//             (Number.isNaN(parsedMaxRingSizeMm) &&
//               parsedMaxRingSizeMm !== null) ||
//             (Number.isNaN(parsedBaseRingSizeMm) &&
//               parsedBaseRingSizeMm !== null) ||
//             (Number.isNaN(parsedPricePerMmChange) &&
//               parsedPricePerMmChange !== null))
//         ) {
//           throw new Error(
//             `Invalid ring sizing numeric values for ${product.name} - ${variant.sku_no}`
//           );
//         }

//         // If min/max are provided and min > max, swap to be robust
//         let minMm = parsedMinRingSizeMm;
//         let maxMm = parsedMaxRingSizeMm;
//         if (minMm !== null && maxMm !== null && minMm > maxMm) {
//           const tmp = minMm;
//           minMm = maxMm;
//           maxMm = tmp;
//         }

//         // Ensure base is within min/max (if both provided)
//         let baseMm = parsedBaseRingSizeMm;
//         if (baseMm !== null && minMm !== null && maxMm !== null) {
//           if (baseMm < minMm) baseMm = minMm;
//           if (baseMm > maxMm) baseMm = maxMm;
//         }

//         // Build variant data
//         variantsData.push({
//           skuNo: variant.sku_no,
//           metalType: variant.metal_type || null,
//           goldKt: variant.gold_kt || null,
//           goldWeight: variant.gold_weight
//             ? parseFloat(variant.gold_weight)
//             : null,
//           heightMm: variant.height_mm ? parseFloat(variant.height_mm) : null,
//           widthMm: variant.width_mm ? parseFloat(variant.width_mm) : null,
//           lengthMm: variant.length_mm ? parseFloat(variant.length_mm) : null,
//           chainLengthInch: variant.chain_length_inch
//             ? parseFloat(variant.chain_length_inch)
//             : null,
//           ringSize: variant.ring_size || null,
//           diamondCt: variant.diamond_ct ? parseFloat(variant.diamond_ct) : null,
//           diamondCount: variant.diamond_count
//             ? parseInt(variant.diamond_count)
//             : null,
//           diamondQuality: variant.diamond_quality || null,
//           diamondColor: variant.diamond_color || null,

//           // Ring sizing support
//           // Frontend may send both US sizes and mm sizes. Prisma schema stores mm values and pricePerMmChange.
//           minRingSizeMm: variant.min_ring_size_mm
//             ? parseFloat(variant.min_ring_size_mm)
//             : null,
//           maxRingSizeMm: variant.max_ring_size_mm
//             ? parseFloat(variant.max_ring_size_mm)
//             : null,
//           baseRingSizeMm: variant.base_ring_size_mm
//             ? parseFloat(variant.base_ring_size_mm)
//             : null,
//           pricePerMmChange: variant.price_per_mm_change
//             ? parseFloat(variant.price_per_mm_change)
//             : null,

//           // Keep original US size fields in the DB only if you have columns for them; otherwise frontend still retains them
//           price: variant.price ? parseFloat(variant.price) : null,
//           stockQty: variant.stock_qty ? parseInt(variant.stock_qty) : null,
//           images: {
//             create: imageData,
//           },
//         });
//       }

//       // Validate: at least 1 variant required
//       if (variantsData.length === 0) {
//         throw new Error(`No variants provided for ${product.name}`);
//       }

//       // ========================================
//       // STEP 4: Create Product with Variants
//       // ========================================
//       const newProduct = await prisma.product.create({
//         data: {
//           productNo: product.product_no,
//           name: product.name,
//           description: product.description || null,
//           basePrice: product.base_price ? parseFloat(product.base_price) : null,
//           status: product.status || "active",

//           // Relations
//           categoryId: categoryId,
//           subcategoryId: subcategoryId,

//           // Variants with Images
//           variants: {
//             create: variantsData,
//           },
//         },
//         include: {
//           category: true,
//           subcategory: true,
//           variants: {
//             include: {
//               images: true,
//             },
//           },
//         },
//       });

//       createdProducts.push(newProduct);
//       console.log(
//         `✅ Created: ${newProduct.name} with ${newProduct.variants.length} variants`
//       );
//       console.log("\n🎉 Bulk upload complete!", newProduct);
//     }

//     // console.log("\n🎉 Bulk upload complete!", newProduct);

//     return res.status(201).json({
//       success: true,
//       message: `Successfully created ${
//         createdProducts.length
//       } product(s) with ${createdProducts.reduce(
//         (sum, p) => sum + p.variants.length,
//         0
//       )} variants`,
//       data: createdProducts,
//     });
//   } catch (error) {
//     console.error("❌ Error in addProductsBulk:", error);

//     // Clean up uploaded files if there's an error
//     if (req.files && Array.isArray(req.files)) {
//       req.files.forEach((file) => {
//         fs.unlink(file.path, (err) => {
//           if (err) console.error("Error deleting file:", file.path, err);
//         });
//       });
//     }

//     return res.status(500).json({
//       success: false,
//       message: error.message || "Error creating products",
//       error: process.env.NODE_ENV === "development" ? error.stack : undefined,
//     });
//   }
// };

// module.exports = { addProductsBulk };
const { PrismaClient } = require("@prisma/client");
const fs = require("fs");
const path = require("path");

const prisma = new PrismaClient();

/**
 * Bulk product creation with file upload support
 * Updated for new schema: Product -> ProductVariant -> VariantImage
 * Includes duplicate detection and image compression
 */
const addProductsBulk = async (req, res) => {
  try {
    // Parse products data from JSON string
    const productsData = JSON.parse(req.body.productsData);
    console.log("products data without json parse", req.body.productsData);
    console.log("products data with json parse", productsData);

    if (!Array.isArray(productsData) || productsData.length === 0) {
      return res.status(400).json({
        success: false,
        message: "Products array is required",
      });
    }

    // ✅ Use processedFiles instead of files (compressed images)
    const uploadedFiles = req.processedFiles || [];
    const filesByField = {};
    console.log("uploaded files (compressed):", uploadedFiles);

    uploadedFiles.forEach((file) => {
      if (!filesByField[file.fieldname]) {
        filesByField[file.fieldname] = [];
      }
      filesByField[file.fieldname].push(file);
    });

    console.log("📦 Processing", productsData.length, "products");
    console.log("🖼️ Total uploaded files:", uploadedFiles.length);

    // ========================================
    // PRE-CHECK: Detect Duplicates
    // ========================================
    const duplicateChecks = {
      products: [],
      skus: [],
    };

    // Check for duplicate product numbers
    const productNos = productsData.map((p) => p.product_no);
    const existingProducts = await prisma.product.findMany({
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

    if (existingProducts.length > 0) {
      duplicateChecks.products = existingProducts.map(
        (p) => `${p.name} (Product No: ${p.productNo})`
      );
    }

    // Check for duplicate SKUs
    const allSkus = [];
    productsData.forEach((product) => {
      product.variants?.forEach((variant) => {
        if (variant.sku_no) {
          allSkus.push(variant.sku_no);
        }
      });
    });

    const existingVariants = await prisma.productVariant.findMany({
      where: {
        skuNo: {
          in: allSkus,
        },
      },
      select: {
        skuNo: true,
        product: {
          select: {
            name: true,
          },
        },
      },
    });

    if (existingVariants.length > 0) {
      duplicateChecks.skus = existingVariants.map(
        (v) => `${v.skuNo} (from ${v.product.name})`
      );
    }

    // If duplicates found, return error and cleanup
    if (
      duplicateChecks.products.length > 0 ||
      duplicateChecks.skus.length > 0
    ) {
      // Clean up uploaded files (compressed images)
      if (uploadedFiles.length > 0) {
        uploadedFiles.forEach((file) => {
          try {
            if (fs.existsSync(file.path)) {
              fs.unlinkSync(file.path);
              console.log(`🗑️ Cleaned up: ${file.filename}`);
            }
          } catch (err) {
            console.error("Error deleting file:", file.path, err);
          }
        });
      }

      return res.status(409).json({
        success: false,
        message: "Duplicate products or SKUs detected",
        duplicates: {
          products:
            duplicateChecks.products.length > 0
              ? duplicateChecks.products
              : undefined,
          skus:
            duplicateChecks.skus.length > 0 ? duplicateChecks.skus : undefined,
        },
      });
    }

    console.log("✅ No duplicates found, proceeding with creation...");

    // ========================================
    // PROCEED WITH CREATION
    // ========================================
    const createdProducts = [];

    for (const product of productsData) {
      console.log("\n--- Processing:", product.name, "---");

      // ========================================
      // STEP 1: Find or Create Category
      // ========================================
      let categoryId = null;

      if (product.category) {
        let category = await prisma.category.findFirst({
          where: { name: product.category },
        });

        if (!category) {
          category = await prisma.category.create({
            data: { name: product.category },
          });
          console.log(`✅ Created category: ${product.category}`);
        }

        categoryId = category.id;
      }

      // ========================================
      // STEP 2: Find or Create Subcategory
      // ========================================
      let subcategoryId = null;

      if (product.subcategory && categoryId) {
        let subcategory = await prisma.subcategory.findFirst({
          where: {
            name: product.subcategory,
            categoryId: categoryId,
          },
        });

        if (!subcategory) {
          subcategory = await prisma.subcategory.create({
            data: {
              name: product.subcategory,
              categoryId: categoryId,
            },
          });
          console.log(`✅ Created subcategory: ${product.subcategory}`);
        }

        subcategoryId = subcategory.id;
      }

      // ========================================
      // STEP 3: Process Variants with Images
      // ========================================
      const variantsData = [];

      for (const variant of product.variants || []) {
        const variantId = variant.variantId;
        const fieldName = `image_${variantId}`;

        // Get uploaded files for this variant
        const variantImageFiles = filesByField[fieldName] || [];

        console.log(
          `  📸 Variant ${variant.sku_no}: ${variantImageFiles.length} images`
        );

        // Validate: at least 1 image required
        if (variantImageFiles.length === 0) {
          throw new Error(
            `No images uploaded for ${product.name} - ${variant.metal_type} (SKU: ${variant.sku_no})`
          );
        }

        // ✅ Create image data with relativePath (for database)
        const imageData = variantImageFiles.map((file, index) => ({
          filePath: file.relativePath, // ✅ Use relativePath instead of path
          filename: file.filename,
          imageOrder: index,
        }));

        // Parse and validate ring sizing inputs (if provided)
        const parsedMinRingSizeMm =
          variant.min_ring_size_mm !== undefined &&
          variant.min_ring_size_mm !== null &&
          variant.min_ring_size_mm !== ""
            ? parseFloat(variant.min_ring_size_mm)
            : null;
        const parsedMaxRingSizeMm =
          variant.max_ring_size_mm !== undefined &&
          variant.max_ring_size_mm !== null &&
          variant.max_ring_size_mm !== ""
            ? parseFloat(variant.max_ring_size_mm)
            : null;
        const parsedBaseRingSizeMm =
          variant.base_ring_size_mm !== undefined &&
          variant.base_ring_size_mm !== null &&
          variant.base_ring_size_mm !== ""
            ? parseFloat(variant.base_ring_size_mm)
            : null;
        const parsedPricePerMmChange =
          variant.price_per_mm_change !== undefined &&
          variant.price_per_mm_change !== null &&
          variant.price_per_mm_change !== ""
            ? parseFloat(variant.price_per_mm_change)
            : null;

        // If any sizing value exists but parsing failed, throw
        if (
          (variant.min_ring_size_mm && Number.isNaN(parsedMinRingSizeMm)) ||
          (variant.max_ring_size_mm && Number.isNaN(parsedMaxRingSizeMm)) ||
          (variant.base_ring_size_mm && Number.isNaN(parsedBaseRingSizeMm)) ||
          (variant.price_per_mm_change && Number.isNaN(parsedPricePerMmChange))
        ) {
          throw new Error(
            `Invalid ring sizing numeric values for ${product.name} - ${variant.sku_no}`
          );
        }

        // If min/max are provided and min > max, swap to be robust
        let minMm = parsedMinRingSizeMm;
        let maxMm = parsedMaxRingSizeMm;
        if (minMm !== null && maxMm !== null && minMm > maxMm) {
          const tmp = minMm;
          minMm = maxMm;
          maxMm = tmp;
        }

        // Ensure base is within min/max (if both provided)
        let baseMm = parsedBaseRingSizeMm;
        if (baseMm !== null && minMm !== null && maxMm !== null) {
          if (baseMm < minMm) baseMm = minMm;
          if (baseMm > maxMm) baseMm = maxMm;
        }

        // Build variant data
        variantsData.push({
          skuNo: variant.sku_no,
          metalType: variant.metal_type || null,
          goldKt: variant.gold_kt || null,
          goldWeight: variant.gold_weight
            ? parseFloat(variant.gold_weight)
            : null,
          heightMm: variant.height_mm ? parseFloat(variant.height_mm) : null,
          widthMm: variant.width_mm ? parseFloat(variant.width_mm) : null,
          lengthMm: variant.length_mm ? parseFloat(variant.length_mm) : null,
          chainLengthInch: variant.chain_length_inch
            ? parseFloat(variant.chain_length_inch)
            : null,
          ringSize: variant.ring_size || null,
          diamondCt: variant.diamond_ct ? parseFloat(variant.diamond_ct) : null,
          diamondCount: variant.diamond_count
            ? parseInt(variant.diamond_count)
            : null,
          diamondQuality: variant.diamond_quality || null,
          diamondColor: variant.diamond_color || null,
          minRingSizeMm: minMm,
          maxRingSizeMm: maxMm,
          baseRingSizeMm: baseMm,
          pricePerMmChange: parsedPricePerMmChange,
          price: variant.price ? parseFloat(variant.price) : null,
          stockQty: variant.stock_qty ? parseInt(variant.stock_qty) : null,
          images: {
            create: imageData,
          },
        });
      }

      // Validate: at least 1 variant required
      if (variantsData.length === 0) {
        throw new Error(`No variants provided for ${product.name}`);
      }

      // ========================================
      // STEP 4: Create Product with Variants
      // ========================================
      const newProduct = await prisma.product.create({
        data: {
          productNo: product.product_no,
          name: product.name,
          description: product.description || null,
          basePrice: product.base_price ? parseFloat(product.base_price) : null,
          status: product.status || "active",
          categoryId: categoryId,
          subcategoryId: subcategoryId,
          variants: {
            create: variantsData,
          },
        },
        include: {
          category: true,
          subcategory: true,
          variants: {
            include: {
              images: true,
            },
          },
        },
      });

      createdProducts.push(newProduct);
      console.log(
        `✅ Created: ${newProduct.name} with ${newProduct.variants.length} variants`
      );
    }

    console.log("\n🎉 Bulk upload complete!");

    return res.status(201).json({
      success: true,
      message: `Successfully created ${
        createdProducts.length
      } product(s) with ${createdProducts.reduce(
        (sum, p) => sum + p.variants.length,
        0
      )} variants`,
      data: createdProducts,
    });
  } catch (error) {
    console.error("❌ Error in addProductsBulk:", error);

    // Clean up uploaded files if there's an error
    if (req.processedFiles && Array.isArray(req.processedFiles)) {
      req.processedFiles.forEach((file) => {
        try {
          if (fs.existsSync(file.path)) {
            fs.unlinkSync(file.path);
            console.log(`🗑️ Cleaned up: ${file.filename}`);
          }
        } catch (err) {
          console.error("Error deleting file:", file.path, err);
        }
      });
    }

    return res.status(500).json({
      success: false,
      message: error.message || "Error creating products",
      error: process.env.NODE_ENV === "development" ? error.stack : undefined,
    });
  }
};

module.exports = { addProductsBulk };
