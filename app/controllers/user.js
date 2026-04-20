const userService = require("../services/user")

// CREATE
exports.createUser = async (req, res) => {
 try {
  const user = await userService.createUser(req.body)
  res.status(201).json({ success: true, data: user })
 } catch (err) {
  res.status(400).json({ success: false, message: err.message })
 }
}

// UPDATE
exports.updateUser = async (req, res) => {
 try {
  const user = await userService.updateUser(req.params.id, req.body)
  res.json({ success: true, data: user })
 } catch (err) {
  res.status(400).json({ success: false, message: err.message })
 }
}

// GET ONE
exports.getUser = async (req, res) => {
 try {
  const user = await userService.getUserById(req.params.id)
  res.json({ success: true, data: user })
 } catch (err) {
  res.status(404).json({ success: false, message: err.message })
 }
}

// GET ALL
exports.getUsers = async (req, res) => {
 try {
  const users = await userService.getUsers({}, req.query)
  res.json({ success: true, data: users })
 } catch (err) {
  res.status(500).json({ success: false, message: err.message })
 }
}

// PAGINATED
exports.getUsersPaginated = async (req, res) => {
 try {
  const result = await userService.getUsersPaginated({}, req.query)
  res.json({ success: true, ...result })
 } catch (err) {
  res.status(500).json({ success: false, message: err.message })
 }
}