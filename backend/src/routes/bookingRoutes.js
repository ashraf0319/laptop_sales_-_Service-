const router = require("express").Router();
const {
  createBooking,
  getUserBookings,
  updateBookingStatus,
} = require("../controllers/bookingController");
const auth = require("../middlewares/authMiddleware");

router.post("/", auth, createBooking);
router.get("/:userId", auth, getUserBookings);
router.put("/status/:id", auth, updateBookingStatus);

module.exports = router;
