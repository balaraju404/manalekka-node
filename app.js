require("dotenv").config()
require("./app/utils/constants")

const express = require("express")
const cors = require("cors")
const { connectDB } = require("./app/mongodb/db")

const app = express()

// -------------------------
// MIDDLEWARE
// -------------------------
app.use(cors()) // enable CORS for all origins (you can restrict later)
app.use(express.json())

// -------------------------
// ROUTES
// -------------------------
const mainRoutes = require("./app/routes")
app.use("/", mainRoutes)

// -------------------------
// SAMPLE ROOT ROUTE
// -------------------------
app.get("/", (req, res) => {
 res.json({ status: true, msg: "🚀 API is running" })
})

// -------------------------
// START SERVER AFTER DB CONNECT
// -------------------------
const PORT = process.env.PORT || 3000

const startServer = async () => {
 try {
  await connectDB()

  app.listen(PORT, () => {
   console.log(`🚀 Server running on port ${PORT}`)
  })
 } catch (error) {
  console.error("❌ Failed to start server:", error)
  process.exit(1)
 }
}

startServer()

// -------------------------
// GRACEFUL SHUTDOWN
// -------------------------
process.on("SIGINT", async () => {
 console.log("\n🔻 Shutting down server...")

 const { getClient } = require("./app/mongodb/db")

 try {
  await getClient().close()
  console.log("✅ MongoDB connection closed")
 } catch (err) {
  console.error("Error closing MongoDB:", err)
 }

 process.exit(0)
})

module.exports = app