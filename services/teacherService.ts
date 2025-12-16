import { Teacher } from "@/types";

let teachers: Teacher[] = [];

export const getTeachers = async () => teachers;
export const addTeacher = async (t: Teacher) => teachers.push(t);
export const deleteTeacher = async (id: string) =>
  teachers = teachers.filter(t => t.id !== id);