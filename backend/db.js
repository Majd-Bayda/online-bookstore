const mysql = require("mysql2");

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "root123",
  database: "bookstore"
});

db.connect((err) => {
  if (err) {
    console.log("Database connection failed");
    console.error(err);
    return;
  }
  console.log("Database connected");
});

module.exports = db;
