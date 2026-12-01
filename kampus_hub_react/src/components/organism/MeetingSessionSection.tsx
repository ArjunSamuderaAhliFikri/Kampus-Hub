import { CalendarClock, Eye, Pencil, Plus, Trash2, X } from "lucide-react";
import type { useMeetingSessionPresenter } from "../../presenter/useMeetingSessionPresenter";
import type { MeetingSessionItem } from "../../types/MeetingSessionType";
import { ConfirmDeleteModal } from "../molecules/ConfirmDeleteModal";
import { StudentMultiSelect } from "../molecules/StudentMultiSelect";

type MeetingPresenterReturn = ReturnType<typeof useMeetingSessionPresenter>;

type MeetingSessionSectionProps = {
  presenter: MeetingPresenterReturn;
  fixedCourseId?: string;
  title?: string;
  subtitle?: string;
};

const formatDateTime = (iso?: string) => {
  if (!iso) return "-";
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "-";
  return date.toLocaleString("id-ID", {
    dateStyle: "medium",
    timeStyle: "short",
  });
};

const getCourseName = (session: MeetingSessionItem) => {
  if (!session.college_course_id) return "-";
  return typeof session.college_course_id === "object"
    ? `${session.college_course_id.code} - ${session.college_course_id.name}`
    : session.college_course_id;
};

const getLecturerName = (session: MeetingSessionItem) => {
  if (!session.lecturer_id) return "-";
  return typeof session.lecturer_id === "object"
    ? session.lecturer_id.name
    : session.lecturer_id;
};

