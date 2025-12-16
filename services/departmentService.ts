import { Department } from "@/types";

let departments: Department[] = [
  { id: "1", name: "Computer Science" },
  { id: "2", name: "Mechanical" }
];

export const getDepartments = async () => departments;
export const addDepartment = async (d: Department) => departments.push(d);
export const deleteDepartment = async (id: string) =>
  departments = departments.filter(d => d.id !== id);