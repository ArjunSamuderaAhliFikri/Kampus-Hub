const mongoose = require("mongoose");
const { Admin } = require("../model/Admin.model");

const isValidObjectId = (id) => mongoose.Types.ObjectId.isValid(id);

const createAdmin = async (req, res) => {
  try {
    const { username, password, gender, address } = req.body;

    if (
      !username?.trim() ||
      !password?.trim() ||
      !gender?.trim() ||
      !address?.trim()
    ) {
      return res.status(400).json({
        success: false,
        msg: "username, password, gender, and address are required!",
      });
    }

    const existingAdmin = await Admin.findOne({ username: username.trim() });
    if (existingAdmin) {
      return res.status(409).json({
        success: false,
        msg: "Username already exists!",
      });
    }

    const newAdmin = await Admin.create({
      username: username.trim(),
      password: password.trim(),
      gender: gender.trim(),
      address: address.trim(),
    });

    const adminData = await Admin.findById(newAdmin._id)
      .select("-password")
      .lean();

    return res.status(201).json({
      success: true,
      msg: "Admin created successfully!",
      data: adminData,
    });
  } catch (error) {
    console.error("Create Admin Error:", error);

    return res.status(500).json({
      success: false,
      msg: "Internal Server Error!",
    });
  }
};

const getAllAdmins = async (req, res) => {
  try {
    const admins = await Admin.find({}).select("-password").lean();

    return res.status(200).json({
      success: true,
      msg: "Admins retrieved successfully!",
      data: admins,
    });
  } catch (error) {
    console.error("Get All Admins Error:", error);

    return res.status(500).json({
      success: false,
      msg: "Internal Server Error!",
    });
  }
};

const getAdminById = async (req, res) => {
  try {
    const { id } = req.params;

    if (!isValidObjectId(id)) {
      return res.status(400).json({
        success: false,
        msg: "Invalid Admin ID!",
      });
    }

    const admin = await Admin.findById(id).select("-password").lean();

    if (!admin) {
      return res.status(404).json({
        success: false,
        msg: "Admin not found!",
      });
    }

    return res.status(200).json({
      success: true,
      msg: "Admin retrieved successfully!",
      data: admin,
    });
  } catch (error) {
    console.error("Get Admin By ID Error:", error);

    return res.status(500).json({
      success: false,
      msg: "Internal Server Error!",
    });
  }
};

const updateAdmin = async (req, res) => {
  try {
    const { id } = req.params;
    const { username, password, gender, address } = req.body;

    if (!isValidObjectId(id)) {
      return res.status(400).json({
        success: false,
        msg: "Invalid Admin ID!",
      });
    }

    if (!username?.trim() || !gender?.trim() || !address?.trim()) {
      return res.status(400).json({
        success: false,
        msg: "username, gender, and address are required!",
      });
    }

    const duplicateAdmin = await Admin.findOne({
      username: username.trim(),
      _id: { $ne: id },
    });

    if (duplicateAdmin) {
      return res.status(409).json({
        success: false,
        msg: "Username already exists!",
      });
    }

    const updatePayload = {
      username: username.trim(),
      gender: gender.trim(),
      address: address.trim(),
    };

    if (password?.trim()) {
      updatePayload.password = password.trim();
    }

    const updatedAdmin = await Admin.findByIdAndUpdate(id, updatePayload, {
      new: true,
      runValidators: true,
    })
      .select("-password")
      .lean();

    if (!updatedAdmin) {
      return res.status(404).json({
        success: false,
        msg: "Admin not found!",
      });
    }

    return res.status(200).json({
      success: true,
      msg: "Admin updated successfully!",
      data: updatedAdmin,
    });
  } catch (error) {
    console.error("Update Admin Error:", error);

    return res.status(500).json({
      success: false,
      msg: "Internal Server Error!",
    });
  }
};

const deleteAdmin = async (req, res) => {
  try {
    const { id } = req.params;

    if (!isValidObjectId(id)) {
      return res.status(400).json({
        success: false,
        msg: "Invalid Admin ID!",
      });
    }

    const deletedAdmin = await Admin.findByIdAndDelete(id);

    if (!deletedAdmin) {
      return res.status(404).json({
        success: false,
        msg: "Admin not found!",
      });
    }

    return res.status(200).json({
      success: true,
      msg: "Admin deleted successfully!",
    });
  } catch (error) {
    console.error("Delete Admin Error:", error);

    return res.status(500).json({
      success: false,
      msg: "Internal Server Error!",
    });
  }
};

module.exports = {
  createAdmin,
  getAllAdmins,
  getAdminById,
  updateAdmin,
  deleteAdmin,
};
