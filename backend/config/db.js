const mysql = require('mysql2')

const db = mysql.createConnection({
  host: process.env.DB_HOST,
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME || "menu_hub" ,
  port: Number(process.env.DB_PORT || 3306),
})

const connectDatabase = (callback) => {
  db.connect((error) => {
    if (error) {
      return callback(error)
    }
    console.log("Connected to db")
    return callback(null)
  })
}

module.exports = { db, connectDatabase }
