"use client";

import { CheckCircle2, Clock3, ImageIcon, Search } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { FuturisticCard } from "@/components/FuturisticCard";
import { getStudentWorks, updateStudentWork, type StudentWork, type StudentWorkStatus } from "@/data/cartoonStudioStorage";

const filters: Array<StudentWorkStatus | "all"> = ["all", "draft", "submitted", "reviewing", "checked", "archived"];

export function TeacherSubmissions() {
  const [works, setWorks] = useState<StudentWork[]>([]);
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<StudentWorkStatus | "all">("all");

  useEffect(() => {
    setWorks(getStudentWorks());
  }, []);

  const filteredWorks = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    return works.filter((work) => {
      const matchesFilter = filter === "all" || work.status === filter;
      const searchable = [work.studentName, work.classLevel, work.room, work.projectTitle, work.prompt, work.status].join(" ").toLowerCase();
      return matchesFilter && (!normalizedQuery || searchable.includes(normalizedQuery));
    });
  }, [filter, query, works]);

  function setStatus(workId: string, status: StudentWorkStatus) {
    setWorks(updateStudentWork(workId, { status }));
  }

  return (
    <div className="space-y-6 pb-24 text-white lg:pb-0">
      <section className="rounded-[34px] border border-white/12 bg-[#16182D] p-6 shadow-glow sm:p-8">
        <p className="text-xs font-black uppercase tracking-[0.24em] text-kongyot-pink">Teacher Workspace</p>
        <h1 className="mt-3 text-4xl font-black">ตรวจงานนักเรียน</h1>
        <p className="mt-3 max-w-3xl text-base font-semibold leading-8 text-white/64">ค้นหา ตรวจสถานะ และจัดการผลงาน AI Cartoon ที่นักเรียนบันทึกหรือส่งเข้ามา</p>
      </section>

      <FuturisticCard>
        <div className="grid gap-3 lg:grid-cols-[1fr_auto]">
          <label className="flex min-h-13 items-center gap-3 rounded-[18px] border border-white/10 bg-white/8 px-4">
            <Search size={18} className="text-white/46" />
            <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="ค้นหาชื่อนักเรียน ห้อง ผลงาน หรือ prompt" className="min-w-0 flex-1 bg-transparent text-sm font-bold text-white outline-none placeholder:text-white/34" />
          </label>
          <div className="flex gap-2 overflow-x-auto pb-1">
            {filters.map((item) => (
              <button key={item} type="button" onClick={() => setFilter(item)} className={`min-h-12 shrink-0 rounded-[16px] px-4 text-sm font-black ${filter === item ? "bg-kongyot-pink text-white shadow-glow" : "bg-white/10 text-white/60"}`}>
                {item}
              </button>
            ))}
          </div>
        </div>
      </FuturisticCard>

      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {filteredWorks.map((work) => (
          <article key={work.id} className="rounded-[26px] border border-white/10 bg-white/[0.06] p-4 shadow-[0_20px_70px_rgba(0,0,0,0.22)]">
            <div className="grid aspect-video place-items-center rounded-[20px] bg-gradient-to-br from-kongyot-pink/18 via-kongyot-blue/10 to-kongyot-purple/18">
              <ImageIcon size={40} className="text-white/68" />
            </div>
            <div className="mt-4 flex items-start justify-between gap-3">
              <div className="min-w-0">
                <h2 className="truncate text-lg font-black">{work.projectTitle}</h2>
                <p className="mt-1 text-xs font-bold text-white/48">{work.studentName} • {work.classLevel}/{work.room}</p>
              </div>
              <span className="rounded-full bg-white/10 px-3 py-1 text-[11px] font-black text-white/60">{work.status}</span>
            </div>
            <p className="mt-3 line-clamp-3 text-sm font-semibold leading-6 text-white/56">{work.prompt}</p>
            <div className="mt-4 flex flex-wrap gap-2">
              <button type="button" onClick={() => setStatus(work.id, "reviewing")} className="inline-flex min-h-9 items-center gap-1.5 rounded-full bg-kongyot-blue/14 px-3 text-xs font-black text-cyan-100">
                <Clock3 size={13} />
                Reviewing
              </button>
              <button type="button" onClick={() => setStatus(work.id, "checked")} className="inline-flex min-h-9 items-center gap-1.5 rounded-full bg-emerald-400/14 px-3 text-xs font-black text-emerald-100">
                <CheckCircle2 size={13} />
                Checked
              </button>
            </div>
          </article>
        ))}
      </section>
    </div>
  );
}
