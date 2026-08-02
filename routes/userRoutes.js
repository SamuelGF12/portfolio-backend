const express = require("express");
const router = express.Router();
const userController = require("../controllers/userController");
const authenticateToken = require("../middleware/authMiddleware");

router.post("/", userController.add);
router.post("/login", userController.login);

router.get("/", userController.getAll);
router.get("/:id", userController.getById);

router.put("/:id", authenticateToken, userController.update);
router.delete("/:id", authenticateToken, userController.remove);

module.exports = router;