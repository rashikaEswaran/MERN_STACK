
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
            message:error.message
        })
    }
}

const getUserbyid= async (req,res)=>
{
    try{
        const userdata=await User.findbyId(req.user.id)
        res.status(200).json({
            success:true,
            message:"User"
        })
    }catch(error){
        res.status(500).json({
            success:false,
            message:error.message
        })
    }
}


module.exports={getUsers,getUserbyid}