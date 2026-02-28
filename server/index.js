require("dotenv").config();
const express = require("express");
const cors = require("cors");

const generateRoute = require("./routes/generate");
const uploadRoute = require("./routes/upload");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/generate", generateRoute);
app.use("/upload", uploadRoute);

app.listen(5000, () => {
  console.log("Server running on port 5000");
});