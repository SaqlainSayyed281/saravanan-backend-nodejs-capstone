const User = require("../Model/UserSchema")
const info = require("../utlis/Data")
const bcrypt = require("bcrypt")
const jwt = require("jsonwebtoken")
const ms = require("ms")
const JWT_SECRET = process.env.JWT_SECRET



exports.Register = async (req, res) => {
  try {
    //1 Get Body Data
    const inform = info(req.body)

    //2 Validation
    if (
      !inform.firstName ||
      !inform.lastName ||
      !inform.email ||
      !inform.password
    ) {
      return res.status(400).json({
        message: "firstName, lastName, email and password required"
      })
    }

    // 3 Exist User Check
    const existUser = await User.findOne({ email: inform.email })
    if (existUser) {
      return res.status(409).json({ message: "Email already exists" })
    }

    // 4 Password Hash
    const hash = await bcrypt.hash(inform.password, 10)

    // Account Create In Db
    const user = await User.create({
      ...inform,
      password: hash
    })

    // Response
    res.status(201).json({
      message: "Account created successfully",
      firstName: user.firstName,
      lastName: user.lastName,
      email: user.email
    })

  } catch (err) {
    return res.status(500).json({
      message: "Registration failed. Please try again later."
    })
  }
}

exports.Login = async(req , res)=>{
    try{
          //1 Get Body Data
        const {email , password} = req.body
         // 2 Validation
        if (!email || !password) {
            return res.status(400).json({message : "Email and password field required"})
        }
         // 3email thorw checking
        const SavedUser = await User.findOne({email})

        // 3invalid email validation
        if (!SavedUser) {
            return res.status(404).json({message : "User not found"})
        }

        // 4 password validation
        const IsMatch = await bcrypt.compare(password , SavedUser.password)

        if (!IsMatch) {
            return res.status(400).json({message : "Invalid password try again"})
        }

    
        // authToken setup
        const authToken =  jwt.sign(
          { userId : SavedUser._id,
           type : "AUTH",
        },
        JWT_SECRET,
        {expiresIn : "7d"}

    )

    // cookies setup 
    res.cookie("authToken" , authToken , {
        httpOnly : true,
        secure : false  ,// in production true
        sameSite : "Strict" ,
        maxAge : ms("7d")// use ms package to direct  set validities
    })

    // response
    res.json({
        message : "Login Sucessfully",
        firstName : SavedUser.firstName,
        lastName : SavedUser.lastName,
        email : SavedUser.email
    })

    }

    catch(err){
        return res.status(500).json({message : "Login failed.Please try again"})
    }
}


exports.Profile = async(req,res)=>{
  try{
     const userId = req.user  
     const user = await User.findById(userId).select("-password")

     if (!user) {
      return res.status(400).json({message : "User not found"})
     }

     res.json({message : "Profile Fetched Sucessfully" ,
      firstName : user.firstName,
      lastName : user.lastName ,
      email : user.email
     })

  }

  catch(err){
    return res.status(500).json({message : "Profile failed try again"})
  }
}