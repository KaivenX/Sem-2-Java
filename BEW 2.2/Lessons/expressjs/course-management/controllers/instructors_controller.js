const Instructor = require("../model/Instructor");

exports.createInstructor = async (req, res) => {
  const newInstructor = new Instructor(req.body);
  await newInstructor.save();
  res.json(newInstructor);
};

exports.updateInstructor = async (req, res) => {
  const instructorId = req.params.id;
  const instructor = await Instructor.findById(instructorId);

  const { name, qualification, profile, coursesTaught } = req.body;

  if (name !== undefined) instructor.name = name;
  if (qualification !== undefined) instructor.qualification = qualification;
  if (profile !== undefined) instructor.profile = profile;
  if (coursesTaught !== undefined) instructor.courseTaught = coursesTaught;

  await instructor.save();
  res.json(instructor);
};

exports.deleteInstructor = async (req, res) => {
  const instructorId = req.params.id;
  const deletedInstructor = await Instructor.findByIdAndDelete(instructorId);
  const remainingInstructors = await Instructor.find();
  const response = {
    message: "Instructor deleted",
    deleteInstructor: deletedInstructor,
    remainingInstructors: remainingInstructors,
  };
  res.json(response);
};

exports.getInstructors = async (req, res) => {
  res.json(await Instructor.find());
};

exports.getInstructorById = async (req, res) => {
  res.json(await Instructor.findById(req.params.id));
};
