
const db = require("./database");

// Read all saved contact messages
const messages = db.prepare(
    "SELECT * FROM contacts"
).all();

// Display messages
console.log("Saved Contact Messages:");
console.table(messages);

// Close database connection
db.close();
