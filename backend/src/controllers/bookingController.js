const Booking = require("../models/Booking");

exports.createBooking = async (req, res) => {
  try {
    const booking = await Booking.create(req.body);
    res.json(booking);
  } catch (err) {
    res.status(500).send("Error creating booking");
  }
};

exports.getUserBookings = async (req, res) => {
  const bookings = await Booking.find({ userId: req.params.userId })
    .populate("productId")
    .populate("technicianId");
  res.json(bookings);
};

exports.updateBookingStatus = async (req, res) => {
  try {
    const booking = await Booking.findByIdAndUpdate(
      req.params.id,
      { status: req.body.status },
      { new: true }
    );
    res.json(booking);
  } catch (err) {
    res.status(500).send("Error updating status");
  }
};
