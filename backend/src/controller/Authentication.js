const { PrismaClient, Prisma } = require("@prisma/client");
const prisma = new PrismaClient();
const jwt = require("jsonwebtoken");
const bcrypt = require("bcrypt");
require("dotenv").config();

const {
  hashedPassword_Creator,
  unHashedPassowrd,
  jwtCreator,
  jwtRefreshCreator,
  checkVerify_RefreshToken,
} = require("../jwt/jwt_hash");

const register = async (req, res) => {
  const { name, email, password } = req.body;

  // Input validation
  if (!email || !password || !name) {
    return res.status(400).json({
      success: false,
      message: "Please fill all fields",
    });
  }

  // Password validation
  if (password.length < 8) {
    return res.status(400).json({
      success: false,
      message: "Password must be at least 8 characters long",
    });
  }

  // Email validation
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return res.status(400).json({
      success: false,
      message: "Please provide a valid email address",
    });
  }

  try {
    // Check if user already exists
    const exists = await prisma.user.findUnique({
      where: { email },
    });

    if (exists) {
      return res.status(400).json({
        success: false,
        message: "User already registered, please login",
      });
    }

    // Hash the password
    const hashedPassword = await hashedPassword_Creator(password);

    // Create new user
    const newUser = await prisma.user.create({
      data: {
        name,
        email,
        passwordHash: hashedPassword,
        role: "CUSTOMER",
      },
    });

    // Create refresh token
    const refreshToken = await jwtRefreshCreator(newUser);

    // Hash refresh token and store in DB
    const hashedRefreshToken = await hashedPassword_Creator(refreshToken); // Fixed typo
    await prisma.user.update({
      where: { id: newUser.id },
      data: {
        refreshTokenHash: hashedRefreshToken,
      },
    });

    // Create access token
    const accessToken = await jwtCreator(newUser);
    console.log("jwt token is", accessToken);

    // Set cookies
    res.cookie("auth", accessToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production", // Secure in production
      sameSite: "lax",
      maxAge: 15 * 60 * 1000, // 15 minutes
    });

    res.cookie("refresh", refreshToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production", // Secure in production
      sameSite: "lax",
      maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
    });

    // Return success response
    return res.status(201).json({
      success: true,
      message: "User registered successfully",
      user: {
        id: newUser.id,
        name: newUser.name,
        email: newUser.email,
        role: newUser.role,
      },
    });
  } catch (error) {
    console.error("Registration error:", error);
    return res.status(500).json({
      success: false,
      message: "Server error during registration",
    });
  }
};

const login = async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) {
    return res
      .status(401)
      .json({ message: "please fill both the credentials" });
  }

  try {
    const user = await prisma.user.findUnique({ where: { email } });
    console.log("user is ", user);
    if (!user)
      return res
        .status(401)
        .json({ message: "user is not registered", success: false });

    const password_match = await unHashedPassowrd(password, user.passwordHash);
    if (!password_match)
      return res.status(401).json({ message: "please enter right password" });

    // Create tokens
    const accessToken = await jwtCreator(user);
    const refreshToken = await jwtRefreshCreator(user);

    // Hash refresh token and store in DB
    const hashedRefreshToken = await hashedPassword_Creator(refreshToken);
    await prisma.user.update({
      where: { id: user.id },
      data: { refreshTokenHash: hashedRefreshToken },
    });

    // Send cookies
    res.cookie("auth", accessToken, {
      httpOnly: true,
      maxAge: 15 * 60 * 1000,
      sameSite: "lax",
    });
    res.cookie("refresh", refreshToken, {
      httpOnly: true,
      maxAge: 7 * 24 * 60 * 60 * 1000,
      sameSite: "lax",
    });

    return res
      .status(200)
      .json({ message: "login successfully", user, success: true });
  } catch (error) {
    res.status(500).json({ message: "server error", error });
  }
};
const logout = async (req, res) => {
  try {
    const cookieOptions = {
      httpOnly: true,
      secure: true, // REQUIRED in production (HTTPS)
      sameSite: "None", // REQUIRED for cross-domain
      path: "/",
    };

    res.clearCookie("auth", cookieOptions);
    res.clearCookie("refresh", cookieOptions);

    return res.status(200).json({
      success: true,
      message: "Logged out successfully",
    });
  } catch (error) {
    console.error("Logout error:", error);
    return res.status(500).json({
      success: false,
      message: "Internal Server Error during logout",
    });
  }
};

// console.log("refresh token value 1", process.env.JWT_RREFRESH_TOKEN);
const refreshAccessToken = async (req, res) => {
  console.log("refresh access token is called ");
  // console.log("refresh token value 2", process.env.JWT_RREFRESH_TOKEN);

  try {
    const refreshToken = req.cookies.refresh;
    // console.log("from cookies", refreshToken);
    if (!refreshToken) return res.status(401).json({ msg: "No refresh token" });

    // 1️⃣ Verify old refresh token JWT
    let decoded;
    try {
      decoded = jwt.verify(refreshToken, process.env.JWT_RREFRESH_TOKEN);
      console.log("decoded value", decoded);
    } catch (err) {
      return res.status(403).json({ msg: "Invalid refresh token" });
    }

    // 2️⃣ Get user from DB
    const user = await prisma.user.findUnique({ where: { id: decoded.id } });

    if (!user) return res.status(403).json({ msg: "User not found" });

    // 3️⃣ Compare raw token with hashed token in DB
    const isValid = await bcrypt.compare(refreshToken, user.refreshTokenHash);
    if (!isValid)
      return res.status(403).json({ msg: "Refresh token mismatch" });

    // 4️⃣ Generate new access token
    const newAccessToken = jwt.sign(
      { id: user.id, email: user.email, name: user.name },
      process.env.JWT_SECRET,
      { expiresIn: "15m" }
    );

    // 5️⃣ Generate new refresh token
    const newRefreshToken = jwt.sign(
      { id: user.id },
      process.env.JWT_RREFRESH_TOKEN,
      { expiresIn: "7d" }
    );

    // 6️⃣ Hash new refresh token and store in DB (replace old one)
    const hashedNewRefreshToken = await bcrypt.hash(newRefreshToken, 10);
    await prisma.user.update({
      where: { id: user.id },
      data: { refreshTokenHash: hashedNewRefreshToken },
    });

    // 7️⃣ Send new cookies
    res.cookie("auth", newAccessToken, {
      httpOnly: true,
      maxAge: 15 * 60 * 1000,
      sameSite: "lax",
    });

    res.cookie("refresh", newRefreshToken, {
      httpOnly: true,
      maxAge: 7 * 24 * 60 * 60 * 1000,
      sameSite: "lax",
    });

    res.json({ msg: "Access token refreshed" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ msg: "Server error" });
  }
};

const products = async (req, res) => {
  res.json({ message: "all the product data" });
};

module.exports = { register, login, logout, refreshAccessToken, products };
