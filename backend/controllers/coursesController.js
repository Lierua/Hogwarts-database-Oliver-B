import HTTPError from "../../errorhandling/HTTPError.js";

import {
  getAllCourses,
  getCourseByID,
  createCourse,
  updateCourse,
  updateCourseTeacher,
  AddCourseStudents,
  deleteCourseFromDB,
} from "../repositories/coursesRepository.js";

// Helper to forward async errors to the central error handler
const asyncHandler = (controller) => (req, res, next) => {
  Promise.resolve(controller(req, res, next)).catch(next);
};

// GET ALL COURSES
export const getCourses = asyncHandler(async (req, res) => {
  const courses = await getAllCourses();

  res.status(200).json(courses);
});

// GET COURSE BY ID
export const getCourse = asyncHandler(async (req, res) => {
  const course = await getCourseByID(req.params.id);

  if (!course) {
    throw new HTTPError(404, "Course not found");
  }

  res.status(200).json(course);
});

// CREATE COURSE
export const postCourse = asyncHandler(async (req, res) => {
  const { course, teacher } = req.body;

  if (!course) {
    throw new HTTPError(400, "Course name is required");
  }

  const courses = await createCourse(course, teacher);

  res.status(201).json(courses);
});

// UPDATE COURSE
export const putCourse = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const { course } = req.body;

  if (!course) {
    throw new HTTPError(400, "Course name is required");
  }

  const courses = await updateCourse(id, course);

  if (!courses) {
    throw new HTTPError(404, "Course not found");
  }

  res.status(200).json(courses);
});

// UPDATE COURSE TEACHER
export const putCourseTeacher = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const { teacher } = req.body;

  if (teacher === undefined || teacher === null) {
    throw new HTTPError(400, "Teacher ID is required");
  }

  const courses = await updateCourseTeacher(id, teacher);

  if (!courses) {
    throw new HTTPError(404, "Course not found");
  }

  res.status(200).json(courses);
});

// ADD STUDENT TO COURSE
export const addstudent = asyncHandler(async (req, res) => {
  const { course_fk, student_fk } = req.body;

  if (!course_fk || !student_fk) {
    throw new HTTPError(400, "Both course_fk and student_fk are required");
  }

  const result = await AddCourseStudents(course_fk, student_fk);

  res.status(201).json(result);
});

// DELETE COURSE
export const deleteCourse = asyncHandler(async (req, res) => {
  const { id } = req.params;

  const courses = await deleteCourseFromDB(id);

  if (!courses) {
    throw new HTTPError(404, "Course not found");
  }

  res.status(200).json(courses);
});
