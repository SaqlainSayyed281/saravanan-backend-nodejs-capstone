const express = require("express")
const router = express.Router()
const protect = require("../Middleware/Token")

const{
    Register ,
    Login,
    Profile
} = require("../Controller/Auth")

router.post("/register" , Register )

router.post("/login"  , Login) 

router.get("/profile" , protect , Profile)


module.exports = router