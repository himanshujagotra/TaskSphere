const mysql = require("mysql2");

// Create connection pool (better than single connection)
const db = mysql.createPool({
  host: "localhost",
  user: "root",
  password: "", // your mysql password
  database: "task_manager",
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
});

// Test connection
db.getConnection((err, connection) => {
  if (err) {
    console.log("DB Connection Failed ❌", err);
  } else {
    console.log("MySQL Connected ✅");
    connection.release(); // very important
  }
});

module.exports = db;