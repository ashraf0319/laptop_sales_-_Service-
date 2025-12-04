const mongoose = require("mongoose");

const TechnicianSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  specialization: String,
  availability: { type: Boolean, default: true },
});

module.exports = mongoose.model("Technician", TechnicianSchema);
