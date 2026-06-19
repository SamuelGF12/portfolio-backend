const Service = require("../models/serviceModel");

const add = async (req, res, next) => {
  try {
    const service = await Service.create(req.body);

    const serviceData = service.toObject();
    delete serviceData._id;

    res.status(201).json({
      success: true,
      message: "Service added successfully.",
      data: {
        ...serviceData,
        id: service._id
      }
    });
  } catch (error) {
    next(error);
  }
};

const getAll = async (req, res, next) => {
  try {
    const services = await Service.find();

    res.status(200).json({
      success: true,
      message: "Services list retrieved successfully.",
      data: services.map(service => {
        const serviceData = service.toObject();
        delete serviceData._id;

        return {
          ...serviceData,
          id: service._id
        };
      })
    });
  } catch (error) {
    next(error);
  }
};

const getById = async (req, res, next) => {
  try {
    const service = await Service.findById(req.params.id);

    const serviceData = service.toObject();
    delete serviceData._id;

    res.status(200).json({
      success: true,
      message: "Service retrieved successfully.",
      data: {
        ...serviceData,
        id: service._id
      }
    });
  } catch (error) {
    next(error);
  }
};

const update = async (req, res, next) => {
  try {
    const service = await Service.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    res.status(200).json({
      success: true,
      message: "Service updated successfully.",
      data: service
    });
  } catch (error) {
    next(error);
  }
};

const remove = async (req, res, next) => {
  try {
    await Service.findByIdAndDelete(req.params.id);

    res.status(200).json({
      success: true,
      message: "Service deleted successfully."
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