const Reference = require("../models/referenceModel");

const add = async (req, res, next) => {
  try {
    const reference = await Reference.create(req.body);

    const referenceData = reference.toObject();
    delete referenceData._id;

    res.status(201).json({
      success: true,
      message: "Reference added successfully.",
      data: {
        ...referenceData,
        id: reference._id
      }
    });
  } catch (error) {
    next(error);
  }
};

const getAll = async (req, res, next) => {
  try {
    const references = await Reference.find();

    res.status(200).json({
      success: true,
      message: "References list retrieved successfully.",
      data: references.map(reference => {
        const referenceData = reference.toObject();
        delete referenceData._id;

        return {
          ...referenceData,
          id: reference._id
        };
      })
    });
  } catch (error) {
    next(error);
  }
};

const getById = async (req, res, next) => {
  try {
    const reference = await Reference.findById(req.params.id);

    const referenceData = reference.toObject();
    delete referenceData._id;

    res.status(200).json({
      success: true,
      message: "Reference retrieved successfully.",
      data: {
        ...referenceData,
        id: reference._id
      }
    });
  } catch (error) {
    next(error);
  }
};

const update = async (req, res, next) => {
  try {
    const reference = await Reference.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    res.status(200).json({
      success: true,
      message: "Reference updated successfully.",
      data: reference
    });
  } catch (error) {
    next(error);
  }
};

const remove = async (req, res, next) => {
  try {
    await Reference.findByIdAndDelete(req.params.id);

    res.status(200).json({
      success: true,
      message: "Reference deleted successfully."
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