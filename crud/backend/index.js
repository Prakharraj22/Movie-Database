const express = require("express");
const cors = require("cors");

const movieRoutes = require("./movies");
const authRoutes = require("./auth");

const app = express();
app.use(cors());
app.use(express.json());

app.use("/movies", movieRoutes);
app.use("/auth", authRoutes);

app.listen(4000, () => {
  console.log("Server running on http://localhost:4000");
});
