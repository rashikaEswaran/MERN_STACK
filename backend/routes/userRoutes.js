const express=require("express")
const router=express.Router()

const {registerUser,loginUser, getUers, getUsers}=require("../controller/userController")
router.post("/register",registerUser);
router.post("/login",loginUser);
router.get("/getuser",getUsers);

module.exports=router;