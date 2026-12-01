const mongoose = require("mongoose");
const { CollegeCourse } = require("../model/CollegeCourse.model");

const isValidObjectId = (id) => mongoose.Types.ObjectId.isValid(id);

const createCollegeCourse = async (req, res) => {
  try {
    const { name, code, sks, semester, faculty_id, lecturer_id, students_id } =
      req.body;

    if (!name?.trim() || !code?.trim() || !faculty_id || !lecturer_id) {
      return res
        .status(400)
        .json({ success: false, msg: "Field must be filled!" });
    }

    if (!isValidObjectId(faculty_id) || !isValidObjectId(lecturer_id)) {
      return res.status(400).json({
        success: false,
        msg: "Invalid faculty_id or lecturer_id!",
      });
    }

    if (
      students_id !== undefined &&
      (!Array.isArray(students_id) ||
        !students_id.every((studentId) => isValidObjectId(studentId)))
    ) {
      return res.status(400).json({
        success: false,
        msg: "One or more Student IDs are invalid!",
      });
    }

    const createCollegeCours = await CollegeCourse.create({
      name: name.trim(),
      code: code.trim(),
      sks,
      semester,
      faculty_id,
      lecturer_id,
      students_id: students_id || [],
    });

    if (!createCollegeCours) {
      return res
        .status(400)
        .json({ success: false, msg: "Failed to create College Course!" });
    }

    const populatedCourse = await CollegeCourse.findById(createCollegeCours._id)
      .populate("faculty_id")
      .populate("lecturer_id")
      .populate("students_id", "-password")
      .lean();

    return res.status(201).json({
      success: true,
      msg: "College Course Created Successfully!",
      data: populatedCourse,
    });
  } catch (error) {
    console.error("Error from CreateCollegeCourse : ", error);

    return res
      .status(500)
      .json({ success: false, msg: "Internal Server Error" });
  }
};

const getAllCollegeCourse = async (req, res) => {
  try {
    const collegeCourse = await CollegeCourse.find({})
      .populate("faculty_id")
      .populate("lecturer_id")
      .populate("students_id", "-password")
      .lean();

    return res.status(200).json({
      success: true,
      msg: "College Course Found Successfully!",
      data: collegeCourse,
    });
  } catch (error) {
    console.error(error);

    return res
      .status(500)
      .json({ success: false, msg: "Internal Server Error!" });
  }
};

const getCollegeCourseById = async (req, res) => {
  try {
    const { id } = req.params;

    if (!isValidObjectId(id)) {
      return res
        .status(400)
        .json({ success: false, msg: "Invalid College Course ID!" });
    }

    const collegeCourse = await CollegeCourse.findById(id)
      .populate("faculty_id")
      .populate("lecturer_id")
      .populate("students_id", "-password")
      .lean();

    if (!collegeCourse) {
      return res
        .status(404)
        .json({ success: false, msg: "College Course not found!" });
    }

    return res.status(200).json({
      success: true,
      msg: "College Course Found Successfully!",
      data: collegeCourse,
    });
  } catch (error) {
    console.error("Error from getCollegeCourseById : ", error);

    return res
      .status(500)
      .json({ success: false, msg: "Internal Server Error!" });
  }
};

const editCollegeCourse = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, code, sks, semester, faculty_id, lecturer_id, students_id } =
      req.body;

    if (!isValidObjectId(id)) {
      return res
        .status(400)
        .json({ success: false, msg: "Invalid College Course ID!" });
    }

    if (!name?.trim() || !code?.trim() || !faculty_id || !lecturer_id) {
      return res
        .status(400)
        .json({ success: false, msg: "Field must be filled!" });
    }

    if (!isValidObjectId(faculty_id) || !isValidObjectId(lecturer_id)) {
      return res.status(400).json({
        success: false,
        msg: "Invalid faculty_id or lecturer_id!",
      });
    }

    if (
      students_id !== undefined &&
      (!Array.isArray(students_id) ||
        !students_id.every((studentId) => isValidObjectId(studentId)))
    ) {
      return res.status(400).json({
        success: false,
        msg: "One or more Student IDs are invalid!",
      });
    }

    const updatePayload = {
      name: name.trim(),
      code: code.trim(),
      sks,
      semester,
      faculty_id,
      lecturer_id,
    };

    if (students_id !== undefined) {
      updatePayload.students_id = students_id;
    }

    const updateCollegeCourse = await CollegeCourse.findOneAndUpdate(
      { _id: id },
      updatePayload,
      { new: true, runValidators: true },
    )
      .populate("faculty_id")
      .populate("lecturer_id")
      .populate("students_id", "-password")
      .lean();

    if (!updateCollegeCourse) {
      return res
        .status(404)
        .json({ success: false, msg: "College Course not found!" });
    }

    return res.status(200).json({
      success: true,
      msg: "Successfully to edit College Course!",
      data: updateCollegeCourse,
    });
  } catch (error) {
    console.error(error);

    return res
      .status(500)
      .json({ success: false, msg: "Internal Server Error!" });
  }
};

const deleteCollegeCourse = async (req, res) => {
  try {
    const { id } = req.params;

    if (!isValidObjectId(id)) {
      return res
        .status(400)
        .json({ success: false, msg: "Invalid College Course ID!" });
    }

    const deleteCollegeCours = await CollegeCourse.findOneAndDelete({
      _id: id,
    });

    if (!deleteCollegeCours) {
      return res
        .status(404)
        .json({ success: false, msg: "College Course not found!" });
    }

    return res.status(200).json({
      success: true,
      msg: "College Course Deleted Successfully!",
    });
  } catch (error) {
    console.error(error);

    return res
      .status(500)
      .json({ success: false, msg: "Internal Server Error!" });
  }
};

module.exports = {
  createCollegeCourse,
  getAllCollegeCourse,
  getCollegeCourseById,
  editCollegeCourse,
  deleteCollegeCourse,
};
