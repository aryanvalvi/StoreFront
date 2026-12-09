const sharp = require("sharp");
const path = require("path");
const fs = require("fs");
const { uploadPath } = require("./imageConfig.js"); // Import uploadPath

const compressAndSave = async (req, res, next) => {
  if (!req.files || req.files.length === 0) {
    console.log("No files to compress");
    return next();
  }

  try {
    const processedFiles = [];

    for (let file of req.files) {
      // Generate unique filename
      const filename =
        Date.now() +
        "-" +
        Math.round(Math.random() * 1e9) +
        path.extname(file.originalname);

      const outputPath = path.join(uploadPath, filename);
      const relativePath = `uploads/products/${filename}`;

      // Compress and save using buffer from memory storage
      await sharp(file.buffer)
        .jpeg({ quality: 90, mozjpeg: true })
        .toFile(outputPath);

      // Get file size after compression
      const stats = fs.statSync(outputPath);

      processedFiles.push({
        fieldname: file.fieldname,
        originalname: file.originalname,
        filename: filename,
        path: outputPath,
        relativePath: relativePath, // Use this in database
        mimetype: "image/jpeg",
        size: stats.size,
        originalSize: file.size,
      });
    }

    req.processedFiles = processedFiles;

    console.log(`✅ Compressed and saved ${processedFiles.length} files`);
    next();
  } catch (err) {
    console.error("❌ Error in compression:", err);
    next(err);
  }
};

module.exports = compressAndSave;
