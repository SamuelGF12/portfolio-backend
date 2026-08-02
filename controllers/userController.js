const User = require("../models/userModel");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");

const add = async (req, res, next) => {
  try {
    const user = await User.create(req.body);

    const userData = user.toObject();
    delete userData._id;

    res.status(201).json({
      success: true,
      message: "User added successfully.",
      data: {
        ...userData,
        id: user._id
      }
    });
  } catch (error) {
    next(error);
  }
};

const getAll = async (req, res, next) => {
  try {
    const users = await User.find();

    res.status(200).json({
      success: true,
      message: "Users list retrieved successfully.",
      data: users.map(user => {
        const userData = user.toObject();
        delete userData._id;

        return {
          ...userData,
          id: user._id
        };
      })
    });
  } catch (error) {
    next(error);
  }
};

const getById = async (req, res, next) => {
  try {
    const user = await User.findById(req.params.id);

    const userData = user.toObject();
    delete userData._id;

    res.status(200).json({
      success: true,
      message: "User retrieved successfully.",
      data: {
        ...userData,
        id: user._id
      }
    });
  } catch (error) {
    next(error);
  }
};

const update = async (req, res, next) => {
  try {
    const user = await User.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    res.status(200).json({
      success: true,
      message: "User updated successfully.",
      data: user
    });
  } catch (error) {
    next(error);
  }
};

const remove = async (req, res, next) => {
  try {
    await User.findByIdAndDelete(req.params.id);

    res.status(200).json({
      success: true,
      message: "User deleted successfully."
    });
  } catch (error) {
    next(error);
  }
};

const login = async (req, res, next) => {
  try {

    const { email, password } = req.body;
    const user = await User.findOne({ email });

    if (!user) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password."
      });
    }

    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password."
      });
    }

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
      expiresIn: "1d"
    });

    return res.status(200).json({
      success: true,
      message: "Login successful.",
      token,
      data: {
        id: user._id,
        firstname: user.firstname,
        lastname: user.lastname,
        email: user.email
      }
    });

  } catch (error) {
    next(error);
  }
};

module.exports = {
  add,
  getAll,
  getById,
  update,
  remove,
  login
};