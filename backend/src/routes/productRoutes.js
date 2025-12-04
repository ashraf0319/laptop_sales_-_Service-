const router = require("express").Router();
const { addProduct, getProducts } = require("../controllers/productController");
const auth = require("../middlewares/authMiddleware");

router.post("/", auth, addProduct);
router.get("/", getProducts);

module.exports = router;
