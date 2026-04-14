const mongoose = require("mongoose");

const applicationSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
  },
  name: String,
  email: String,
  contact: String,
  skills: String,
  experience: String,
  portfolio: String,
});

module.exports = mongoose.model("Application", applicationSchema);