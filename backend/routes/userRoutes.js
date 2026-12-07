const express=require("express")
const router=express.Router()

const {getUsers, getUserbyid}=require("../controller/userController");
const authmiddleware = require("../middleware/authmiddleware.js");
const authorizedrole = require("../middleware/rolemiddleware");




router.get("/getusers",
    authmiddleware,
    authorizedrole("admin"),
    getUsers
)

router.get("/getuserbyid",
    authmiddleware,
    getUserbyid
)



module.exports=router;