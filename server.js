require("dotenv").config();
require("./config/db");

const express = require("express");
const cors = require("cors");
const morgan = require("morgan");
const createError = require("http-errors");

const referenceRoutes = require("./routes/referenceRoutes");
const projectRoutes = require("./routes/projectRoutes");
const serviceRoutes = require("./routes/serviceRoutes");
const userRoutes = require("./routes/userRoutes");

const app = express();

app.use(cors());
app.use(morgan("dev"));
app.use(express.json());

app.use("/api/references", referenceRoutes);
app.use("/api/projects", projectRoutes);
app.use("/api/services", serviceRoutes);
app.use("/api/users", userRoutes);

app.get("/", (req, res) => {
  res.send("Portfolio Backend Running");
});

app.use((req, res, next) => {
  next(createError(404, "Route not found"));
});

app.use((err, req, res, next) => {
  res.status(err.status || 500);

  res.json({
    error: {
      status: err.status || 500,
      message: err.message || "Internal Server Error"
    }
  });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});