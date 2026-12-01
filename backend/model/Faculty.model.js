const mongoose = require("mongoose");

const FacultySchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },

    description: {
      type: String,
      default: "",
    },

    colleges_id: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "College",
        required: true,
      },
    ],
  },
  {
    timestamps: true,
  },
);

const Faculty = mongoose.model("Faculty", FacultySchema);

module.exports = { Faculty };
