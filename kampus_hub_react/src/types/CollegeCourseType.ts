export type FacultyItem = {
  _id: string;
  name: string;
  description?: string;
};

export type LecturerItem = {
  _id: string;
  name: string;
  nidn: string;
  email: string;
  faculty_id?: string | FacultyItem;
};

export type StudentItem = {
  _id: string;
  username: string;
  gender: string;
  address: string;
  faculty: string | FacultyItem;
  isActive?: boolean;
  nim: string;
};

export type CollegeCourseItem = {
  _id: string;
  name: string;
  code: string;
  sks: string;
  semester: string;
  faculty_id: string | FacultyItem;
  lecturer_id: string | LecturerItem;
  students_id: Array<string | StudentItem>;
};

export type CollegeCoursePayload = {
  name: string;
  code: string;
  sks: string;
  semester: string;
  faculty_id: string;
  lecturer_id: string;
  students_id: string[];
};

export type BackendApiResponse<T> = {
  success?: boolean;
  msg: string;
  data: T;
};
