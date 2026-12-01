const mongoose = require("mongoose");
const { Faculty } = require("../model/Faculty.model");

const isValidObjectId = (id) => {
  return mongoose.Types.ObjectId.isValid(id);
};

const validateCollegeIds = (ids) => {
  return ids.every((id) => isValidObjectId(id));
};

const createFaculty = async (req, res) => {
  try {
    const { name, description, colleges_id } = req.body;

    if (
      !name?.trim() ||
      !Array.isArray(colleges_id) ||
      colleges_id.length === 0
    ) {
      return res.status(400).json({
        success: false,
        msg: "Name and colleges_id are required!",
      });
    }

    if (!validateCollegeIds(colleges_id)) {
      return res.status(400).json({
        success: false,
        msg: "One or more College IDs are invalid!",
      });
    }

    const existingFaculty = await Faculty.findOne({
      name: name.trim(),
    });

    if (existingFaculty) {
      return res.status(409).json({
        success: false,
        msg: `Faculty ${name} already exists!`,
      });
    }

    const newFaculty = await Faculty.create({
      name: name.trim(),
      description,
      colleges_id,
    });

    return res.status(201).json({
      success: true,
      msg: "Faculty created successfully!",
      data: newFaculty,
    });
  } catch (error) {
    console.error("Create Faculty Error:", error);

    return res.status(500).json({
      success: false,
      msg: "Internal server error!",
    });
  }
};

const getFaculty = async (req, res) => {
  try {
    const faculties = await Faculty.find({}).populate("colleges_id").lean();

    return res.status(200).json({
      success: true,
      msg: "Faculties retrieved successfully!",
      data: faculties,
    });
  } catch (error) {
    console.error("Get Faculty Error:", error);

    return res.status(500).json({
      success: false,
      msg: "Internal server error!",
    });
  }
};

const getFacultyById = async (req, res) => {
  try {
    const { id } = req.params;

    if (!isValidObjectId(id)) {
      return res.status(400).json({
        success: false,
        msg: "Invalid Faculty ID!",
      });
    }

    const faculty = await Faculty.findById(id).populate("colleges_id").lean();

    if (!faculty) {
      return res.status(404).json({
        success: false,
        msg: "Faculty not found!",
      });
    }

    return res.status(200).json({
      success: true,
      msg: "Faculty retrieved successfully!",
      data: faculty,
    });
  } catch (error) {
    console.error("Get Faculty By ID Error:", error);

    return res.status(500).json({
      success: false,
      msg: "Internal server error!",
    });
  }
};

const editFaculty = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, description } = req.body;

    if (!isValidObjectId(id)) {
      return res.status(400).json({
        success: false,
        msg: "Invalid Faculty ID!",
      });
    }

    if (!name?.trim()) {
      return res.status(400).json({
        success: false,
        msg: "Name is required!",
      });
    }

    const updatedFaculty = await Faculty.findByIdAndUpdate(
      id,
      {
        name: name.trim(),
        description,
      },
      {
        new: true,
        runValidators: true,
      },
    );

    if (!updatedFaculty) {
      return res.status(404).json({
        success: false,
        msg: "Faculty not found!",
      });
    }

    return res.status(200).json({
      success: true,
      msg: "Faculty updated successfully!",
      data: updatedFaculty,
    });
  } catch (error) {
    console.error("Update Faculty Error:", error);

    return res.status(500).json({
      success: false,
      msg: "Internal server error!",
    });
  }
};

const deleteFaculty = async (req, res) => {
  try {
    const { id } = req.params;

    if (!isValidObjectId(id)) {
      return res.status(400).json({
        success: false,
        msg: "Invalid Faculty ID!",
      });
    }

    const deletedFaculty = await Faculty.findByIdAndDelete({ _id: id });

    if (!deletedFaculty) {
      return res.status(404).json({
        success: false,
        msg: "Faculty not found!",
      });
    }

    return res.status(200).json({
      success: true,
      msg: "Faculty deleted successfully!",
    });
  } catch (error) {
    console.error("Delete Faculty Error:", error);

    return res.status(500).json({
      success: false,
      msg: "Internal server error!",
    });
  }
};

module.exports = {
  createFaculty,
  getFaculty,
  getFacultyById,
  editFaculty,
  deleteFaculty,
};
