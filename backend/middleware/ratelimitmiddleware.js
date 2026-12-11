const ratelimit=require("express-rate-limit")

const limit=ratelimit({
    windowMs:1*60*1000,
    limit:100,
    message:{
        success:false,
        message:"please try again after some mins"
    },
    standardHeaders:"draft-8",
    legacyHeaders:false

})
module.exports={limit};