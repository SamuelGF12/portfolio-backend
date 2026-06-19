const express = require("express");
const router = express.Router();
const referenceController = require("../controllers/referenceController");

router.post("/", referenceController.add);
router.get("/", referenceController.getAll);
router.get("/:id", referenceController.getById);
router.put("/:id", referenceController.update);
router.delete("/:id", referenceController.remove);

module.exports = router;