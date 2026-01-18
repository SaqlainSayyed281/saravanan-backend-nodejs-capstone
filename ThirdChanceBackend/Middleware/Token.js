const jwt = require("jsonwebtoken")
const JWT_SECRET = process.env.JWT_SECRET

const protect = (req ,res , next)=>{
    try{
        // 1 cookie 
   const authToken = req.cookies.authToken

   //validation
   if (!authToken) {
    return res.status("401").json({message : "Unauthorized"})
   }

   // decode
   const decoded = jwt.verify(authToken, JWT_SECRET)

   //token type validation  added for future extensibility
   if (decoded.type !== "AUTH") {
    return res.status(400).json({message : "invalid auth token"})
   }

   req.user = decoded.userId
   next()
}

catch(err){
    return res.status(500).json({message : "invalid  auth token "})
}

}

module.exports = protect