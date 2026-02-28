require("dotenv").config();

const mongoose = require("mongoose");

console.log("URI:", process.env.MONGODB_URI);

mongoose.connect(process.env.MONGODB_URI)
  .then(() => {
    console.log("SUCCESS - MongoDB connected!");
    process.exit(0);
  })
  .catch((err) => {
    console.log("FAILED:", err.message);
    process.exit(1);
  });