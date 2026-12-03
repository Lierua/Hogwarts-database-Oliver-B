import UpdateTeacherDto from "../../dtos/updateteacher.dto.js";
import HTTPError from "../../errorhandling/HTTPError.js";
import {
  getAllTeachers,
  getTeacherByID,
  createTeacher,
  updateTeacher,
  deleteTeacherFromDB,
} from "../repositories/teachersRepository.js";

const asyncHandler = (controller) => (req, res, next) => {
  Promise.resolve(controller(req, res, next)).catch(next);
};

export const getTeachers = asyncHandler(async (req, res) => {
  const teachers = await getAllTeachers();

  res.status(200).json(teachers);
});

export const getTeacher = asyncHandler(async (req, res) => {
  const teacher = await getTeacherByID(req.params.id);

  if (!teacher) {
    throw new HTTPError(404, "Teacher not found");
  }

  res.status(200).json(teacher);
});

export const postTeacher = asyncHandler(async (req, res) => {
  const { teacher_name, house } = req.body;

  if (!teacher_name || !house) {
    throw new HTTPError(400, "Teacher name and house are required");
  }

  const teacher = await createTeacher(teacher_name, house);

  res.status(201).json(teacher);
});

export const putTeacher = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const teacherData = req.body;

  const validatedTeacherData = UpdateTeacherDto.parse(teacherData);

  const teacher = await updateTeacher({
    id,
    ...validatedTeacherData,
  });

  if (!teacher) {
    throw new HTTPError(404, "Teacher not found");
  }

  res.status(200).json(teacher);
});

export const deleteTeacher = asyncHandler(async (req, res) => {
  const { id } = req.params;

  const teacher = await deleteTeacherFromDB(id);

  if (!teacher) {
    throw new HTTPError(404, "Teacher not found");
  }

  res.status(200).json(teacher);
});
