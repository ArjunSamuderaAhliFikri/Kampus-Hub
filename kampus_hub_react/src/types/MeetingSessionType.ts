import type {
  CollegeCourseItem,
  LecturerItem,
  StudentItem,
} from "./CollegeCourseType";

export type MeetingTimeRange = {
  start_time: string;
  end_time: string;
};

export type MeetingSessionItem = {
  _id: string;
  meeting: string;
  name: string;
  college_course_id?: string | CollegeCourseItem;
  lecturer_id: string | LecturerItem;
  students_id: Array<string | StudentItem>;
  time: MeetingTimeRange;
};

export type MeetingSessionPayload = {
  meeting: string;
  name: string;
  college_course_id?: string;
  lecturer_id: string;
  students_id: string[];
  time: MeetingTimeRange;
};
