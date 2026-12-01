
require("dotenv").config();
const express = require("express");
const cors = require("cors");
const db = require("./database");
const app = express();
app.use(cors());
// Allow the server to receive JSON data
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
// Test route
app.get("/", (req, res) => {
    res.send("Welcome to my portfolio backend!");
});
// Contact form route
app.post("/api/contact", (req, res) => {

    const { name, email, subject, message } = req.body;

    // Check whether all fields are provided
    if (!name || !email || !subject || !message) {
        return res.status(400).json({
            success: false,
            message: "Please fill in all fields."
        });
    }
    // Save contact message in SQLite database
const statement = db.prepare(`
    INSERT INTO contacts (name, email, subject, message)
    VALUES (?, ?, ?, ?)
`);

statement.run(name, email, subject, message);

console.log("Contact message saved in database!");

    res.json({
        success: true,
        message: "Your message was received successfully!"
    });
});

// Protected route to view saved contact messages
app.get("/api/messages", (req, res) => {

    // Get the access key from the request header
    const providedKey = req.get("x-admin-key");

    // Check the access key
    if (!process.env.ADMIN_KEY ||
        providedKey !== process.env.ADMIN_KEY) {

        return res.status(401).json({
            success: false,
            message: "Access denied. Invalid admin key."
        });
    }

    // Retrieve saved messages from SQLite
    const messages = db.prepare(`
        SELECT * FROM contacts
        ORDER BY id DESC
    `).all();

    // Send messages as JSON
    res.json({
        success: true,
        messages: messages
    });

});

// Start the server
app.listen(3000, () => {
    console.log("Backend server is running on port 3000");
});
