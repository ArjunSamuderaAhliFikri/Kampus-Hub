import { useCallback, useEffect, useMemo, useState } from "react";
import { CollegeCourseService } from "../services/collegeCourse.service";
import type { CollegeCourseItem } from "../types/CollegeCourseType";
import { useMeetingSessionPresenter } from "./useMeetingSessionPresenter";

export function useCollegeCourseDetailPresenter(courseId?: string) {
  const courseService = useMemo(() => CollegeCourseService(), []);

  const [course, setCourse] = useState<CollegeCourseItem | null>(null);
  const [isCourseLoading, setIsCourseLoading] = useState<boolean>(true);
  const [courseError, setCourseError] = useState<string>("");

  const meetingPresenter = useMeetingSessionPresenter(courseId);

  const fetchCourseDetail = useCallback(async () => {
    if (!courseId) {
      setCourseError("ID mata kuliah tidak ditemukan.");
      setIsCourseLoading(false);
      return;
    }

    setIsCourseLoading(true);
    setCourseError("");
    try {
      const res = await courseService.getCollegeCourseById(courseId);
      setCourse(res?.data || null);
    } catch (error) {
      setCourseError(
        error instanceof Error
          ? error.message
          : "Gagal memuat detail mata kuliah.",
      );
    } finally {
      setIsCourseLoading(false);
    }
  }, [courseId, courseService]);

  useEffect(() => {
    if (!courseId) return;
    let active = true;

    courseService
      .getCollegeCourseById(courseId)
      .then((res) => {
        if (!active) return;
        setCourse(res?.data || null);
        setCourseError("");
      })
      .catch((error: unknown) => {
        if (!active) return;
        setCourseError(
          error instanceof Error
            ? error.message
            : "Gagal memuat detail mata kuliah.",
        );
      })
      .finally(() => {
        if (active) setIsCourseLoading(false);
      });

    return () => {
      active = false;
    };
  }, [courseId, courseService]);

  return {
    course,
    isCourseLoading,
    courseError,
    refreshCourseDetail: fetchCourseDetail,
    meetingPresenter,
  };
}
