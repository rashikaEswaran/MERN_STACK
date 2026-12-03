const express=require("express")
const cors=require("cors")


const connectDB=require("./config/db")
const dotenv=require("dotenv")
dotenv.config()
connectDB()

const userRoutes = require("./routes/userRoutes")
const authRoutes = require("./routes/authRoutes")



const app=express()
app.use(cors())
app.use(express.json())

app.use("/api/users",userRoutes)
app.use("/api/auth",authRoutes)

app.get("/api/get",(req,res)=>
{
    res.status(200).json({
        success:true,
        message:"Ok success"
    })
})


app.listen(5000,()=>
{
    console.log("SERVER IS RUNNING")
})