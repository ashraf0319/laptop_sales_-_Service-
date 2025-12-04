const mongoose = require("mongoose");

const BookingSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  productId: { type: mongoose.Schema.Types.ObjectId, ref: "Product" },
  technicianId: { type: mongoose.Schema.Types.ObjectId, ref: "Technician" },
  issueDescription: String,
  bookingDate: Date,
  scheduledSlot: String,
  status: {
    type: String,
    enum: ["pending", "assigned", "in-progress", "completed"],
    default: "pending",
  },
  notes: String,
});

module.exports = mongoose.model("Booking", BookingSchema);
