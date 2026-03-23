const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/stations", require("./routes/stationRoutes"));

app.use("/uploads", express.static("uploads"));

app.listen(process.env.PORT, () =>
  console.log("Server running on 5000")
);