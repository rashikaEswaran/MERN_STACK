const dns = require("node:dns");
dns.setServers(["8.8.8.8", "8.8.4.4"]);


const express=require("express")
const cors=require("cors")
const app=express()

const connectDB=require("./config/db")
const dotenv=require("dotenv")
dotenv.config()
connectDB()

const userRoutes = require("./routes/userRoutes")
const authRoutes = require("./routes/authRoutes")
const taskRoutes=require("./routes/taskRoutes")
const  {errormiddleware}  = require("./middleware/errorhandlingmiddleware")
const  {limit}=require("./middleware/ratelimitmiddleware")
const projectRoutes = require("./routes/projectRoutes");
const teamRoutes = require("./routes/teamRoutes");

const alloworigins=["http://localhost:5173","https://scheme-wl.vercel.app"]
const corsOption={
    origin: function(origin,callback){
        if(!origin){
            return callback(null,true)
        }
        if(alloworigins.includes(origin)){
            callback(null,true)
        }else{
            callback(new Error("Not allowed by CORS"))
        }
    },
    methods:["GET","POST","PUT","DELETE","PATCH"],
    allowedHeaders:["Content-Type","AUTHORIZATION"]
}


app.use(cors(corsOption))
app.use(express.json())



app.use(limit)
app.use("/api/users",userRoutes)
app.use("/api/auth",authRoutes)
app.use("/api/tasks",taskRoutes);
app.use("/api/projects", projectRoutes);
app.use("/api/teams", teamRoutes);

app.use(errormiddleware)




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