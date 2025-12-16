import { Student } from "@/types";

let students: Student[] = [];

export const getStudents = async () => students;
export const addStudent = async (s: Student) => students.push(s);
export const deleteStudent = async (id: string) =>
  students = students.filter(s => s.id !== id);