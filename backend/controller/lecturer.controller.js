const mongoose = require("mongoose");
const { Lecturer } = require("../model/Lecturer.model");

const isValidObjectId = (id) => mongoose.Types.ObjectId.isValid(id);

const createLecturer = async (req, res) => {
  try {
    const { name, nidn, email, faculty_id } = req.body;

    if (!name?.trim() || !nidn?.trim() || !email?.trim() || !faculty_id) {
      return res
        .status(400)
        .json({ success: false, msg: "Field lecturer must be required!" });
    }

    if (!isValidObjectId(faculty_id)) {
      return res
        .status(400)
        .json({ success: false, msg: "Invalid Faculty ID!" });
    }

    const isLecturerExist = await Lecturer.findOne({
      $or: [{ nidn: nidn.trim() }, { email: email.trim().toLowerCase() }],
    });

    if (isLecturerExist) {
      return res
        .status(409)
        .json({ success: false, msg: "Lecturer is already exist!" });
    }

    const createLect = await Lecturer.create({
      name: name.trim(),
      nidn: nidn.trim(),
      email: email.trim().toLowerCase(),
      faculty_id,
    });

    if (!createLect) {
      return res
        .status(400)
        .json({ success: false, msg: "Failed to create lecturer account!" });
    }

    return res.status(201).json({
      success: true,
      msg: "Lecturer created successfully!",
      data: createLect,
    });
  } catch (error) {
    console.error("Error message from create Lecturer : ", error);

    return res
      .status(500)
      .json({ success: false, msg: "Internal Server Error!" });
  }
};

const getLecturers = async (req, res) => {
  try {
    const getAllLecturer = await Lecturer.find({})
      .populate("faculty_id")
      .lean();

    return res.status(200).json({
      success: true,
      msg: "Successfully to get all lecturer user!",
      data: getAllLecturer,
    });
  } catch (error) {
    console.error("Error from getLecturers : ", error);

    return res
      .status(500)
      .json({ success: false, msg: "Internal Server Error!" });
  }
};

const getLecturerById = async (req, res) => {
  try {
    const { id } = req.params;

    if (!isValidObjectId(id)) {
      return res
        .status(400)
        .json({ success: false, msg: "Invalid lecturer ID!" });
    }

    const lecturer = await Lecturer.findById(id).populate("faculty_id").lean();

    if (!lecturer) {
      return res
        .status(404)
        .json({ success: false, msg: "Lecturer not found!" });
    }

    return res.status(200).json({
      success: true,
      msg: "Successfully to get lecturer!",
      data: lecturer,
    });
  } catch (error) {
    console.error("Error from getLecturerById : ", error);

    return res
      .status(500)
      .json({ success: false, msg: "Internal Server Error!" });
  }
};

const editLecturer = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, nidn, email, faculty_id } = req.body;

    if (!isValidObjectId(id)) {
      return res
        .status(400)
        .json({ success: false, msg: "Invalid lecturer ID!" });
    }

    if (faculty_id && !isValidObjectId(faculty_id)) {
      return res
        .status(400)
        .json({ success: false, msg: "Invalid Faculty ID!" });
    }

    const editLect = await Lecturer.findOneAndUpdate(
      { _id: id },
      { name, nidn, email, faculty_id },
      { new: true, runValidators: true },
    )
      .populate("faculty_id")
      .lean();

    if (!editLect) {
      return res
        .status(404)
        .json({ success: false, msg: "Lecturer not found!" });
    }

    return res.status(200).json({
      success: true,
      msg: "Successfully to edit lecturer account!",
      data: editLect,
    });
  } catch (error) {
    console.error("Error from editLecturer controller : ", error);

    return res
      .status(500)
      .json({ success: false, msg: "Internal Server Error!" });
  }
};

const deleteLecturer = async (req, res) => {
  try {
    const { id } = req.params;

    if (!isValidObjectId(id)) {
      return res
        .status(400)
        .json({ success: false, msg: "Invalid lecturer ID" });
    }

    const deleteLect = await Lecturer.findOneAndDelete({ _id: id });

    if (!deleteLect) {
      return res
        .status(404)
        .json({ success: false, msg: "Lecturer not found!" });
    }

    return res.status(200).json({
      success: true,
      msg: "Successfully to deleted lecturer account!",
    });
  } catch (error) {
    console.error("Error from deleteLecturer : ", error);

    return res
      .status(500)
      .json({ success: false, msg: "Internal Server Error!" });
  }
};

module.exports = {
  createLecturer,
  getLecturers,
  getLecturerById,
  editLecturer,
  deleteLecturer,
};
