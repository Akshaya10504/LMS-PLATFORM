const express = require("express");
const router = express.Router();

const { addCourse, getCourses } = require("../controllers/courseController");
const { protect } = require("../middleware/authMiddleware");

router.post("/add", protect, addCourse);
router.get("/", getCourses);

module.exports = router;
