const mongoose = require("mongoose");

const CollegeCourseSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },

  code: {
    type: String,
    required: true,
  },

  sks: {
    type: String,
    default: "1",
  },

  semester: {
    type: String,
    default: "1",
  },

  faculty_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Faculty",
    required: true,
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
      required: false,
    },
  ],
});

const CollegeCourse = mongoose.model("CollegeCourse", CollegeCourseSchema);

module.exports = { CollegeCourse };
