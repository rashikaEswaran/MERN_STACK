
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

const updateuserprofile=async (req,res)=>{
    try{
        const {id,name,email,age}=req.body;

        const update={}

        if(id!==undefined) {
            return res.status(400).json({
                success:false,
                message:"id must needed!"
            })
        }
        if(name!==undefined) update.name=name
        if(age!==undefined) update.age=age
        if(email!==undefined) update.email=email

        if(Object.keys(update).length===0)
        {
            return res.status(400).json({
                success:false,
                message:"need datas to updated"

            })
        }
        const updateuser=await User.findbyIdAndUpdate(
            id,
            update,
            {
                new:true,
                runValidators:true
            }
        ).select("-password")

        if(!updateuser)
        {
            return res.status(404).json({
                success:false,
                message:"no user id found"
            })
        }
        req.status(200).json({
             success:true,
             message:"data updates"
        })
   


    }catch(error)
    {
        next(error);
    }
}

const uploadProfilePhoto = async (req, res) => {
  try {
    // Check whether an image was uploaded
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "Please upload an image"
      });
    }

    // Generate a unique filename
    const fileExtension = req.file.mimetype.split("/")[1];
    const fileName = `profile-photos/${req.user.id}/${crypto.randomUUID()}.${fileExtension}`;

    // Upload image to S3
    const command = new PutObjectCommand({
      Bucket: process.env.AWS_S3_BUCKET_NAME,
      Key: fileName,
      Body: req.file.buffer,
      ContentType: req.file.mimetype
    });

    await s3.send(command);
    const updatedUser = await User.findByIdAndUpdate(
        req.user.id,
        {
            profilePhotoKey: fileName
        },
        {
            new: true
        }
    );
    if (!updatedUser) {
        return res.status(404).json({
        success: false,
        message: "User not found"
    });
}
    return res.status(200).json({
      success: true,
      message: "Profile photo uploaded successfully",
      imageKey: fileName
    });

  } catch (error) {
    console.error("Profile photo upload error:", error);

   next(error)
  }
};


module.exports={getUsers,getUserbyid,updateuserprofile,uploadProfilePhoto}