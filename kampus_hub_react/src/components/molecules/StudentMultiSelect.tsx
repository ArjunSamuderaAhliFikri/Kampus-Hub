import type { StudentItem } from "../../types/CollegeCourseType";

type StudentMultiSelectProps = {
  students: StudentItem[];
  selectedIds: string[];
  onToggle: (id: string) => void;
  label?: string;
  required?: boolean;
};

export function StudentMultiSelect({
  students,
  selectedIds,
  onToggle,
  label = "Mahasiswa",
  required = false,
}: StudentMultiSelectProps) {
  return (
    <div className="flex flex-col gap-y-2">
      <div className="flex items-center justify-between">
        <span className="text-sm font-semibold text-slate-700">
          {label} {required && <span className="text-red-500">*</span>}
        </span>
        <span className="text-xs text-slate-500">
          {selectedIds.length} dipilih
        </span>
      </div>

      {students.length === 0 ? (
        <div className="rounded-lg border border-dashed border-slate-300 bg-slate-50 p-3 text-xs text-slate-500">
          Belum ada data mahasiswa yang tersedia.
        </div>
      ) : (
        <div className="max-h-44 overflow-y-auto rounded-lg border border-slate-300 bg-white divide-y divide-slate-100">
          {students.map((student) => {
            const isChecked = selectedIds.includes(student._id);
            return (
              <label
                key={student._id}
                className="flex items-center justify-between gap-3 px-3 py-2 text-sm cursor-pointer hover:bg-emerald-50/60 transition-colors"
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <input
                    type="checkbox"
                    checked={isChecked}
                    onChange={() => onToggle(student._id)}
                    className="h-4 w-4 rounded border-slate-300 text-emerald-600 focus:ring-emerald-500"
                  />
                  <span className="font-medium text-slate-700 truncate">
                    {student.username}
                  </span>
                </div>
                <span className="text-xs text-slate-500 shrink-0">
                  NIM: {student.nim}
                </span>
              </label>
            );
          })}
        </div>
      )}
    </div>
  );
}
