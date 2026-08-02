const express = require("express");
const router = express.Router();
const serviceController = require("../controllers/serviceController");
const authenticateToken = require("../middleware/authMiddleware");

router.post("/", authenticateToken, serviceController.add);
router.get("/", serviceController.getAll);
router.get("/:id", serviceController.getById);
router.put("/:id", authenticateToken, serviceController.update);
router.delete("/:id", authenticateToken, serviceController.remove);

module.exports = router;