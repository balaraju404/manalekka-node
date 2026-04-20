const { getDB, toObjectId } = require("./db")

class MongoHelper {
 constructor(collectionName) {
  this.collectionName = collectionName
 }

 collection() {
  return getDB().collection(this.collectionName)
 }

 // -------------------
 // CREATE
 // -------------------
 async create(data) {
  const res = await this.collection().insertOne({
   ...data,
   createdAt: new Date(),
   updatedAt: new Date(),
  })

  return { _id: res.insertedId, ...data }
 }

 async createMany(dataArray) {
  return await this.collection().insertMany(
   dataArray.map(d => ({
    ...d,
    createdAt: new Date(),
    updatedAt: new Date(),
   }))
  )
 }

 // -------------------
 // READ
 // -------------------
 async findById(id, projection = {}) {
  return await this.collection().findOne(
   { _id: toObjectId(id), deletedAt: null },
   { projection }
  )
 }

 async findOne(filter = {}, projection = {}) {
  return await this.collection().findOne(
   { ...filter, deletedAt: null },
   { projection }
  )
 }

 async find(filter = {}, options = {}) {
  const {
   sort = { createdAt: -1 },
   limit = 20,
   skip = 0,
   projection = {},
  } = options

  return await this.collection()
   .find({ ...filter, deletedAt: null })
   .project(projection)
   .sort(sort)
   .skip(skip)
   .limit(limit)
   .toArray()
 }

 // -------------------
 // UPDATE
 // -------------------
 async updateById(id, update) {
  await this.collection().updateOne(
   { _id: toObjectId(id) },
   {
    $set: {
     ...update,
     updatedAt: new Date(),
    },
   }
  )

  return this.findById(id)
 }

 async updateOne(filter, update) {
  return await this.collection().updateOne(filter, {
   $set: {
    ...update,
    updatedAt: new Date(),
   },
  })
 }

 // -------------------
 // DELETE (soft delete by default)
 // -------------------
 async deleteById(id, hard = false) {
  if (hard) {
   return await this.collection().deleteOne({
    _id: toObjectId(id),
   })
  }

  return await this.collection().updateOne(
   { _id: toObjectId(id) },
   { $set: { deletedAt: new Date() } }
  )
 }

 // -------------------
 // PAGINATION (skip/limit)
 // -------------------
 async paginate(filter = {}, options = {}) {
  const page = Number(options.page || 1)
  const limit = Number(options.limit || 10)
  const skip = (page - 1) * limit

  const [data, total] = await Promise.all([
   this.find(filter, { ...options, skip, limit }),
   this.collection().countDocuments({ ...filter, deletedAt: null }),
  ])

  return {
   data,
   meta: {
    total,
    page,
    pages: Math.ceil(total / limit),
   },
  }
 }

 // -------------------
 // AGGREGATION (REAL POWER FEATURE)
 // -------------------
 async aggregate(pipeline = []) {
  return await this.collection()
   .aggregate(pipeline)
   .toArray()
 }

 async aggregatePaginate(pipeline = [], { page = 1, limit = 10 }) {
  const skip = (page - 1) * limit

  const paginatedPipeline = [
   ...pipeline,
   {
    $facet: {
     data: [
      { $skip: skip },
      { $limit: limit },
     ],
     meta: [
      { $count: "total" },
     ],
    },
   },
  ]

  const result = await this.aggregate(paginatedPipeline)

  return {
   data: result[0]?.data || [],
   meta: {
    total: result[0]?.meta?.[0]?.total || 0,
    page,
    pages: Math.ceil((result[0]?.meta?.[0]?.total || 0) / limit),
   },
  }
 }
}

module.exports = MongoHelper