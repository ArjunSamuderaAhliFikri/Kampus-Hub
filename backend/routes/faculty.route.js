const express = require("express");
const router = express.Router();
const { authorizeRoles } = require("../middleware/authMiddleware");

const {
  createFaculty,
  getFaculty,
  getFacultyById,
  editFaculty,
  deleteFaculty,
} = require("../controller/faculty.controller");

router.get("/", authorizeRoles("admin", "mahasiswa"), getFaculty);
router.get("/:id", authorizeRoles("admin", "mahasiswa"), getFacultyById);
router.post("/", authorizeRoles("admin"), createFaculty);
router.put("/:id", authorizeRoles("admin"), editFaculty);
router.delete("/:id", authorizeRoles("admin"), deleteFaculty);

module.exports = router;
