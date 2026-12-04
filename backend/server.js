
const { app } = require("./app");

// Port configuration
const port = Number(process.env.PORT || 3000);

// Start backend server
const server = app.listen(port, "0.0.0.0", () => {
  console.log(`API listening on port ${port}`);
});

// Graceful shutdown
process.on("SIGTERM", () => {
  server.close(() => {
    console.log("Server closed");
    process.exit(0);
  });
});

