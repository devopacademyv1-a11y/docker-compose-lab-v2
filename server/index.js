const express = require("express");
const app = express();
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const cors = require("cors");

dotenv.config();

const {
  DB_USER,
  DB_PASSWORD,
  DB_HOST,
  DB_PORT,
  DB_NAME,
} = process.env;

// Validate required environment variables
if (!DB_HOST || !DB_PORT || !DB_NAME) {
  console.error("Missing required MongoDB environment variables!");
  console.error("Required: DB_HOST, DB_PORT, DB_NAME");
  console.error("Optional: DB_USER, DB_PASSWORD (for authentication)");
  process.exit(1);
}

// Build MongoDB connection string (with or without authentication)
let MONGO_URI;
if (DB_USER && DB_PASSWORD) {
  // With authentication
  MONGO_URI = `mongodb://${DB_USER}:${DB_PASSWORD}@${DB_HOST}:${DB_PORT}/${DB_NAME}?authSource=admin`;
  console.log(`Connecting to MongoDB (with auth) at: mongodb://${DB_USER}:***@${DB_HOST}:${DB_PORT}/${DB_NAME}`);
} else {
  // Without authentication
  MONGO_URI = `mongodb://${DB_HOST}:${DB_PORT}/${DB_NAME}`;
  console.log(`Connecting to MongoDB (no auth) at: mongodb://${DB_HOST}:${DB_PORT}/${DB_NAME}`);
}

// Connect DB
mongoose
  .connect(MONGO_URI,{ useNewUrlParser: true, useUnifiedTopology: true ,family:4})
  .then(() => console.log("mongoDB is connected"))
  .catch((err) => {
    console.error("MongoDB connection error:", err.message);
    console.error("Full error:", err);
  });

// Middleware
app.use(express.json());
app.use(cors());

// Route
app.use("/user", require("./routes/user"));

app.listen(5000, () => console.log("Server is running on port 5000"));
