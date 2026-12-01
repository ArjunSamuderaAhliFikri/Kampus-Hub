const express = require("express");
const router = express.Router();
const { authorizeRoles } = require("../middleware/authMiddleware");

const {
  createLecturer,
  getLecturers,
  getLecturerById,
  editLecturer,
  deleteLecturer,
} = require("../controller/lecturer.controller");

router.get("/", authorizeRoles("admin", "mahasiswa"), getLecturers);
router.get("/:id", authorizeRoles("admin", "mahasiswa"), getLecturerById);
router.post("/", authorizeRoles("admin"), createLecturer);
router.put("/:id", authorizeRoles("admin"), editLecturer);
router.delete("/:id", authorizeRoles("admin"), deleteLecturer);

module.exports = router;
