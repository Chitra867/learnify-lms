require("dotenv").config();

const app = require("./app");

const PORT = process.env.PORT || 5000;

const server = app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
  console.log(`Environment: ${process.env.NODE_ENV || "development"}`);
});

// Handle unhandled Promise errors
process.on("unhandledRejection", (error) => {
  console.error("Unhandled rejection:", error.message);

  server.close(() => {
    process.exit(1);
  });
});

// Handle synchronous uncaught errors
process.on("uncaughtException", (error) => {
  console.error("Uncaught exception:", error.message);
  process.exit(1);
});