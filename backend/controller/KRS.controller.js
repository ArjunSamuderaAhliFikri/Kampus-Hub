const mongoose = require("mongoose");
const { KRS } = require("../model/KRS.model");

const isValidObjectId = (id) => mongoose.Types.ObjectId.isValid(id);

const validateCourseIds = (ids) =>
  Array.isArray(ids) && ids.length > 0 && ids.every((id) => isValidObjectId(id));

const createKRS = async (req, res) => {
  try {
    const { college_id, college_name, college_course_id } = req.body;

    if (
      !college_id ||
      !college_name?.trim() ||
      !Array.isArray(college_course_id) ||
      college_course_id.length === 0
    ) {
      return res.status(400).json({
        success: false,
        msg: "college_id, college_name, and college_course_id are required!",
      });
    }

    if (!isValidObjectId(college_id)) {
      return res.status(400).json({
        success: false,
        msg: "Invalid college_id!",
      });
    }

    if (!validateCourseIds(college_course_id)) {
      return res.status(400).json({
        success: false,
        msg: "One or more College Course IDs are invalid!",
      });
    }

    const newKRS = await KRS.create({
      college_id,
      college_name: college_name.trim(),
      college_course_id,
    });

    const populatedKRS = await KRS.findById(newKRS._id)
      .populate("college_id", "-password")
      .populate("college_course_id")
      .lean();

    return res.status(201).json({
      success: true,
      msg: "KRS created successfully!",
      data: populatedKRS,
    });
  } catch (error) {
    console.error("Create KRS Error:", error);

    return res.status(500).json({
      success: false,
      msg: "Internal Server Error!",
    });
  }
};

const getAllKRS = async (req, res) => {
  try {
    const krsList = await KRS.find({})
      .populate("college_id", "-password")
      .populate("college_course_id")
      .lean();

    return res.status(200).json({
      success: true,
      msg: "KRS retrieved successfully!",
      data: krsList,
    });
  } catch (error) {
    console.error("Get All KRS Error:", error);

    return res.status(500).json({
      success: false,
      msg: "Internal Server Error!",
    });
  }
};

const getKRSById = async (req, res) => {
  try {
    const { id } = req.params;

    if (!isValidObjectId(id)) {
      return res.status(400).json({
        success: false,
        msg: "Invalid KRS ID!",
      });
    }

    const krs = await KRS.findById(id)
      .populate("college_id", "-password")
      .populate("college_course_id")
      .lean();

    if (!krs) {
      return res.status(404).json({
        success: false,
        msg: "KRS not found!",
      });
    }

    return res.status(200).json({
      success: true,
      msg: "KRS retrieved successfully!",
      data: krs,
    });
  } catch (error) {
    console.error("Get KRS By ID Error:", error);

    return res.status(500).json({
      success: false,
      msg: "Internal Server Error!",
    });
  }
};

const updateKRS = async (req, res) => {
  try {
    const { id } = req.params;
    const { college_id, college_name, college_course_id } = req.body;

    if (!isValidObjectId(id)) {
      return res.status(400).json({
        success: false,
        msg: "Invalid KRS ID!",
      });
    }

    if (
      !college_id ||
      !college_name?.trim() ||
      !Array.isArray(college_course_id) ||
      college_course_id.length === 0
    ) {
      return res.status(400).json({
        success: false,
        msg: "college_id, college_name, and college_course_id are required!",
      });
    }

    if (!isValidObjectId(college_id) || !validateCourseIds(college_course_id)) {
      return res.status(400).json({
        success: false,
        msg: "Invalid college_id or College Course IDs!",
      });
    }

    const updatedKRS = await KRS.findByIdAndUpdate(
      id,
      {
        college_id,
        college_name: college_name.trim(),
        college_course_id,
      },
      { new: true, runValidators: true },
    )
      .populate("college_id", "-password")
      .populate("college_course_id")
      .lean();

    if (!updatedKRS) {
      return res.status(404).json({
        success: false,
        msg: "KRS not found!",
      });
    }

    return res.status(200).json({
      success: true,
      msg: "KRS updated successfully!",
      data: updatedKRS,
    });
  } catch (error) {
    console.error("Update KRS Error:", error);

    return res.status(500).json({
      success: false,
      msg: "Internal Server Error!",
    });
  }
};

const deleteKRS = async (req, res) => {
  try {
    const { id } = req.params;

    if (!isValidObjectId(id)) {
      return res.status(400).json({
        success: false,
        msg: "Invalid KRS ID!",
      });
    }

    const deletedKRS = await KRS.findByIdAndDelete(id);

    if (!deletedKRS) {
      return res.status(404).json({
        success: false,
        msg: "KRS not found!",
      });
    }

    return res.status(200).json({
      success: true,
      msg: "KRS deleted successfully!",
    });
  } catch (error) {
    console.error("Delete KRS Error:", error);

    return res.status(500).json({
      success: false,
      msg: "Internal Server Error!",
    });
  }
};

module.exports = {
  createKRS,
  getAllKRS,
  getKRSById,
  updateKRS,
  deleteKRS,
};
