import { useMeetingSessionPresenter } from "../../presenter/useMeetingSessionPresenter";
import { MeetingSessionSection } from "../organism/MeetingSessionSection";

export default function MeetingSessionPage() {
  const presenter = useMeetingSessionPresenter();

  return (
    <section className="p-2 sm:p-4">
      <MeetingSessionSection
        presenter={presenter}
        title="Manajemen Pertemuan"
        subtitle="Kelola seluruh jadwal dan materi pertemuan kuliah"
      />
    </section>
  );
}
