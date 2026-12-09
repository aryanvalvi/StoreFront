const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

const hashedPassword_Creator = async (password) => {
  console.log(password);
  const salt = await bcrypt.genSalt(10);
  const hash = await bcrypt.hash(password, salt);
  console.log(hash);
  return hash;
};
const unHashedPassowrd = async (password, hashedPassword) => {
  const unhashed = await bcrypt.compare(password, hashedPassword);
  return unhashed;
};

//accessToken
const jwtCreator = (data) => {
  const token = jwt.sign(
    { id: data.id, email: data.email, name: data.name },
    process.env.JWT_SECRET,
    {
      expiresIn: "10m",
    }
  );

  return token;
};

//refresh token

const jwtRefreshCreator = (data) => {
  const token = jwt.sign(
    {
      id: data.id,
    },
    process.env.JWT_RREFRESH_TOKEN,
    { expiresIn: "7d" }
  );
  return token;
};

console.log("bruhh", process.env.JWT_RREFRESH_TOKEN);
const jwtMiddleware = async (req, res, next) => {
  const token = req.cookies.auth;

  if (!token) return res.status(401).json({ error: "Unauthorized" });

  try {
    const decode = jwt.verify(token, process.env.JWT_SECRET);
    console.log("our secret key", process.env.JWT_SECRET);
    req.user = decode;

    next();
  } catch (error) {
    res.status(401).json({ message: "invalid token ", message: error.message });
  }
};
const checkVerify = (req, res) => {
  const token = req.cookies.auth;
  if (!token) {
    console.log("tokenn not found in check verify function");
    return res.status(401).json({ user: null });
  }
  try {
    const decode = jwt.verify(token, process.env.JWT_SECRET);

    res.status(200).json({ accesstoekn: "from access toekn", user: decode });
  } catch (error) {
    res.status(401).json({ user: null });
  }
};

const checkVerify_RefreshToken = (refreshToken) => {
  try {
    const isValid = jwt.verify(refreshToken, process.env.JWT_RREFRESH_TOKEN);
    if (!isValid) {
      return false;
    }
    return true;
  } catch (error) {
    return false;
  }
};
const jwtVerify = (req, res, next) => {
  const token = req.cookies.auth;

  if (!token) {
    return res.status(401).json({ user: null, message: "token is not there" });
  }

  try {
    const decode = jwt.verify(token, process.env.JWT_SECRET);
    console.log("yamate", decode);
    // res.json({ user: decode });
    console.log("bruhh", decode);
    req.user = decode;

    next();
  } catch (error) {
    res.status(401).json({ error: error.message, user: null });
  }
};
module.exports = {
  hashedPassword_Creator,
  unHashedPassowrd,
  jwtMiddleware,
  jwtCreator,
  checkVerify,
  jwtRefreshCreator,
  checkVerify_RefreshToken,
  jwtVerify,
};
