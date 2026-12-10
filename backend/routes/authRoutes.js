const express=require("express")
const router=express.Router()

const {registerUser,loginUser}=require("../controller/authController.js");
const authmiddleware = require("../middleware/authmiddleware.js");
const authorizedrole = require("../middleware/rolemiddleware");

router.post("/register",registerUser);
router.post("/login",loginUser);


module.exports=router;