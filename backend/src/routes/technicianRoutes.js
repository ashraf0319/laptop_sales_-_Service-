const router = require("express").Router();
const {
  addTechnician,
  getTechnicians,
} = require("../controllers/technicianController");
const auth = require("../middlewares/authMiddleware");

router.post("/", auth, addTechnician);
router.get("/", getTechnicians);

module.exports = router;
