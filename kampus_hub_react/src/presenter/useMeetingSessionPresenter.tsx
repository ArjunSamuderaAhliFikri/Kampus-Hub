import { useCallback, useEffect, useMemo, useState } from "react";
import { useSearchAnythingContext } from "../context/useSearchAnythingContext";
import { CollegeService } from "../services/college.service";
import { CollegeCourseService } from "../services/collegeCourse.service";
import { LecturerService } from "../services/lecturer.service";
import { MeetingSessionService } from "../services/meetingSession.service";
import type {
  CollegeCourseItem,
  LecturerItem,
  StudentItem,
} from "../types/CollegeCourseType";
import type {
  MeetingSessionItem,
  MeetingSessionPayload,
} from "../types/MeetingSessionType";

export type MeetingFormState = {
  meeting: string;
  name: string;
  college_course_id: string;
  lecturer_id: string;
  students_id: string[];
  start_time: string;
  end_time: string;
};

const extractId = (val: string | { _id: string } | undefined | null): string => {
  if (!val) return "";
  return typeof val === "string" ? val : val._id;
};

const toDateTimeLocal = (isoDate?: string): string => {
  if (!isoDate) return "";
  const date = new Date(isoDate);
  if (Number.isNaN(date.getTime())) return "";
  const offset = date.getTimezoneOffset();
  const local = new Date(date.getTime() - offset * 60_000);
  return local.toISOString().slice(0, 16);
};

