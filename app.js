const express = require("express")
const dotenv = require("dotenv")
const authRoutes= require("./Routes/AuthRoutes")
const profileRoutes = require("./Routes/profileRoutes")
const cookieParser = require("cookie-parser")
dotenv.config()
const app = express()
app.use(express.json())
app.use(cookieParser())
app.use("/auth",authRoutes)
app.use("/",profileRoutes)



app.listen(process.env.PORT,()=>{
    console.log(`the server is up and running on ${process.env.PORT}`)
})  