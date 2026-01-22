const { Pool } = require('pg')
require('dotenv').config()

module.exports = new Pool({
  host: "localhost", 
  user: "postgres",
  database: "saicregisteredstudents",
  password: process.env.passkey,
  port: 1947
})