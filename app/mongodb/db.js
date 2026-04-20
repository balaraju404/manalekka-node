const { MongoClient, ObjectId } = require("mongodb")

let client
let db

const connectDB = async () => {
 if (db) return db

 client = new MongoClient(process.env.MONGO_URI, { maxPoolSize: 10 })

 await client.connect()
 db = client.db(process.env.DB_NAME)
 console.log(`DB: ${process.env.DB_NAME} connected`)
 return db
}

const getDB = () => {
 if (!db) throw new Error("DB not initialized. Call connectDB first.")
 return db
}

const getClient = () => {
 if (!client) throw new Error("Client not initialized")
 return client
}

const toObjectId = (id) => {
 if (!ObjectId.isValid(id)) {
  throw new Error(`Invalid ObjectId: ${id}`)
 }
 return new ObjectId(id)
}

module.exports = { connectDB, getDB, getClient, toObjectId }