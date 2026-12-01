const mongoose = require("mongoose");

const MeetingSessionSchema = new mongoose.Schema({
  //   pertemuan ke-n
  meeting: {
    type: String,
    required: true,
  },

  //   Judul materi pertemuan
  name: {
    type: String,
    required: true,
  },

  college_course_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "CollegeCourse",
    required: false,
  },

  lecturer_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Lecturer",
    required: true,
  },

  students_id: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: "College",
      required: true,
    },
  ],

  time: {
    start_time: {
      type: Date,
      required: true,
    },
    end_time: {
      type: Date,
      required: true,
    },
  },
});

const MeetingSession = mongoose.model("MeetingSession", MeetingSessionSchema);

module.exports = { MeetingSession };
