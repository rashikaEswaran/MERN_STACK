const mongoose=require("mongoose");
const userSchema=new mongoose.Schema(
    {
        name:
        {
            type:String,
            required:true,
            trim:true,
            minlength:[3,"enter valid uername"]
        },
        email:
        {
             type:String,
             required:true,
             trim:true,
             unique:true,
             lowercase:true
        },
        password:
        {
            type:String,
            required:true
        },
        age:{
            type:Number,
            min:18,
            required:true
        },
        role:
        {
            type:String,
            default:"user"
        },
        profilePhotoKey:{
            type:String,
            default:null
        }

    }
)
module.exports=mongoose.model("User",userSchema)