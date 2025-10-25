const express = require("express");
const router = express.Router();
const profileViewController = require("../controller/ProfileViewControler");
const { userAuth } = require("../middlewares/auth");
router.get("/profiles", userAuth, profileViewController);
module.exports = router;
