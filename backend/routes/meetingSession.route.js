const express = require("express");
const router = express.Router();
const { authorizeRoles } = require("../middleware/authMiddleware");

const {
  createMeetingSession,
  getAllMeetingSessions,
  getMeetingSessionById,
  updateMeetingSession,
  deleteMeetingSession,
} = require("../controller/meetingSession.controller");

router.get("/", authorizeRoles("admin", "mahasiswa"), getAllMeetingSessions);
router.get("/:id", authorizeRoles("admin", "mahasiswa"), getMeetingSessionById);
router.post("/", authorizeRoles("admin"), createMeetingSession);
router.put("/:id", authorizeRoles("admin"), updateMeetingSession);
router.delete("/:id", authorizeRoles("admin"), deleteMeetingSession);

module.exports = router;
