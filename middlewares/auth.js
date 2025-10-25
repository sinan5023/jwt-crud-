const jwt = require("jsonwebtoken");
const checkUserHelper = require("../utils/checkUserHelper");

const userAuth = async (req, res, next) => {
  try {
    const { token } = req.cookies;
    if (!token) {
      throw new Error("token is not valid");
    }
    const decoded = await jwt.verify(token, process.env.JWT_SECRET);
    next();
  } catch (error) {
    res.send({ error: "invalid token" });
  }
};
module.exports = {
  userAuth,
};
