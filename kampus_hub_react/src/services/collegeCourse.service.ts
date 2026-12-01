import { ClientAPI } from "../../api/ApiClient";
import type {
  BackendApiResponse,
  CollegeCourseItem,
  CollegeCoursePayload,
} from "../types/CollegeCourseType";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:4000";

export function CollegeCourseService() {
  const api = new ClientAPI(API_URL);

  return {
    getAllCollegeCourses: () =>
      api.get<BackendApiResponse<CollegeCourseItem[]>>("/college-course"),

    getCollegeCourseById: (id: string) =>
      api.get<BackendApiResponse<CollegeCourseItem>>(`/college-course/${id}`),

    createCollegeCourse: (payload: CollegeCoursePayload) =>
      api.post<BackendApiResponse<CollegeCourseItem>>("/college-course", payload),

    updateCollegeCourse: (id: string, payload: CollegeCoursePayload) =>
      api.put<BackendApiResponse<CollegeCourseItem>>(
        `/college-course/${id}`,
        payload,
      ),

    deleteCollegeCourse: (id: string) =>
      api.delete<BackendApiResponse<null>>(`/college-course/${id}`),
  };
}
