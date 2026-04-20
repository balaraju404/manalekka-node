class QueryBuilder {
 constructor() {
  this.query = {}
 }

 eq(field, value) {
  this.query[field] = value
  return this
 }

 ne(field, value) {
  this.query[field] = { $ne: value }
  return this
 }

 in(field, values) {
  this.query[field] = { $in: values }
  return this
 }

 like(field, value) {
  this.query[field] = { $regex: value, $options: "i" }
  return this
 }

 build() {
  return this.query
 }
}

module.exports = QueryBuilder