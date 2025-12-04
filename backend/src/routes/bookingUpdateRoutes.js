const router = require("express").Router();
const {
  addUpdate,
  getUpdatesByBooking,
} = require("../controllers/bookingUpdateController");
const auth = require("../middlewares/authMiddleware");

router.post("/", auth, addUpdate);
router.get("/:bookingId", auth, getUpdatesByBooking);

module.exports = router;
