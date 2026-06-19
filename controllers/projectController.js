const Project = require("../models/projectModel");

const add = async (req, res, next) => {
  try {
    const project = await Project.create(req.body);

    const projectData = project.toObject();
    delete projectData._id;

    res.status(201).json({
      success: true,
      message: "Project added successfully.",
      data: {
        ...projectData,
        id: project._id
      }
    });
  } catch (error) {
    next(error);
  }
};

const getAll = async (req, res, next) => {
  try {
    const projects = await Project.find();

    res.status(200).json({
      success: true,
      message: "Projects list retrieved successfully.",
      data: projects.map(project => {
        const projectData = project.toObject();
        delete projectData._id;

        return {
          ...projectData,
          id: project._id
        };
      })
    });
  } catch (error) {
    next(error);
  }
};

const getById = async (req, res, next) => {
  try {
    const project = await Project.findById(req.params.id);

    const projectData = project.toObject();
    delete projectData._id;

    res.status(200).json({
      success: true,
      message: "Project retrieved successfully.",
      data: {
        ...projectData,
        id: project._id
      }
    });
  } catch (error) {
    next(error);
  }
};

const update = async (req, res, next) => {
  try {
    const project = await Project.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    res.status(200).json({
      success: true,
      message: "Project updated successfully.",
      data: project
    });
  } catch (error) {
    next(error);
  }
};

const remove = async (req, res, next) => {
  try {
    await Project.findByIdAndDelete(req.params.id);

    res.status(200).json({
      success: true,
      message: "Project deleted successfully."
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