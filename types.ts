export type TeacherType = {
  id: number;
  name: string;
  subject: string;
  email: string;
  yearsOfExperience: number;
};

export type StudentType = {
  id: number;
  name: string;
  age: number;
  grade: number;
  teacherId: number;
};

export type SchoolData = {
  teachers: TeacherType[];
  students: StudentType[];
};