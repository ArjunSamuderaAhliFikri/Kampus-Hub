const express = require("express");
const router = express.Router();
const { authorizeRoles } = require("../middleware/authMiddleware");

const {
  createCollegeCourse,
  getAllCollegeCourse,
  getCollegeCourseById,
  editCollegeCourse,
  deleteCollegeCourse,
} = require("../controller/collegeCourse.controller");

router.get("/", authorizeRoles("admin", "mahasiswa"), getAllCollegeCourse);
router.get("/:id", authorizeRoles("admin", "mahasiswa"), getCollegeCourseById);
router.post("/", authorizeRoles("admin"), createCollegeCourse);
router.put("/:id", authorizeRoles("admin"), editCollegeCourse);
router.delete("/:id", authorizeRoles("admin"), deleteCollegeCourse);

module.exports = router;
