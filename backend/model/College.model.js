const mongoose = require("mongoose");

const CollegeSchema = new mongoose.Schema({
  username: {
    type: String,
    required: true,
  },

  password: {
    type: String,
    required: true,
  },

  gender: {
    type: String,
    required: true,
  },

  address: {
    type: String,
    required: true,
  },

  faculty: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Faculty",
    required: true,
  },

  isActive: {
    type: Boolean,
    default: false,
  },

  nim: {
    type: String,
    required: true,
  },

  college_course_id: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: "CollegeCourse",
    },
  ],
});

const College = mongoose.model("College", CollegeSchema);

module.exports = { College };
