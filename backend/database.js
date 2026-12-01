
const { DatabaseSync } = require("node:sqlite");

// Create or open the database
const db = new DatabaseSync("portfolio.db");

// Create contact messages table
db.exec(`
    CREATE TABLE IF NOT EXISTS contacts (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        email TEXT NOT NULL,
        subject TEXT NOT NULL,
        message TEXT NOT NULL,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
`);

console.log("SQLite database connected successfully!");

// Export database connection
module.exports = db;
