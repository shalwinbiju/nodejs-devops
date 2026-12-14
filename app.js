const express = require("express");
const mongoose = require("mongoose");

const app = express();
const PORT = 3000;

const MONGO_URI =
    process.env.MONGO_URI ||
    "mongodb://localhost:27017/devopsdb";

mongoose.connect(MONGO_URI)
    .then(() => console.log("MongoDB Connected Successfully"))
    .catch(err => console.error("MongoDB Error:", err));

app.get("/", (req, res) => {
    const status = mongoose.connection.readyState === 1
        ? "Connected"
        : "Disconnected";

    res.send(`
        <html>
        <head>
            <title>DevOps Application</title>
            <style>
                body {
                    font-family: Arial;
                    background: #f0fdf4;
                    text-align: center;
                    padding: 100px 20px;
                }
                h1 { color: #15803d; }
                p { font-size: 20px; }
            </style>
        </head>
        <body>
            <h1>DevOps CI/CD Application - Shalwin Biju</h1>
            <p>Node.js Application Running Successfully</p>
            <p>MongoDB Status: ${status}</p>
        </body>
        </html>
    `);
});

app.listen(PORT, "0.0.0.0", () => {
    console.log("Server running on port " + PORT);
});