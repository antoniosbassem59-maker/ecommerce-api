// 1. Environment variables must be loaded before anything else uses them.
require("dotenv").config();

const express = require("express");
const mongoSanitize = require("express-mongo-sanitize");

const connectDB = require("./db/connectDB");
const categoryRoutes = require("./routes/categoryRoutes");
const productRoutes = require("./routes/productRoutes");
const orderRoutes = require("./routes/orderRoutes");
const notFound = require("./middleware/notFound");
const errorHandler = require("./middleware/errorHandler");

const app = express();

// 2. Body parser
app.use(express.json());

// 3. Sanitize request data against NoSQL injection
app.use(mongoSanitize());

// Simple health check
app.get("/", (req, res) => {
  res.status(200).json({
    status: "success",
    message: "E-Commerce API is running",
    data: null,
  });
});

// 4. Routes
app.use("/api/categories", categoryRoutes);
app.use("/api/products", productRoutes);
app.use("/api/orders", orderRoutes);

// 5. 404 handler for unmatched routes
app.use(notFound);

// 6. Central error handler (always last)
app.use(errorHandler);

const PORT = process.env.PORT || 5000;

// 7. Connect to the database, then start listening.
const startServer = async () => {
  await connectDB();

  app.listen(PORT, () => {
    console.log(`Server running in ${process.env.NODE_ENV || "development"} mode on port ${PORT}`);
  });
};

startServer();

module.exports = app;
