const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.mongoDB_URL);
    console.log("Database is connected successfully");
  } catch (error) {
    console.log(error);
  }
};

module.exports = connectDB;