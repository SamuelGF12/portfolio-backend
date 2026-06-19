const express = require("express");
const router = express.Router();
const serviceController = require("../controllers/serviceController");

router.post("/", serviceController.add);
router.get("/", serviceController.getAll);
router.get("/:id", serviceController.getById);
router.put("/:id", serviceController.update);
router.delete("/:id", serviceController.remove);

module.exports = router;