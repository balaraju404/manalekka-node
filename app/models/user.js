const MongoHelper = require("../mongodb/helper")

class UserModel extends MongoHelper {
 constructor() {
  super(USERS)
 }
}

module.exports = new UserModel()