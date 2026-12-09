// const express = require("express");
// const {
//   register,
//   login,
//   refreshAccessToken,
//   products,
// } = require("../controller/Authentication");
// const { checkVerify } = require("../jwt/jwt_hash");
// const { addProductsBulk } = require("../controller/AddProductsBulk");
// const {
//   getAllProducts,
//   getSingleProduct,
// } = require("../controller/GetProduct");
// const { uploadAny, handleMulterError } = require("../storage/imageConfig");
// const router = express.Router();

// router.get("/", (req, res) => {
//   res.json({
//     message: "abc jwelles is working ",
//   });
//   console.log("abc jwelles is working ");
// });

// router.post("/register", register);
// router.post("/login", login);
// router.post("/refresh-token", refreshAccessToken);
// router.get("/products", checkVerify, products);
// router.get("/get-all-products", getAllProducts);
// // router.get("/products/bulk", upload.array("images", 200), addProductsBulk);
// router.post(
//   "/products/bulk",
//   uploadAny, // Multer middleware
//   handleMulterError, // Error handler
//   addProductsBulk // Controller
// );
// router.get("/products/:id", getSingleProduct);

// //diamonds
// router.post("/products/add_diamond",)

// module.exports = router;

const express = require("express");
const {
  register,
  login,
  refreshAccessToken,
  products,
  logout,
} = require("../controller/Authentication");
const { checkVerify, jwtVerify } = require("../jwt/jwt_hash");
const { addProductsBulk } = require("../controller/AddProductsBulk");
const {
  getAllProducts,
  getSingleProduct,
  getFilterOptions,
  getproduct,
  searchProductsResult,
} = require("../controller/GetProduct");
const {
  addDiamond,
  getAllDiamonds,
  getDiamondById,
  updateDiamond,
  deleteDiamond,
  addDiamondsBulk,
} = require("../controller/diamond");
const {
  addGemstone,
  getAllGemstones,
  getGemstoneById,
  updateGemstone,
  deleteGemstone,
} = require("../controller/gemstone");
const { uploadAny, handleMulterError } = require("../storage/imageConfig");
const { filterDiamonds } = require("../controller/diamondFilter");
const { filtergemstones } = require("../controller/gemstoneFilter");
const {
  getRings,
  getRingsDynamic,
  getRingFilterOptions,
  getRingById,
} = require("../controller/Rings/getRings");
const {
  getNecklace,
  getNecklaceFilterOptions,
} = require("../controller/Necklaces/getNecklace");
const {
  getBracelet,
  getBraceletFilterOptions,
} = require("../controller/Bracelet/getBangles");
const { orders } = require("../controller/order/orders");
const {
  getUserOrders,
  getOrderStats,
  getOrderById,
  getUserdata,
  updateUserName,
  updateUserAddress,
  changePassword,
  userWishlist,
  getWishlist,
} = require("../controller/dashboard/userdashboard");
const router = express.Router();

router.get("/", (req, res) => {
  res.json({
    message: "StoreFront API is working",
  });
  console.log("StoreFront API is working");
});
const { PrismaClient } = require("@prisma/client");
const compressAndSave = require("../storage/imageCompress");
const {
  deleteProduct,
  bulkDeleteProducts,
} = require("../controller/deleteProduct/deleteProduct");
const { searchProducts } = require("../controller/Searching/searchProducts");
const prisma = new PrismaClient();

router.post("/register", register);
router.post("/login", login);
router.post("/logout", logout);
router.post("/refresh-token", refreshAccessToken);
router.get("/authcheck", jwtVerify, getUserdata);

router.get("/get-all-products", getAllProducts);
router.post(
  "/products/bulk",
  uploadAny, // Multer middleware
  compressAndSave,
  handleMulterError, // Error handler
  addProductsBulk // Controller
);
router.get("/products/:id", getSingleProduct);

// ========================================
// DIAMOND ROUTES
// ========================================
// Add new diamond with images (max 4)
router.post(
  "/diamonds/add",
  uploadAny, // Multer middleware (handles up to 4 images)
  compressAndSave,
  handleMulterError, // Error handler
  addDiamond // Controller
);
router.post(
  "/diamonds/bulk",
  uploadAny, // Multer middleware (handles up to 4 images)
  compressAndSave,
  handleMulterError, // Error handler
  addDiamondsBulk // Controller
);

// Get all diamonds (with pagination & filter)
router.get("/diamonds", getAllDiamonds);

// Filter diamonds with advanced criteria
router.get("/diamonds/filter", filterDiamonds);

// Get single diamond by ID
router.get("/diamonds/:id", getDiamondById);

// Update diamond details (no image update)
router.put("/diamonds/:id", updateDiamond);

// Delete diamond (removes images too)
router.delete("/diamonds/:id", deleteDiamond);

// ========================================
// GEMSTONE ROUTES
// ========================================
// Add new gemstone with images (max 4)
router.post(
  "/gemstones/add",
  uploadAny, // Multer middleware (handles up to 4 images)
  compressAndSave,
  handleMulterError, // Error handler
  addGemstone // Controller
);

// Get all gemstones (with pagination & filter)
router.get("/gemstones", getAllGemstones);

// Filter gemstones with advanced criteria
router.get("/gemstones/filter", filtergemstones);

// Get single gemstone by ID
router.get("/gemstones/:id", getGemstoneById);

// Update gemstone details (no image update)
router.put("/gemstones/:id", updateGemstone);

// Delete gemstone (removes images too)
router.delete("/gemstones/:id", deleteGemstone);

//RINGS
router.get("/rings", getRings);
router.get("/rings/filter-options", getRingFilterOptions);
router.get("/rings/:id", getRingById);

//Necklaces
router.get("/necklaces", getNecklace);
router.get("/necklaces/filter-options", getNecklaceFilterOptions);

//Bangles
router.get("/bracelets", getBracelet);
router.get("/bracelets/filter-options", getBraceletFilterOptions);
// router.get("/check", getproduct);

router.get("/get-all-products", getAllProducts);
router.get("/get-filter-options", getFilterOptions);

//authentication

// router.get("/authcheck", getUserdata);

//orders
router.post("/orders", jwtVerify, orders);
// Get all user orders with optional filtering
router.get("/orders", jwtVerify, getUserOrders);

// Get order statistics
router.get("/orders/stats", jwtVerify, getOrderStats);

// Get single order by ID
router.get("/orders/:orderId", jwtVerify, getOrderById);

//get userinfo
router.get("/get-user-profile", jwtVerify, getUserdata);
// Update user name
router.patch("/user/profile/name", jwtVerify, updateUserName);

// Update user address
router.patch("/user/profile/address", jwtVerify, updateUserAddress);

// Change password
router.post("/user/profile/change-password", jwtVerify, changePassword);

router.post("/user/wishlist", jwtVerify, userWishlist);
router.get("/user/wishlistPost", jwtVerify, getWishlist);

router.delete("/delete/:id", deleteProduct);
router.delete("/delete/bulk", bulkDeleteProducts);

router.get("/search", searchProducts);
router.get("/search/product", searchProductsResult);

module.exports = router;
