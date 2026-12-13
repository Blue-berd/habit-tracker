const express = require("express");
const controller = require("../controllers/habitController");
const router = express.Router();
router.get("/", controller.home);
router.post("/habits", controller.create);
router.post("/habits/:id/status", controller.setStatus);
router.post("/habits/:id/delete", controller.remove);
module.exports = router;
