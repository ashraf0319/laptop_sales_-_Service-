const mongoose = require("mongoose");

const BookingUpdateSchema = new mongoose.Schema({
  bookingId: { type: mongoose.Schema.Types.ObjectId, ref: "Booking" },
  technicianId: { type: mongoose.Schema.Types.ObjectId, ref: "Technician" },
  updateText: String,
  statusChange: String,
  updateTime: { type: Date, default: Date.now },
});

module.exports = mongoose.model("BookingUpdate", BookingUpdateSchema);
