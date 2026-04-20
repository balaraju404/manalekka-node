const express = require("express")
const router = express.Router()

const auth = require("./auth")
const user = require("./user")

router.use("/auth", auth)
router.use("/user", user)



// -------------------------
// HEALTH CHECK
// -------------------------
router.get("/health", (req, res) => {
 res.json({ status: true, message: "API working fine 🚀" })
})

// -------------------------
// EXAMPLE ROUTE
// -------------------------
router.get("/test", (req, res) => {
 res.json({ success: true, msg: "Test route working" })
})

module.exports = router