export function useMeetingSessionPresenter(fixedCourseId?: string) {
  const sessionService = useMemo(() => MeetingSessionService(), []);
  const courseService = useMemo(() => CollegeCourseService(), []);
  const lecturerService = useMemo(() => LecturerService(), []);
  const collegeService = useMemo(() => CollegeService(), []);

  const { searchValue, setSearchValue } = useSearchAnythingContext();

  const [sessions, setSessions] = useState<MeetingSessionItem[]>([]);
  const [courses, setCourses] = useState<CollegeCourseItem[]>([]);
  const [lecturers, setLecturers] = useState<LecturerItem[]>([]);
  const [students, setStudents] = useState<StudentItem[]>([]);

  const [selectedCourseFilter, setSelectedCourseFilter] = useState<string>(
    fixedCourseId || "",
  );

  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [isDeleting, setIsDeleting] = useState<boolean>(false);

  const [errorMessage, setErrorMessage] = useState<string>("");
  const [successMessage, setSuccessMessage] = useState<string>("");

  const [isFormModalOpen, setIsFormModalOpen] = useState<boolean>(false);
  const [editingSession, setEditingSession] =
    useState<MeetingSessionItem | null>(null);
  const [detailSession, setDetailSession] =
    useState<MeetingSessionItem | null>(null);
  const [deletingSession, setDeletingSession] =
    useState<MeetingSessionItem | null>(null);

  const getInitialForm = useCallback(
    (): MeetingFormState => ({
      meeting: "",
      name: "",
      college_course_id: fixedCourseId || "",
      lecturer_id: "",
      students_id: [],
      start_time: "",
      end_time: "",
    }),
    [fixedCourseId],
  );

  const [formState, setFormState] = useState<MeetingFormState>(getInitialForm);

  const fetchAllData = useCallback(async () => {
    setIsLoading(true);
    setErrorMessage("");
    try {
      const activeCourseFilter = fixedCourseId || selectedCourseFilter || undefined;
      const [sessionRes, courseRes, lecturerRes, collegeRes] = await Promise.all([
        sessionService.getAllMeetingSessions(activeCourseFilter),
        courseService.getAllCollegeCourses(),
        lecturerService.getAllLecturers(),
        collegeService.getCollege(),
      ]);

      setSessions(Array.isArray(sessionRes?.data) ? sessionRes.data : []);
      setCourses(Array.isArray(courseRes?.data) ? courseRes.data : []);
      setLecturers(Array.isArray(lecturerRes?.data) ? lecturerRes.data : []);
      setStudents(
        Array.isArray(collegeRes?.data)
          ? (collegeRes.data as unknown as StudentItem[])
          : [],
      );
    } catch (error) {
      setErrorMessage(
        error instanceof Error
          ? error.message
          : "Gagal memuat data pertemuan.",
      );
    } finally {
      setIsLoading(false);
    }
  }, [
    fixedCourseId,
    selectedCourseFilter,
    sessionService,
    courseService,
    lecturerService,
    collegeService,
  ]);

  useEffect(() => {
    let active = true;
    const activeCourseFilter = fixedCourseId || selectedCourseFilter || undefined;

    Promise.all([
      sessionService.getAllMeetingSessions(activeCourseFilter),
      courseService.getAllCollegeCourses(),
      lecturerService.getAllLecturers(),
      collegeService.getCollege(),
    ])
      .then(([sessionRes, courseRes, lecturerRes, collegeRes]) => {
        if (!active) return;
        setSessions(Array.isArray(sessionRes?.data) ? sessionRes.data : []);
        setCourses(Array.isArray(courseRes?.data) ? courseRes.data : []);
        setLecturers(Array.isArray(lecturerRes?.data) ? lecturerRes.data : []);
        setStudents(
          Array.isArray(collegeRes?.data)
            ? (collegeRes.data as unknown as StudentItem[])
            : [],
        );
        setErrorMessage("");
      })
      .catch((error: unknown) => {
        if (!active) return;
        setErrorMessage(
          error instanceof Error
            ? error.message
            : "Gagal memuat data pertemuan.",
        );
      })
      .finally(() => {
        if (active) setIsLoading(false);
      });

    return () => {
      active = false;
    };
  }, [
    fixedCourseId,
    selectedCourseFilter,
    sessionService,
    courseService,
    lecturerService,
    collegeService,
  ]);

  const filteredSessions = useMemo(() => {
    const query = searchValue.toLowerCase().trim();
    if (!query) return sessions;

    return sessions.filter((session) => {
      const lecturerName =
        typeof session.lecturer_id === "object" ? session.lecturer_id.name : "";
      const courseName =
        typeof session.college_course_id === "object" && session.college_course_id
          ? session.college_course_id.name
          : "";

      return (
        session.meeting.toLowerCase().includes(query) ||
        session.name.toLowerCase().includes(query) ||
        lecturerName.toLowerCase().includes(query) ||
        courseName.toLowerCase().includes(query)
      );
    });
  }, [sessions, searchValue]);

  const openCreateModal = () => {
    setEditingSession(null);
    setFormState(getInitialForm());
    setErrorMessage("");
    setSuccessMessage("");
    setIsFormModalOpen(true);
  };

  const openEditModal = (session: MeetingSessionItem) => {
    setEditingSession(session);
    setFormState({
      meeting: session.meeting || "",
      name: session.name || "",
      college_course_id:
        fixedCourseId || extractId(session.college_course_id) || "",
      lecturer_id: extractId(session.lecturer_id),
      students_id: Array.isArray(session.students_id)
        ? session.students_id.map((s) => extractId(s)).filter(Boolean)
        : [],
      start_time: toDateTimeLocal(session.time?.start_time),
      end_time: toDateTimeLocal(session.time?.end_time),
    });
    setErrorMessage("");
    setSuccessMessage("");
    setIsFormModalOpen(true);
  };

  const closeFormModal = () => {
    setIsFormModalOpen(false);
    setEditingSession(null);
    setFormState(getInitialForm());
  };

  const updateFormField = <K extends keyof MeetingFormState>(
    field: K,
    value: MeetingFormState[K],
  ) => {
    setFormState((prev) => ({ ...prev, [field]: value }));
  };

  const toggleStudentSelection = (studentId: string) => {
    setFormState((prev) => {
      const exists = prev.students_id.includes(studentId);
      return {
        ...prev,
        students_id: exists
          ? prev.students_id.filter((id) => id !== studentId)
          : [...prev.students_id, studentId],
      };
    });
  };

  const handleSubmitForm = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage("");
    setSuccessMessage("");

    if (
      !formState.meeting.trim() ||
      !formState.name.trim() ||
      !formState.lecturer_id ||
      !formState.start_time ||
      !formState.end_time
    ) {
      setErrorMessage(
        "Pertemuan ke-n, judul materi, dosen, waktu mulai, dan waktu selesai wajib diisi.",
      );
      return;
    }

    if (formState.students_id.length === 0) {
      setErrorMessage("Minimal pilih satu mahasiswa untuk pertemuan ini.");
      return;
    }

    const startDate = new Date(formState.start_time);
    const endDate = new Date(formState.end_time);
    if (startDate >= endDate) {
      setErrorMessage("Waktu selesai harus lebih besar dari waktu mulai.");
      return;
    }

    const payload: MeetingSessionPayload = {
      meeting: formState.meeting.trim(),
      name: formState.name.trim(),
      college_course_id: fixedCourseId || formState.college_course_id || undefined,
      lecturer_id: formState.lecturer_id,
      students_id: formState.students_id,
      time: {
        start_time: startDate.toISOString(),
        end_time: endDate.toISOString(),
      },
    };

    setIsSubmitting(true);
    try {
      if (editingSession) {
        const res = await sessionService.updateMeetingSession(
          editingSession._id,
          payload,
        );
        setSuccessMessage(res.msg || "Pertemuan berhasil diperbarui!");
      } else {
        const res = await sessionService.createMeetingSession(payload);
        setSuccessMessage(res.msg || "Pertemuan berhasil ditambahkan!");
      }
      closeFormModal();
      await fetchAllData();
    } catch (error) {
      setErrorMessage(
        error instanceof Error
          ? error.message
          : "Gagal menyimpan data pertemuan.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleConfirmDelete = async () => {
    if (!deletingSession) return;
    setIsDeleting(true);
    setErrorMessage("");
    setSuccessMessage("");
    try {
      const res = await sessionService.deleteMeetingSession(deletingSession._id);
      setSuccessMessage(res.msg || "Pertemuan berhasil dihapus!");
      setDeletingSession(null);
      await fetchAllData();
    } catch (error) {
      setErrorMessage(
        error instanceof Error
          ? error.message
          : "Gagal menghapus data pertemuan.",
      );
    } finally {
      setIsDeleting(false);
    }
  };

  return {
    sessions: filteredSessions,
    totalSessions: sessions.length,
    courses,
    lecturers,
    students,
    selectedCourseFilter,
    setSelectedCourseFilter,
    searchValue,
    setSearchValue,
    isLoading,
    isSubmitting,
    isDeleting,
    errorMessage,
    successMessage,
    setErrorMessage,
    setSuccessMessage,
    isFormModalOpen,
    editingSession,
    detailSession,
    setDetailSession,
    deletingSession,
    setDeletingSession,
    formState,
    openCreateModal,
    openEditModal,
    closeFormModal,
    updateFormField,
    toggleStudentSelection,
    handleSubmitForm,
    handleConfirmDelete,
    refreshData: fetchAllData,
  };
}
