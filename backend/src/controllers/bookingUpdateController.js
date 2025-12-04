const BookingUpdate = require("../models/BookingUpdate");

exports.addUpdate = async (req, res) => {
  try {
    const update = await BookingUpdate.create(req.body);
    res.json(update);
  } catch (err) {
    res.status(500).send("Error adding update");
  }
};

exports.getUpdatesByBooking = async (req, res) => {
  const updates = await BookingUpdate.find({ bookingId: req.params.bookingId })
    .populate("technicianId");
  res.json(updates);
};
