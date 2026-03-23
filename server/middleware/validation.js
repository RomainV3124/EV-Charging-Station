const { body } = require("express-validator");

exports.stationValidation = [
  body("name").notEmpty().withMessage("Name required"),
  body("address").notEmpty(),
  body("pincode")
    .matches(/^[0-9]{6}$/)
    .withMessage("Invalid pincode"),
  body("status")
    .isIn(["Operational", "Maintenance", "Inactive"])
    .withMessage("Invalid status"),
  body("location_link")
    .isURL()
    .withMessage("Invalid URL"),
];