const Course = require("../models/course");

// Add a new course (Admin only)
const addCourse = async (req, res) => {
  try {
    const { title, description, instructor, price, category } = req.body;

    const course = await Course.create({
      title,
      description,
      instructor,
      price,
      category,
      user: req.user._id
    });

    res.status(201).json({
      message: "Course created successfully",
      course
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

// Get all courses
const getCourses = async (req, res) => {
  try {
    const courses = await Course.find();
    res.json(courses);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

module.exports = { addCourse, getCourses };
