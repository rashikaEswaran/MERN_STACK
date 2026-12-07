const express=require("express")
const router=express.Router()

const {getUsers, getUserbyid, updateuserprofile}=require("../controller/userController");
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

router.patch("/getuserbyid",
    authmiddleware,
    authorizedrole("admin"),
    updateuserprofile
)



module.exports=router;