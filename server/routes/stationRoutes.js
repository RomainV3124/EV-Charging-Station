const router = require("express").Router();
const ctrl = require("../controllers/stationController");
const upload = require("../middlewares/upload");
const { stationValidation } = require("../middleware/validation");

// ✅ CREATE
router.post("/", upload.single("image"), ctrl.createStation);

// ✅ GET
router.get("/", ctrl.getStations);

// ✅ UPDATE
router.put("/:id", upload.single("image"), ctrl.updateStation);

// ✅ DELETE
router.delete("/:id", ctrl.deleteStation);

module.exports = router;