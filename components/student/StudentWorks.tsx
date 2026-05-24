"use client";

import { ImageIcon } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { getStudentWorks, type StudentWork, type StudentWorkStatus } from "@/data/cartoonStudioStorage";

export function StudentWorks({ status }: { status?: StudentWorkStatus }) {
  const [works, setWorks] = useState<StudentWork[]>([]);

  useEffect(() => {
    setWorks(getStudentWorks());
  }, []);

  const filteredWorks = useMemo(() => status ? works.filter((work) => work.status === status) : works, [status, works]);

  return (
    <div className="mx-auto max-w-6xl space-y-5 py-4">
      <section className="rounded-[34px] border border-white/12 bg-white/[0.07] p-6 shadow-glow backdrop-blur-2xl">
        <p className="text-xs font-black uppercase tracking-[0.24em] text-kongyot-pink">My Works</p>
        <h1 className="mt-3 text-4xl font-black">{status === "draft" ? "Drafts ของฉัน" : "ผลงานของฉัน"}</h1>
        <p className="mt-2 text-base font-bold text-white/58">แตะงานเพื่ออ่าน prompt และดูสถานะล่าสุด</p>
      </section>

      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {filteredWorks.map((work) => (
          <article key={work.id} className="rounded-[30px] border border-white/10 bg-white/[0.07] p-4 shadow-[0_20px_70px_rgba(0,0,0,0.22)] backdrop-blur-2xl">
            <div className="grid aspect-video place-items-center rounded-[24px] bg-gradient-to-br from-kongyot-pink/20 via-kongyot-blue/10 to-kongyot-purple/20">
              <ImageIcon size={46} className="text-white/62" />
            </div>
            <div className="mt-4 flex items-start justify-between gap-3">
              <div className="min-w-0">
                <h2 className="truncate text-xl font-black">{work.projectTitle}</h2>
                <p className="mt-1 text-xs font-bold text-white/46">{work.studentName} • {work.classLevel}/{work.room}</p>
              </div>
              <span className="rounded-full bg-white/10 px-3 py-1 text-[11px] font-black text-white/58">{work.status}</span>
            </div>
            <p className="mt-3 line-clamp-3 text-sm font-semibold leading-6 text-white/56">{work.prompt}</p>
          </article>
        ))}
      </section>
    </div>
  );
}
