import { ArrowLeft, BookOpen } from "lucide-react";
import { useNavigate, useParams } from "react-router-dom";
import { useCollegeCourseDetailPresenter } from "../../presenter/useCollegeCourseDetailPresenter";
import { MeetingSessionSection } from "../organism/MeetingSessionSection";

export default function CollegeCourseDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const { course, isCourseLoading, courseError, meetingPresenter } =
    useCollegeCourseDetailPresenter(id);

  return (
    <section className="p-2 sm:p-4 space-y-6">
      <button
        type="button"
        onClick={() => navigate("/mata-kuliah")}
        className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm font-medium text-slate-700 hover:bg-slate-50 cursor-pointer"
      >
        <ArrowLeft size={16} />
        Kembali ke Daftar Mata Kuliah
      </button>

      {isCourseLoading ? (
        <div className="rounded-xl border border-slate-200 bg-white p-6 text-sm text-slate-500">
          Memuat informasi mata kuliah...
        </div>
      ) : courseError || !course ? (
        <div className="rounded-xl border border-red-200 bg-red-50 p-6 text-sm text-red-700">
          {courseError || "Mata kuliah tidak ditemukan."}
        </div>
      ) : (
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <BookOpen className="text-emerald-600" size={22} />
              <h1 className="text-xl font-semibold text-slate-800">
                {course.code} — {course.name}
              </h1>
            </div>
            <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-700">
              {course.sks} SKS • Semester {course.semester}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 text-sm text-slate-600">
            <div>
              <span className="font-semibold text-slate-700">Fakultas:</span>{" "}
              {typeof course.faculty_id === "object"
                ? course.faculty_id.name
                : course.faculty_id}
            </div>
            <div>
              <span className="font-semibold text-slate-700">Dosen:</span>{" "}
              {typeof course.lecturer_id === "object"
                ? course.lecturer_id.name
                : course.lecturer_id}
            </div>
            <div>
              <span className="font-semibold text-slate-700">
                Mahasiswa Terdaftar:
              </span>{" "}
              {course.students_id?.length || 0} mahasiswa
            </div>
          </div>
        </div>
      )}

      {id && (
        <MeetingSessionSection
          presenter={meetingPresenter}
          fixedCourseId={id}
          title="Pertemuan Mata Kuliah"
          subtitle="Daftar pertemuan yang terhubung dengan mata kuliah ini"
        />
      )}
    </section>
  );
}
