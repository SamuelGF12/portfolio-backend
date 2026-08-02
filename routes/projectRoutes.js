const express = require("express");
const router = express.Router();
const projectController = require("../controllers/projectController");
const authenticateToken = require("../middleware/authMiddleware");

router.post("/", authenticateToken, projectController.add);
router.get("/", projectController.getAll);
router.get("/:id", projectController.getById);
router.put("/:id", authenticateToken, projectController.update);
router.delete("/:id", authenticateToken, projectController.remove);

module.exports = router;