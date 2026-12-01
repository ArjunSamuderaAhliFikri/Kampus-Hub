import { ClientAPI } from "../../api/ApiClient";
import type { BackendApiResponse } from "../types/CollegeCourseType";
import type {
  MeetingSessionItem,
  MeetingSessionPayload,
} from "../types/MeetingSessionType";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:4000";

export function MeetingSessionService() {
  const api = new ClientAPI(API_URL);

  return {
    getAllMeetingSessions: (collegeCourseId?: string) => {
      const query = collegeCourseId
        ? `?college_course_id=${encodeURIComponent(collegeCourseId)}`
        : "";
      return api.get<BackendApiResponse<MeetingSessionItem[]>>(
        `/meeting-session${query}`,
      );
    },

    getMeetingSessionById: (id: string) =>
      api.get<BackendApiResponse<MeetingSessionItem>>(`/meeting-session/${id}`),

    createMeetingSession: (payload: MeetingSessionPayload) =>
      api.post<BackendApiResponse<MeetingSessionItem>>(
        "/meeting-session",
        payload,
      ),

    updateMeetingSession: (id: string, payload: MeetingSessionPayload) =>
      api.put<BackendApiResponse<MeetingSessionItem>>(
        `/meeting-session/${id}`,
        payload,
      ),

    deleteMeetingSession: (id: string) =>
      api.delete<BackendApiResponse<null>>(`/meeting-session/${id}`),
  };
}
