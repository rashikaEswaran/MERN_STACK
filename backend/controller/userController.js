const User=require("../models/user")
const bcrypt=require("bcrypt");
const jwt=require("jsonwebtoken")
const dotenv=require("dotenv")
dotenv.config()


const registerUser=async(req,res)=>{
    try{
        const {name,email,password,age}=req.body
        const hasedpassword=await bcrypt.hash(password,10)    
        const  user=new User({
            name,
            email,
            password:hasedpassword,
            age
        })
        
        const exitingUser= await User.findOne({email})
        if(exitingUser)
        {
            return res.status(409).json({
                sucess:false,
                exits:true,
                message:"User already exiting"
            })
        }

       


        await user.save()
        res.status(200).json({
            success:true,
            message:"data stored",
            data:user
        })
        
{/*
        if(!name || !email || !password || !age)
        {
            return res.status(400).json({
                sucess:false,
                message:"kindly fill all the fields!"
            })
        }
*/}

    }catch(error)
    {
        if(error.message==="validationError")
        {
            return res.status(400).json({
               success:false,
               message:error.message
            })
        }

        if(error.code===11000)
        {
            return res.status(409).json({
                success:true,
                message:"Duplicate entry!"
            })
        }
        
        console.log("BACKEND ERROR:", error);

    res.status(500).json({
        success: false,
        message: error.message
    });
    }
}


const loginUser = async(req,res) => {
    try{

    const {email, password} = req.body;
    


    const user = await User.findOne({email})
    if(!user){
        return res.status(400).json({
            success: false,
            message: "no user id found"
        })
    }

    const valid = await bcrypt.compare(password,user.password)

    if(!valid){
        return res.status(400).json({
            success: false,
            message: "password is wrong"
        })
    }
    const token=jwt.sign(
        {
            id:user._id,
            role:"user"
        },
        process.env.JWT_SECRET,{
            expiresIn:"1d"
        }
    )


    res.status(200).json({
        success: true,
        message: "login success",
        token:token,
        user: {
            id: user._id,
            name: user.name,
            password: user.password,
            email: user.email,
            age: user.age
        }
    })
    } catch(error){
        res.status(500).json({
            success:false,
            message: error
        })
    }
}

const getUsers= async (req,res)=>{
    try{
         const users=await User.find().select("-password")
         res.status(200).json({
            success:true,
            message:"fetched",
            data:users
         })
    }catch(error)
    {
        res.status(500).json({
            success:false,
            message:error.data.message
        })
    }
}
module.exports={registerUser,loginUser,getUsers}