const User = require("../models/user")

class UserService {
 // -------------------
 // CREATE USER
 // -------------------
 async createUser({ username, email, password }) {
  const existing = await User.findOne({ email })
  if (existing) {
   throw new Error("Email already exists")
  }

  return await User.create({
   username,
   email,
   password
  })
 }

 // -------------------
 // UPDATE USER
 // -------------------
 async updateUser(id, updateData) {
  const user = await User.findById(id)
  if (!user) throw new Error("User not found")

  return await User.updateById(id, updateData)
 }

 // -------------------
 // GET ONE USER
 // -------------------
 async getUserById(id) {
  const user = await User.findById(id, {
   password: 0
  })

  if (!user) throw new Error("User not found")

  return user
 }

 // -------------------
 // GET USERS (LIST)
 // -------------------
 async getUsers(filter = {}, options = {}) {
  return await User.find(filter, {
   ...options,
   projection: { password: 0 },
  })
 }

 // -------------------
 // PAGINATED USERS
 // -------------------
 async getUsersPaginated(filter = {}, options = {}) {
  return await User.paginate(filter, {
   ...options,
   projection: { password: 0 },
  })
 }
}

module.exports = new UserService()