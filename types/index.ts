// Student type
export interface Student {
  id: string;
  name: string;
  email: string;
  departmentId: string;
}

// Teacher type
export interface Teacher {
  id: string;
  name: string;
  email: string;
  departmentId: string;
}

// Department type
export interface Department {
  id: string;
  name: string;
}