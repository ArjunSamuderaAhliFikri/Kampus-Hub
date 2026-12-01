const mongoose = require("mongoose");

const KRSSchema = new mongoose.Schema({
  college_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "College",
    required: true,
  },

  college_name: {
    type: String,
    required: true,
  },

  college_course_id: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: "CollegeCourse",
      required: true,
    },
  ],
  created_at: {
    type: Date,
    default: Date.now(),
  },
});

const KRS = mongoose.model("KRS", KRSSchema);

module.exports = { KRS };
