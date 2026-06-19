const User = require("../models/userModel");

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

module.exports = {
  add,
  getAll,
  getById,
  update,
  remove
};