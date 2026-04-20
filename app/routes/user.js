const router = require("express").Router()
const userController = require("../controllers/user")

router.post("/", userController.createUser)
router.get("/", userController.getUsers)
router.get("/paginated", userController.getUsersPaginated)

router.get("/:id", userController.getUser)
router.put("/:id", userController.updateUser)

module.exports = router