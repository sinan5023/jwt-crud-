const saveHelper = require("../utils/saveHelper");
const checkUserHelper = require("../utils/checkUserHelper");
const readHelper = require("../utils/readHelper");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcrypt");
const crypto = require("node:crypto");

async function loginController(req, res) {
  try {
    const { email, password } = req.body;
    let ExistingUserCheck = await checkUserHelper({ email });
    if (ExistingUserCheck) {
      let data = await readHelper();
      let user = data.find((user) => user.email === email);
      let passIsTrue = await bcrypt.compare(password, user.password);
      if (passIsTrue) {
        const JWT_payload = {
          _id: user._id,
          email: user.email,
        };
        const token = await jwt.sign(JWT_payload, process.env.JWT_SECRET, {
          expiresIn: "1m",
        });
        res.cookie("token", token);
        res.status(200).send("user logged in succesfully");
      } else {
        res.status(401).send("invalid credentials");
      }
    } else {
      res.status(200).send("This user is not regsitered");
    }
  } catch (error) {
    console.log(error);
    res.status(500).send("internal server error");
  }
}

async function registerController(req, res) {
  try {
    const { name, email, password } = req.body;
    const id = await crypto.randomUUID();
    const hashedPassword = await bcrypt.hash(password, 10);
    let payload = {
      _id: id,
      name,
      email,
      password: hashedPassword,
    };

    try {
      let ExistingUserCheck = await checkUserHelper({ email });
      if (ExistingUserCheck) {
        res.status(400).send("user already exists");
      } else {
        await saveHelper(payload);
        res.status(200).send("user added succesfully");
      }
    } catch (error) {
      res.status(400).send({
        error: error.message,
      });
    }
  } catch (error) {
    res.status(500).send("internal server error");
  }
}

module.exports = {
  loginController,
  registerController,
};
