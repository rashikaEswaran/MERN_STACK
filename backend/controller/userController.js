const User=require("../models/user")
const registerUser=async(req,res)=>{
    try{
        const {name,email,password,age}=req.body
        const  user=new User({
            name,
            email,
            password,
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
module.exports={registerUser}