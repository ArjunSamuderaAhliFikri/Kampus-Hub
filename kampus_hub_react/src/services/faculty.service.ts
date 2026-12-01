import { ClientAPI } from "../../api/ApiClient";
import type {
  BackendApiResponse,
  FacultyItem,
} from "../types/CollegeCourseType";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:4000";

export function FacultyService() {
  const api = new ClientAPI(API_URL);

  return {
    getAllFaculties: () =>
      api.get<BackendApiResponse<FacultyItem[]>>("/faculty"),

    getFacultyById: (id: string) =>
      api.get<BackendApiResponse<FacultyItem>>(`/faculty/${id}`),
  };
}
