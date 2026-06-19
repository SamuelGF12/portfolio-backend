const dns = require("dns");
dns.setServers(["8.8.8.8"]);

const mongoose = require("mongoose");

mongoose.connect(process.env.MONGO_URI, {
  serverSelectionTimeoutMS: 10000
})
.then(() => {
  console.log("Connected to MongoDB!");
})
.catch(err => {
  console.error("FULL ERROR:");
  console.error(err);
});