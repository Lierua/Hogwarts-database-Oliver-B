import { z } from "zod";

const UpdateTeacherDto = z.object({
  teacher_name: z
    .string({ message: "A teacher_name must be included" })
    .trim()
    .min(5, { message: "Need a minimum of 5 characters" }),

  house: z
    .number()
    .int()
    .min(1, { message: "Must be between 1-4" })
    .max(4, { message: "Must be between 1-4" })
    .nullable(),
});

export default UpdateTeacherDto;
