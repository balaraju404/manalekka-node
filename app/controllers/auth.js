const authService = require("../services/auth")
const userService = require("../services/user")

exports.register = async (req, res) => {
 try {
  await userService.createUser(req.body)
  res.status(201).json({ success: true, msg:"User Created Successfully" })
 } catch (err) {
  res.status(400).json({ success: false, message: err.message })
 }
}

exports.login = async (req, res) => {
 try {
  const token = await authService.loginUser(req.body)
  res.json({ success: true, token })
 } catch (err) {
  res.status(401).json({ success: false, message: err.message })
 }
}