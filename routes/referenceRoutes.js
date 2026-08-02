const express = require("express");
const router = express.Router();
const referenceController = require("../controllers/referenceController");
const authenticateToken = require("../middleware/authMiddleware");

router.post("/", authenticateToken, referenceController.add);
router.get("/", referenceController.getAll);
router.get("/:id", referenceController.getById);
router.put("/:id", authenticateToken, referenceController.update);
router.delete("/:id", authenticateToken, referenceController.remove);

module.exports = router;