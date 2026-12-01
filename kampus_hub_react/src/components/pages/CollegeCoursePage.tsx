import { BookOpen, Eye, Pencil, Plus, Trash2, X } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useCollegeCoursePresenter } from "../../presenter/useCollegeCoursePresenter";
import type { CollegeCourseItem } from "../../types/CollegeCourseType";
import { ConfirmDeleteModal } from "../molecules/ConfirmDeleteModal";
import { StudentMultiSelect } from "../molecules/StudentMultiSelect";

const getFacultyName = (course: CollegeCourseItem) => {
  if (!course.faculty_id) return "-";
  return typeof course.faculty_id === "object"
    ? course.faculty_id.name
    : course.faculty_id;
};

const getLecturerName = (course: CollegeCourseItem) => {
  if (!course.lecturer_id) return "-";
  return typeof course.lecturer_id === "object"
    ? course.lecturer_id.name
    : course.lecturer_id;
};

export default function CollegeCoursePage() {
  const navigate = useNavigate();
  const {
    courses,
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
  } = useCollegeCoursePresenter();

  return (
    <section className="p-2 sm:p-4 space-y-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-xl font-semibold text-slate-800 flex items-center gap-2">
            <BookOpen className="text-emerald-600" size={22} />
            Manajemen Mata Kuliah
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Klik mata kuliah untuk melihat dan mengelola daftar pertemuannya.
          </p>
        </div>

        <button
          type="button"
          onClick={openCreateModal}
          className="inline-flex items-center gap-2 rounded-lg bg-emerald-600 px-4 py-2 text-sm font-medium text-white hover:bg-emerald-700 transition-colors cursor-pointer"
        >
          <Plus size={16} />
          Tambah Mata Kuliah
        </button>
      </div>

      {searchValue.trim() && (
        <div className="flex items-center justify-between rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-sm text-emerald-900">
          <span>
            Hasil pencarian: <strong>&ldquo;{searchValue}&rdquo;</strong> (
            {courses.length} mata kuliah)
          </span>
          <button
            type="button"
            onClick={() => setSearchValue("")}
            className="rounded bg-emerald-600 px-3 py-1 text-xs text-white hover:bg-emerald-700 cursor-pointer"
          >
            Reset
          </button>
        </div>
      )}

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
            Memuat data mata kuliah...
          </div>
        ) : courses.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-12 px-4 text-center">
            <BookOpen size={36} className="text-slate-300 mb-2" />
            <p className="text-sm font-medium text-slate-600">
              Belum ada data mata kuliah.
            </p>
            <p className="text-xs text-slate-400 mt-1">
              Klik tombol &ldquo;Tambah Mata Kuliah&rdquo; untuk menambahkan
              mata kuliah baru.
            </p>
          </div>
        ) : (
          <table className="w-full text-left text-sm">
            <thead className="bg-emerald-600 text-white">
              <tr>
                <th className="px-4 py-3 font-medium">Kode</th>
                <th className="px-4 py-3 font-medium">Nama Mata Kuliah</th>
                <th className="px-4 py-3 font-medium">SKS</th>
                <th className="px-4 py-3 font-medium">Semester</th>
                <th className="px-4 py-3 font-medium">Fakultas</th>
                <th className="px-4 py-3 font-medium">Dosen</th>
                <th className="px-4 py-3 font-medium">Mahasiswa</th>
                <th className="px-4 py-3 font-medium text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {courses.map((course) => (
                <tr
                  key={course._id}
                  onClick={() => navigate(`/mata-kuliah/${course._id}`)}
                  className="hover:bg-emerald-50/50 transition-colors cursor-pointer"
                >
                  <td className="px-4 py-3 font-semibold text-emerald-700">
                    {course.code}
                  </td>
                  <td className="px-4 py-3 font-medium text-slate-800">
                    {course.name}
                  </td>
                  <td className="px-4 py-3 text-slate-600">{course.sks}</td>
                  <td className="px-4 py-3 text-slate-600">
                    {course.semester}
                  </td>
                  <td className="px-4 py-3 text-slate-600">
                    {getFacultyName(course)}
                  </td>
                  <td className="px-4 py-3 text-slate-600">
                    {getLecturerName(course)}
                  </td>
                  <td className="px-4 py-3 text-slate-600">
                    {course.students_id?.length || 0} mhs
                  </td>
                  <td
                    className="px-4 py-3"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <div className="flex items-center justify-end gap-2">
                      <button
                        type="button"
                        onClick={() => setDetailCourse(course)}
                        title="Lihat Detail"
                        className="rounded-md p-1.5 text-slate-600 hover:bg-slate-200 cursor-pointer"
                      >
                        <Eye size={16} />
                      </button>
                      <button
                        type="button"
                        onClick={() => openEditModal(course)}
                        title="Edit Mata Kuliah"
                        className="rounded-md p-1.5 text-amber-600 hover:bg-amber-50 cursor-pointer"
                      >
                        <Pencil size={16} />
                      </button>
                      <button
                        type="button"
                        onClick={() => setDeletingCourse(course)}
                        title="Hapus Mata Kuliah"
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
                {editingCourse ? "Edit Mata Kuliah" : "Tambah Mata Kuliah"}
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
                    Kode Mata Kuliah <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={formState.code}
                    onChange={(e) => updateFormField("code", e.target.value)}
                    placeholder="Contoh: IF101"
                    className="rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-emerald-500"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-sm font-semibold text-slate-700">
                    Nama Mata Kuliah <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={formState.name}
                    onChange={(e) => updateFormField("name", e.target.value)}
                    placeholder="Contoh: Pemrograman Web"
                    className="rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-emerald-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label className="text-sm font-semibold text-slate-700">
                    SKS
                  </label>
                  <input
                    type="text"
                    value={formState.sks}
                    onChange={(e) => updateFormField("sks", e.target.value)}
                    placeholder="2"
                    className="rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-emerald-500"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-sm font-semibold text-slate-700">
                    Semester
                  </label>
                  <input
                    type="text"
                    value={formState.semester}
                    onChange={(e) =>
                      updateFormField("semester", e.target.value)
                    }
                    placeholder="1"
                    className="rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-emerald-500"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-sm font-semibold text-slate-700">
                  Fakultas <span className="text-red-500">*</span>
                </label>
                <select
                  required
                  value={formState.faculty_id}
                  onChange={(e) =>
                    updateFormField("faculty_id", e.target.value)
                  }
                  className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm outline-none focus:border-emerald-500"
                >
                  <option value="">-- Pilih Fakultas --</option>
                  {faculties.map((faculty) => (
                    <option key={faculty._id} value={faculty._id}>
                      {faculty.name}
                    </option>
                  ))}
                </select>
              </div>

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

              <StudentMultiSelect
                students={students}
                selectedIds={formState.students_id}
                onToggle={toggleStudentSelection}
                label="Mahasiswa Terdaftar (Opsional)"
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
                    : editingCourse
                      ? "Simpan Perubahan"
                      : "Tambah Mata Kuliah"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Detail Modal */}
      {detailCourse && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4">
          <div className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-xl bg-white p-6 shadow-xl">
            <div className="flex items-center justify-between border-b border-slate-200 pb-3">
              <h3 className="text-lg font-semibold text-slate-800">
                Detail Mata Kuliah
              </h3>
              <button
                type="button"
                onClick={() => setDetailCourse(null)}
                className="text-slate-400 hover:text-slate-600 cursor-pointer"
              >
                <X size={20} />
              </button>
            </div>

            <div className="mt-4 space-y-3 text-sm">
              <div>
                <span className="font-semibold text-slate-600">Kode:</span>{" "}
                <span className="text-slate-800">{detailCourse.code}</span>
              </div>
              <div>
                <span className="font-semibold text-slate-600">Nama:</span>{" "}
                <span className="text-slate-800">{detailCourse.name}</span>
              </div>
              <div>
                <span className="font-semibold text-slate-600">SKS:</span>{" "}
                <span className="text-slate-800">{detailCourse.sks}</span>
              </div>
              <div>
                <span className="font-semibold text-slate-600">Semester:</span>{" "}
                <span className="text-slate-800">{detailCourse.semester}</span>
              </div>
              <div>
                <span className="font-semibold text-slate-600">Fakultas:</span>{" "}
                <span className="text-slate-800">
                  {getFacultyName(detailCourse)}
                </span>
              </div>
              <div>
                <span className="font-semibold text-slate-600">Dosen:</span>{" "}
                <span className="text-slate-800">
                  {getLecturerName(detailCourse)}
                </span>
              </div>
              <div>
                <span className="font-semibold text-slate-600">
                  Mahasiswa Terdaftar ({detailCourse.students_id?.length || 0}):
                </span>
                {detailCourse.students_id &&
                detailCourse.students_id.length > 0 ? (
                  <ul className="mt-2 max-h-40 overflow-y-auto rounded-lg border border-slate-200 divide-y divide-slate-100">
                    {detailCourse.students_id.map((student, idx) => (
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
                    Belum ada mahasiswa terdaftar.
                  </p>
                )}
              </div>
            </div>

            <div className="mt-6 flex justify-between gap-3">
              <button
                type="button"
                onClick={() => {
                  const targetId = detailCourse._id;
                  setDetailCourse(null);
                  navigate(`/mata-kuliah/${targetId}`);
                }}
                className="rounded-lg bg-emerald-600 px-4 py-2 text-sm font-medium text-white hover:bg-emerald-700 cursor-pointer"
              >
                Kelola Pertemuan
              </button>
              <button
                type="button"
                onClick={() => setDetailCourse(null)}
                className="rounded-lg bg-slate-800 px-4 py-2 text-sm font-medium text-white hover:bg-slate-900 cursor-pointer"
              >
                Tutup
              </button>
            </div>
          </div>
        </div>
      )}

      <ConfirmDeleteModal
        isOpen={Boolean(deletingCourse)}
        title="Hapus Mata Kuliah"
        description={`Apakah Anda yakin ingin menghapus mata kuliah ${deletingCourse?.name || ""} (${deletingCourse?.code || ""})?`}
        isDeleting={isDeleting}
        onCancel={() => setDeletingCourse(null)}
        onConfirm={handleConfirmDelete}
      />
    </section>
  );
}
