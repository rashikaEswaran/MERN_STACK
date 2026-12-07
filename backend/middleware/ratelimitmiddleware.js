const ratelimit=require("express-rate-limit")

const limit=ratelimit({
    windowMs:5*60*1000,
    limit:5,
    message:{
        success:false,
        message:"please try again after some mins"
    },
    standardHeaders:"draft-8",
    legacyHeaders:false

})
module.exports={limit};