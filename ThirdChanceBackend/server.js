require("dotenv").config()
const express = require("express")
const connectMongo = require("./config/mongo")
const cookieParser = require("cookie-parser")

const app = express()

app.use(express.json())
app.use(cookieParser())

const AuthRoutes = require("./Routes/AuthRoutes")

app.use("/" , AuthRoutes)

const startServer = async () => {
  try {
    await connectMongo();              // 🔥 mongo first
  

    const PORT = process.env.PORT || 6000

    app.listen(PORT, () => {
      console.log(`🚀 Auth running on port ${PORT}`);
    });
  } catch (err) {
    console.error("❌ Server startup failed:", err.message);
    process.exit(1);
  }
};

startServer()
