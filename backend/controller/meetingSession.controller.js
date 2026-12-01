const mongoose = require("mongoose");
const { MeetingSession } = require("../model/MeetingSession.model");

const isValidObjectId = (id) => mongoose.Types.ObjectId.isValid(id);

const validateStudentIds = (ids) =>
  Array.isArray(ids) && ids.length > 0 && ids.every((id) => isValidObjectId(id));

const validateMeetingTime = (time) => {
  if (!time || !time.start_time || !time.end_time) {
    return { valid: false, msg: "time.start_time and time.end_time are required!" };
  }

  const start = new Date(time.start_time);
  const end = new Date(time.end_time);

  if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime())) {
    return { valid: false, msg: "Invalid start_time or end_time date format!" };
  }

  if (start >= end) {
    return { valid: false, msg: "end_time must be after start_time!" };
  }

  return { valid: true, start, end };
};

const createMeetingSession = async (req, res) => {
  try {
    const { meeting, name, college_course_id, lecturer_id, students_id, time } =
      req.body;

    if (!meeting?.trim() || !name?.trim() || !lecturer_id) {
      return res.status(400).json({
        success: false,
        msg: "meeting, name, and lecturer_id are required!",
      });
    }

    if (!isValidObjectId(lecturer_id)) {
      return res.status(400).json({
        success: false,
        msg: "Invalid lecturer_id!",
      });
    }

    if (college_course_id && !isValidObjectId(college_course_id)) {
      return res.status(400).json({
        success: false,
        msg: "Invalid college_course_id!",
      });
    }

    if (!validateStudentIds(students_id)) {
      return res.status(400).json({
        success: false,
        msg: "students_id must be a non-empty array of valid Student IDs!",
      });
    }

    const timeCheck = validateMeetingTime(time);
    if (!timeCheck.valid) {
      return res.status(400).json({
        success: false,
        msg: timeCheck.msg,
      });
    }

    const newSession = await MeetingSession.create({
      meeting: meeting.trim(),
      name: name.trim(),
      college_course_id: college_course_id || undefined,
      lecturer_id,
      students_id,
      time: {
        start_time: timeCheck.start,
        end_time: timeCheck.end,
      },
    });

    const populatedSession = await MeetingSession.findById(newSession._id)
      .populate("college_course_id")
      .populate("lecturer_id")
      .populate("students_id", "-password")
      .lean();

    return res.status(201).json({
      success: true,
      msg: "Meeting session created successfully!",
      data: populatedSession,
    });
  } catch (error) {
    console.error("Create MeetingSession Error:", error);

    return res.status(500).json({
      success: false,
      msg: "Internal Server Error!",
    });
  }
};

const getAllMeetingSessions = async (req, res) => {
  try {
    const { college_course_id } = req.query;
    const filter = {};

    if (college_course_id) {
      if (!isValidObjectId(college_course_id)) {
        return res.status(400).json({
          success: false,
          msg: "Invalid college_course_id filter!",
        });
      }
      filter.college_course_id = college_course_id;
    }

    const sessions = await MeetingSession.find(filter)
      .populate("college_course_id")
      .populate("lecturer_id")
      .populate("students_id", "-password")
      .lean();

    return res.status(200).json({
      success: true,
      msg: "Meeting sessions retrieved successfully!",
      data: sessions,
    });
  } catch (error) {
    console.error("Get All MeetingSessions Error:", error);

    return res.status(500).json({
      success: false,
      msg: "Internal Server Error!",
    });
  }
};

const getMeetingSessionById = async (req, res) => {
  try {
    const { id } = req.params;

    if (!isValidObjectId(id)) {
      return res.status(400).json({
        success: false,
        msg: "Invalid Meeting Session ID!",
      });
    }

    const session = await MeetingSession.findById(id)
      .populate("college_course_id")
      .populate("lecturer_id")
      .populate("students_id", "-password")
      .lean();

    if (!session) {
      return res.status(404).json({
        success: false,
        msg: "Meeting session not found!",
      });
    }

    return res.status(200).json({
      success: true,
      msg: "Meeting session retrieved successfully!",
      data: session,
    });
  } catch (error) {
    console.error("Get MeetingSession By ID Error:", error);

    return res.status(500).json({
      success: false,
      msg: "Internal Server Error!",
    });
  }
};

const updateMeetingSession = async (req, res) => {
  try {
    const { id } = req.params;
    const { meeting, name, college_course_id, lecturer_id, students_id, time } =
      req.body;

    if (!isValidObjectId(id)) {
      return res.status(400).json({
        success: false,
        msg: "Invalid Meeting Session ID!",
      });
    }

    if (!meeting?.trim() || !name?.trim() || !lecturer_id) {
      return res.status(400).json({
        success: false,
        msg: "meeting, name, and lecturer_id are required!",
      });
    }

    if (!isValidObjectId(lecturer_id)) {
      return res.status(400).json({
        success: false,
        msg: "Invalid lecturer_id!",
      });
    }

    if (college_course_id && !isValidObjectId(college_course_id)) {
      return res.status(400).json({
        success: false,
        msg: "Invalid college_course_id!",
      });
    }

    if (!validateStudentIds(students_id)) {
      return res.status(400).json({
        success: false,
        msg: "students_id must be a non-empty array of valid Student IDs!",
      });
    }

    const timeCheck = validateMeetingTime(time);
    if (!timeCheck.valid) {
      return res.status(400).json({
        success: false,
        msg: timeCheck.msg,
      });
    }

    const updatedSession = await MeetingSession.findByIdAndUpdate(
      id,
      {
        meeting: meeting.trim(),
        name: name.trim(),
        college_course_id: college_course_id || undefined,
        lecturer_id,
        students_id,
        time: {
          start_time: timeCheck.start,
          end_time: timeCheck.end,
        },
      },
      { new: true, runValidators: true },
    )
      .populate("college_course_id")
      .populate("lecturer_id")
      .populate("students_id", "-password")
      .lean();

    if (!updatedSession) {
      return res.status(404).json({
        success: false,
        msg: "Meeting session not found!",
      });
    }

    return res.status(200).json({
      success: true,
      msg: "Meeting session updated successfully!",
      data: updatedSession,
    });
  } catch (error) {
    console.error("Update MeetingSession Error:", error);

    return res.status(500).json({
      success: false,
      msg: "Internal Server Error!",
    });
  }
};

const deleteMeetingSession = async (req, res) => {
  try {
    const { id } = req.params;

    if (!isValidObjectId(id)) {
      return res.status(400).json({
        success: false,
        msg: "Invalid Meeting Session ID!",
      });
    }

    const deletedSession = await MeetingSession.findByIdAndDelete(id);

    if (!deletedSession) {
      return res.status(404).json({
        success: false,
        msg: "Meeting session not found!",
      });
    }

    return res.status(200).json({
      success: true,
      msg: "Meeting session deleted successfully!",
    });
  } catch (error) {
    console.error("Delete MeetingSession Error:", error);

    return res.status(500).json({
      success: false,
      msg: "Internal Server Error!",
    });
  }
};

module.exports = {
  createMeetingSession,
  getAllMeetingSessions,
  getMeetingSessionById,
  updateMeetingSession,
  deleteMeetingSession,
};
