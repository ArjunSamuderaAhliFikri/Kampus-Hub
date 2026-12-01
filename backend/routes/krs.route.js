const express = require("express");
const router = express.Router();
const { authorizeRoles } = require("../middleware/authMiddleware");

const {
  createKRS,
  getAllKRS,
  getKRSById,
  updateKRS,
  deleteKRS,
} = require("../controller/KRS.controller");

router.get("/", authorizeRoles("admin", "mahasiswa"), getAllKRS);
router.get("/:id", authorizeRoles("admin", "mahasiswa"), getKRSById);
router.post("/", authorizeRoles("admin", "mahasiswa"), createKRS);
router.put("/:id", authorizeRoles("admin", "mahasiswa"), updateKRS);
router.delete("/:id", authorizeRoles("admin", "mahasiswa"), deleteKRS);

module.exports = router;
