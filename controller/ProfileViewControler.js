const jwt = require("jsonwebtoken");
const readHelper = require("../utils/readHelper");
async function profileViewController(req, res) {
  try {
    let {token} = req.cookies;
    const decodedData = await jwt.decode(token);
    let {_id} = decodedData
    let users = await readHelper();
    let data = users.find((user)=>user._id === _id)
    res.send(data)
    
  } catch (error) {
    res.send({
        error:error.message
    })
  }
}

module.exports = profileViewController;
