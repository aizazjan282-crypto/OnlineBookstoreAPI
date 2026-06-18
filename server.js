const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv");

const logger = require("./middleware/logger");
const bookRoutes = require("./routes/books");

dotenv.config();

const app = express();

// Middleware
app.use(express.json());
app.use(logger);

// MongoDB Connection
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("MongoDB Connected Successfully");
  })
  .catch((err) => {
    console.log("Database Error:", err.message);
  });

// Routes
app.use("/api/books", bookRoutes);

// Invalid Route Handler
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "Route not found"
  });
});

// Global Error Handler
app.use((err, req, res, next) => {
  res.status(500).json({
    success: false,
    message: err.message
  });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server Running On Port ${PORT}`);
});