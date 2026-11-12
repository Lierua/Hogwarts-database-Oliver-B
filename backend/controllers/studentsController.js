import HTTPError from "../../errorhandling/HTTPError.js";

import {
  getAllStudents,
  getStudentByID,
  createStudent,
  updateStudent,
  deleteStudentFromDB,
} from "../repositories/studentsRepository.js";

// Helper to forward async errors to the central error handler
const asyncHandler = (controller) => (req, res, next) => {
  Promise.resolve(controller(req, res, next)).catch(next);
};

// GET ALL STUDENTS
export const getStudents = asyncHandler(async (req, res) => {
  const students = await getAllStudents();

  res.status(200).json(students);
});

// GET STUDENT BY ID
export const getStudent = asyncHandler(async (req, res) => {
  const student = await getStudentByID(req.params.id);

  if (!student) {
    throw new HTTPError(404, "Student not found");
  }

  res.status(200).json(student);
});

// CREATE STUDENT
export const postStudent = asyncHandler(async (req, res) => {
  const { student_name, house, starting_year } = req.body;

  if (!student_name || !house || !starting_year) {
    throw new HTTPError(
      400,
      "Student name, house and starting year are required",
    );
  }

  const student = await createStudent(student_name, house, starting_year);

  res.status(201).json(student);
});

// UPDATE STUDENT
export const putStudent = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const { student_name, house, starting_year } = req.body;

  if (!student_name || !house || !starting_year) {
    throw new HTTPError(
      400,
      "Student name, house and starting year are required",
    );
  }

  const student = await updateStudent(id, student_name, house, starting_year);

  if (!student) {
    throw new HTTPError(404, "Student not found");
  }

  res.status(200).json(student);
});

// DELETE STUDENT
export const deleteStudent = asyncHandler(async (req, res) => {
  const { id } = req.params;

  const student = await deleteStudentFromDB(id);

  if (!student) {
    throw new HTTPError(404, "Student not found");
  }

  res.status(200).json(student);
});
