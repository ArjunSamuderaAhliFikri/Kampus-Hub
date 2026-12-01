import { useCallback, useEffect, useMemo, useState } from "react";
import { useSearchAnythingContext } from "../context/useSearchAnythingContext";
import { CollegeService } from "../services/college.service";
import { CollegeCourseService } from "../services/collegeCourse.service";
import { FacultyService } from "../services/faculty.service";
import { LecturerService } from "../services/lecturer.service";
import type {
  CollegeCourseItem,
  CollegeCoursePayload,
  FacultyItem,
  LecturerItem,
  StudentItem,
} from "../types/CollegeCourseType";

export type CourseFormState = {
  name: string;
  code: string;
  sks: string;
  semester: string;
  faculty_id: string;
  lecturer_id: string;
  students_id: string[];
};

const INITIAL_FORM: CourseFormState = {
  name: "",
  code: "",
  sks: "2",
  semester: "1",
  faculty_id: "",
  lecturer_id: "",
  students_id: [],
};

const extractId = (val: string | { _id: string } | undefined | null): string => {
  if (!val) return "";
  return typeof val === "string" ? val : val._id;
};

export function useCollegeCoursePresenter() {
  const courseService = useMemo(() => CollegeCourseService(), []);
  const facultyService = useMemo(() => FacultyService(), []);
  const lecturerService = useMemo(() => LecturerService(), []);
  const collegeService = useMemo(() => CollegeService(), []);

  const { searchValue, setSearchValue } = useSearchAnythingContext();

  const [courses, setCourses] = useState<CollegeCourseItem[]>([]);
  const [faculties, setFaculties] = useState<FacultyItem[]>([]);
  const [lecturers, setLecturers] = useState<LecturerItem[]>([]);
  const [students, setStudents] = useState<StudentItem[]>([]);

  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [isDeleting, setIsDeleting] = useState<boolean>(false);

  const [errorMessage, setErrorMessage] = useState<string>("");
  const [successMessage, setSuccessMessage] = useState<string>("");

  const [isFormModalOpen, setIsFormModalOpen] = useState<boolean>(false);
  const [editingCourse, setEditingCourse] = useState<CollegeCourseItem | null>(
    null,
  );
  const [detailCourse, setDetailCourse] = useState<CollegeCourseItem | null>(
    null,
  );
  const [deletingCourse, setDeletingCourse] =
    useState<CollegeCourseItem | null>(null);

  const [formState, setFormState] = useState<CourseFormState>(INITIAL_FORM);

  const loadInitialData = useCallback(async () => {
    try {
      const [courseRes, facultyRes, lecturerRes, collegeRes] = await Promise.all([
        courseService.getAllCollegeCourses(),
        facultyService.getAllFaculties(),
        lecturerService.getAllLecturers(),
        collegeService.getCollege(),
      ]);

      setCourses(Array.isArray(courseRes?.data) ? courseRes.data : []);
      setFaculties(Array.isArray(facultyRes?.data) ? facultyRes.data : []);
      setLecturers(Array.isArray(lecturerRes?.data) ? lecturerRes.data : []);
      setStudents(
        Array.isArray(collegeRes?.data)
          ? (collegeRes.data as unknown as StudentItem[])
          : [],
      );
      setErrorMessage("");
    } catch (error) {
      setErrorMessage(
        error instanceof Error
          ? error.message
          : "Gagal memuat data mata kuliah.",
      );
    } finally {
      setIsLoading(false);
    }
  }, [courseService, facultyService, lecturerService, collegeService]);

  const fetchAllData = useCallback(async () => {
    setIsLoading(true);
    await loadInitialData();
  }, [loadInitialData]);

  useEffect(() => {
    let active = true;
    Promise.all([
      courseService.getAllCollegeCourses(),
      facultyService.getAllFaculties(),
      lecturerService.getAllLecturers(),
      collegeService.getCollege(),
    ])
      .then(([courseRes, facultyRes, lecturerRes, collegeRes]) => {
        if (!active) return;
        setCourses(Array.isArray(courseRes?.data) ? courseRes.data : []);
        setFaculties(Array.isArray(facultyRes?.data) ? facultyRes.data : []);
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
            : "Gagal memuat data mata kuliah.",
        );
      })
      .finally(() => {
        if (active) setIsLoading(false);
      });

    return () => {
      active = false;
    };
  }, [courseService, facultyService, lecturerService, collegeService]);

  const filteredCourses = useMemo(() => {
    const query = searchValue.toLowerCase().trim();
    if (!query) return courses;

    return courses.filter((course) => {
      const facultyName =
        typeof course.faculty_id === "object" ? course.faculty_id.name : "";
      const lecturerName =
        typeof course.lecturer_id === "object" ? course.lecturer_id.name : "";

      return (
        course.name.toLowerCase().includes(query) ||
        course.code.toLowerCase().includes(query) ||
        course.semester.toLowerCase().includes(query) ||
        facultyName.toLowerCase().includes(query) ||
        lecturerName.toLowerCase().includes(query)
      );
    });
  }, [courses, searchValue]);

  const openCreateModal = () => {
    setEditingCourse(null);
    setFormState(INITIAL_FORM);
    setErrorMessage("");
    setSuccessMessage("");
    setIsFormModalOpen(true);
  };

  const openEditModal = (course: CollegeCourseItem) => {
    setEditingCourse(course);
    setFormState({
      name: course.name || "",
      code: course.code || "",
      sks: course.sks || "1",
      semester: course.semester || "1",
      faculty_id: extractId(course.faculty_id),
      lecturer_id: extractId(course.lecturer_id),
      students_id: Array.isArray(course.students_id)
        ? course.students_id.map((s) => extractId(s)).filter(Boolean)
        : [],
    });
    setErrorMessage("");
    setSuccessMessage("");
    setIsFormModalOpen(true);
  };

  const closeFormModal = () => {
    setIsFormModalOpen(false);
    setEditingCourse(null);
    setFormState(INITIAL_FORM);
  };

  const updateFormField = <K extends keyof CourseFormState>(
    field: K,
    value: CourseFormState[K],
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
      !formState.name.trim() ||
      !formState.code.trim() ||
      !formState.faculty_id ||
      !formState.lecturer_id
    ) {
      setErrorMessage(
        "Nama mata kuliah, kode, fakultas, dan dosen wajib diisi.",
      );
      return;
    }

    const payload: CollegeCoursePayload = {
      name: formState.name.trim(),
      code: formState.code.trim(),
      sks: formState.sks.trim() || "1",
      semester: formState.semester.trim() || "1",
      faculty_id: formState.faculty_id,
      lecturer_id: formState.lecturer_id,
      students_id: formState.students_id,
    };

    setIsSubmitting(true);
    try {
      if (editingCourse) {
        const res = await courseService.updateCollegeCourse(
          editingCourse._id,
          payload,
        );
        setSuccessMessage(res.msg || "Mata kuliah berhasil diperbarui!");
      } else {
        const res = await courseService.createCollegeCourse(payload);
        setSuccessMessage(res.msg || "Mata kuliah berhasil ditambahkan!");
      }
      closeFormModal();
      await fetchAllData();
    } catch (error) {
      setErrorMessage(
        error instanceof Error
          ? error.message
          : "Gagal menyimpan data mata kuliah.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleConfirmDelete = async () => {
    if (!deletingCourse) return;
    setIsDeleting(true);
    setErrorMessage("");
    setSuccessMessage("");
    try {
      const res = await courseService.deleteCollegeCourse(deletingCourse._id);
      setSuccessMessage(res.msg || "Mata kuliah berhasil dihapus!");
      setDeletingCourse(null);
      await fetchAllData();
    } catch (error) {
      setErrorMessage(
        error instanceof Error
          ? error.message
          : "Gagal menghapus data mata kuliah.",
      );
    } finally {
      setIsDeleting(false);
    }
  };

  return {
    courses: filteredCourses,
    totalCourses: courses.length,
    faculties,
    lecturers,
    students,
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
    editingCourse,
    detailCourse,
    setDetailCourse,
    deletingCourse,
    setDeletingCourse,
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
