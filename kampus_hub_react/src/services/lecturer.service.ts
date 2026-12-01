import { ClientAPI } from "../../api/ApiClient";
import type {
  BackendApiResponse,
  LecturerItem,
} from "../types/CollegeCourseType";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:4000";

export function LecturerService() {
  const api = new ClientAPI(API_URL);

  return {
    getAllLecturers: () =>
      api.get<BackendApiResponse<LecturerItem[]>>("/lecturer"),

    getLecturerById: (id: string) =>
      api.get<BackendApiResponse<LecturerItem>>(`/lecturer/${id}`),
  };
}