export function MeetingSessionSection({
  presenter,
  fixedCourseId,
  title = "Daftar Pertemuan",
  subtitle = "Kelola jadwal dan materi pertemuan kuliah",
}: MeetingSessionSectionProps) {
  const {
    sessions,
    courses,
    lecturers,
    students,
    selectedCourseFilter,
    setSelectedCourseFilter,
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
  } = presenter;

  return (
    <section className="space-y-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-xl font-semibold text-slate-800 flex items-center gap-2">
            <CalendarClock className="text-emerald-600" size={22} />
            {title}
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">{subtitle}</p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {!fixedCourseId && (
            <select
              value={selectedCourseFilter}
              onChange={(e) => setSelectedCourseFilter(e.target.value)}
              className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-700 outline-none focus:border-emerald-500"
            >
              <option value="">Semua Mata Kuliah</option>
              {courses.map((course) => (
                <option key={course._id} value={course._id}>
                  {course.code} - {course.name}
                </option>
              ))}
            </select>
          )}

          <button
            type="button"
            onClick={openCreateModal}
            className="inline-flex items-center gap-2 rounded-lg bg-emerald-600 px-4 py-2 text-sm font-medium text-white hover:bg-emerald-700 transition-colors cursor-pointer"
          >
            <Plus size={16} />
            Tambah Pertemuan
          </button>
        </div>
      </div>

      {errorMessage && (
        <div className="flex items-center justify-between rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          <span>{errorMessage}</span>
          <button
            type="button"
            onClick={() => setErrorMessage("")}
            className="cursor-pointer text-red-500 hover:text-red-700"
          >
            <X size={16} />
          </button>
        </div>
      )}

      {successMessage && (
        <div className="flex items-center justify-between rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700">
          <span>{successMessage}</span>
          <button
            type="button"
            onClick={() => setSuccessMessage("")}
            className="cursor-pointer text-emerald-500 hover:text-emerald-700"
          >
            <X size={16} />
          </button>
        </div>
      )}

      <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white shadow-xs">
        {isLoading ? (
          <div className="flex items-center justify-center py-12 text-sm text-slate-500">
            Memuat data pertemuan...
          </div>
        ) : sessions.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-12 px-4 text-center">
            <CalendarClock size={36} className="text-slate-300 mb-2" />
            <p className="text-sm font-medium text-slate-600">
              Belum ada data pertemuan.
            </p>
            <p className="text-xs text-slate-400 mt-1">
              Klik tombol &ldquo;Tambah Pertemuan&rdquo; untuk membuat pertemuan
              baru.
            </p>
          </div>
        ) : (
          <table className="w-full text-left text-sm">
            <thead className="bg-emerald-600 text-white">
              <tr>
                <th className="px-4 py-3 font-medium">Pertemuan</th>
                <th className="px-4 py-3 font-medium">Materi</th>
                {!fixedCourseId && (
                  <th className="px-4 py-3 font-medium">Mata Kuliah</th>
                )}
                <th className="px-4 py-3 font-medium">Dosen</th>
                <th className="px-4 py-3 font-medium">Waktu</th>
                <th className="px-4 py-3 font-medium">Mahasiswa</th>
                <th className="px-4 py-3 font-medium text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {sessions.map((session) => (
                <tr
                  key={session._id}
                  className="hover:bg-slate-50 transition-colors"
                >
                  <td className="px-4 py-3 font-medium text-slate-800">
                    Pertemuan {session.meeting}
                  </td>
                  <td className="px-4 py-3 text-slate-700">{session.name}</td>
                  {!fixedCourseId && (
                    <td className="px-4 py-3 text-slate-600">
                      {getCourseName(session)}
                    </td>
                  )}
                  <td className="px-4 py-3 text-slate-600">
                    {getLecturerName(session)}
                  </td>
                  <td className="px-4 py-3 text-xs text-slate-600">
                    <div>Mulai: {formatDateTime(session.time?.start_time)}</div>
                    <div>Selesai: {formatDateTime(session.time?.end_time)}</div>
                  </td>
                  <td className="px-4 py-3 text-slate-600">
                    {session.students_id?.length || 0} mhs
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center justify-end gap-2">
                      <button
                        type="button"
                        onClick={() => setDetailSession(session)}
                        title="Lihat Detail"
                        className="rounded-md p-1.5 text-slate-600 hover:bg-slate-200 cursor-pointer"
                      >
                        <Eye size={16} />
                      </button>
                      <button
                        type="button"
                        onClick={() => openEditModal(session)}
                        title="Edit Pertemuan"
                        className="rounded-md p-1.5 text-amber-600 hover:bg-amber-50 cursor-pointer"
                      >
                        <Pencil size={16} />
                      </button>
                      <button
                        type="button"
                        onClick={() => setDeletingSession(session)}
                        title="Hapus Pertemuan"
                        className="rounded-md p-1.5 text-red-600 hover:bg-red-50 cursor-pointer"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {/* Create / Edit Modal */}
      {isFormModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4">
          <div className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-xl bg-white p-6 shadow-xl">
            <div className="flex items-center justify-between border-b border-slate-200 pb-3">
              <h3 className="text-lg font-semibold text-slate-800">
                {editingSession ? "Edit Pertemuan" : "Tambah Pertemuan"}
              </h3>
              <button
                type="button"
                onClick={closeFormModal}
                className="text-slate-400 hover:text-slate-600 cursor-pointer"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSubmitForm} className="mt-4 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label className="text-sm font-semibold text-slate-700">
                    Pertemuan Ke- <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={formState.meeting}
                    onChange={(e) => updateFormField("meeting", e.target.value)}
                    placeholder="Contoh: 1"
                    className="rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-emerald-500"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-sm font-semibold text-slate-700">
                    Judul Materi <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={formState.name}
                    onChange={(e) => updateFormField("name", e.target.value)}
                    placeholder="Contoh: Pengenalan Algoritma"
                    className="rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-emerald-500"
                  />
                </div>
              </div>

              {!fixedCourseId && (
                <div className="flex flex-col gap-1.5">
                  <label className="text-sm font-semibold text-slate-700">
                    Mata Kuliah
                  </label>
                  <select
                    value={formState.college_course_id}
                    onChange={(e) =>
                      updateFormField("college_course_id", e.target.value)
                    }
                    className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm outline-none focus:border-emerald-500"
                  >
                    <option value="">-- Pilih Mata Kuliah (Opsional) --</option>
                    {courses.map((course) => (
                      <option key={course._id} value={course._id}>
                        {course.code} - {course.name}
                      </option>
                    ))}
                  </select>
                </div>
              )}

              <div className="flex flex-col gap-1.5">
                <label className="text-sm font-semibold text-slate-700">
                  Dosen Pengampu <span className="text-red-500">*</span>
                </label>
                <select
                  required
                  value={formState.lecturer_id}
                  onChange={(e) =>
                    updateFormField("lecturer_id", e.target.value)
                  }
                  className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm outline-none focus:border-emerald-500"
                >
                  <option value="">-- Pilih Dosen --</option>
                  {lecturers.map((lecturer) => (
                    <option key={lecturer._id} value={lecturer._id}>
                      {lecturer.name} ({lecturer.nidn})
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label className="text-sm font-semibold text-slate-700">
                    Waktu Mulai <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="datetime-local"
                    required
                    value={formState.start_time}
                    onChange={(e) =>
                      updateFormField("start_time", e.target.value)
                    }
                    className="rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-emerald-500"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-sm font-semibold text-slate-700">
                    Waktu Selesai <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="datetime-local"
                    required
                    value={formState.end_time}
                    onChange={(e) => updateFormField("end_time", e.target.value)}
                    className="rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-emerald-500"
                  />
                </div>
              </div>

              <StudentMultiSelect
                students={students}
                selectedIds={formState.students_id}
                onToggle={toggleStudentSelection}
                label="Mahasiswa Peserta"
                required
              />

              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={closeFormModal}
                  className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100 cursor-pointer"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="rounded-lg bg-emerald-600 px-4 py-2 text-sm font-medium text-white hover:bg-emerald-700 cursor-pointer disabled:opacity-50"
                >
                  {isSubmitting
                    ? "Menyimpan..."
                    : editingSession
                      ? "Simpan Perubahan"
                      : "Tambah Pertemuan"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Detail Modal */}
      {detailSession && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4">
          <div className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-xl bg-white p-6 shadow-xl">
            <div className="flex items-center justify-between border-b border-slate-200 pb-3">
              <h3 className="text-lg font-semibold text-slate-800">
                Detail Pertemuan {detailSession.meeting}
              </h3>
              <button
                type="button"
                onClick={() => setDetailSession(null)}
                className="text-slate-400 hover:text-slate-600 cursor-pointer"
              >
                <X size={20} />
              </button>
            </div>

            <div className="mt-4 space-y-3 text-sm">
              <div>
                <span className="font-semibold text-slate-600">Materi:</span>{" "}
                <span className="text-slate-800">{detailSession.name}</span>
              </div>
              <div>
                <span className="font-semibold text-slate-600">
                  Mata Kuliah:
                </span>{" "}
                <span className="text-slate-800">
                  {getCourseName(detailSession)}
                </span>
              </div>
              <div>
                <span className="font-semibold text-slate-600">Dosen:</span>{" "}
                <span className="text-slate-800">
                  {getLecturerName(detailSession)}
                </span>
              </div>
              <div>
                <span className="font-semibold text-slate-600">
                  Waktu Mulai:
                </span>{" "}
                <span className="text-slate-800">
                  {formatDateTime(detailSession.time?.start_time)}
                </span>
              </div>
              <div>
                <span className="font-semibold text-slate-600">
                  Waktu Selesai:
                </span>{" "}
                <span className="text-slate-800">
                  {formatDateTime(detailSession.time?.end_time)}
                </span>
              </div>
              <div>
                <span className="font-semibold text-slate-600">
                  Daftar Mahasiswa ({detailSession.students_id?.length || 0}):
                </span>
                {detailSession.students_id &&
                detailSession.students_id.length > 0 ? (
                  <ul className="mt-2 max-h-40 overflow-y-auto rounded-lg border border-slate-200 divide-y divide-slate-100">
                    {detailSession.students_id.map((student, idx) => (
                      <li
                        key={typeof student === "string" ? student : student._id}
                        className="px-3 py-2 text-xs text-slate-700 flex justify-between"
                      >
                        <span>
                          {idx + 1}.{" "}
                          {typeof student === "object"
                            ? student.username
                            : student}
                        </span>
                        {typeof student === "object" && (
                          <span className="text-slate-500">
                            NIM: {student.nim}
                          </span>
                        )}
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="mt-1 text-xs text-slate-500">
                    Tidak ada mahasiswa terdaftar.
                  </p>
                )}
              </div>
            </div>

            <div className="mt-6 flex justify-end">
              <button
                type="button"
                onClick={() => setDetailSession(null)}
                className="rounded-lg bg-slate-800 px-4 py-2 text-sm font-medium text-white hover:bg-slate-900 cursor-pointer"
              >
                Tutup
              </button>
            </div>
          </div>
        </div>
      )}

      <ConfirmDeleteModal
        isOpen={Boolean(deletingSession)}
        title="Hapus Pertemuan"
        description={`Apakah Anda yakin ingin menghapus Pertemuan ${deletingSession?.meeting || ""} (${deletingSession?.name || ""})?`}
        isDeleting={isDeleting}
        onCancel={() => setDeletingSession(null)}
        onConfirm={handleConfirmDelete}
      />
    </section>
  );
}
