"use client";

import { GalleryHorizontalEnd, ImageIcon } from "lucide-react";
import { useEffect, useState } from "react";
import { FuturisticCard } from "@/components/FuturisticCard";
import { getStudentWorks, type StudentWork } from "@/data/cartoonStudioStorage";

export function TeacherGallery() {
  const [works, setWorks] = useState<StudentWork[]>([]);

  useEffect(() => {
    setWorks(getStudentWorks());
  }, []);

  return (
    <div className="space-y-6 pb-24 text-white lg:pb-0">
      <section className="rounded-[34px] border border-white/12 bg-[#16182D] p-6 shadow-glow sm:p-8">
        <p className="text-xs font-black uppercase tracking-[0.24em] text-kongyot-pink">Gallery</p>
        <h1 className="mt-3 text-4xl font-black">คลังผลงาน AI Cartoon</h1>
        <p className="mt-3 max-w-3xl text-base font-semibold leading-8 text-white/64">รวม draft, submissions และงานที่ตรวจแล้วจาก Student Creator</p>
      </section>

      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {works.map((work) => (
          <FuturisticCard key={work.id}>
            <div className="grid aspect-square place-items-center rounded-[24px] bg-gradient-to-br from-kongyot-pink/20 via-kongyot-blue/10 to-kongyot-purple/20">
              {work.imageUrl ? <img src={work.imageUrl} alt={work.projectTitle} className="h-full w-full rounded-[24px] object-cover" /> : <ImageIcon size={44} className="text-white/60" />}
            </div>
            <div className="mt-4 flex items-start justify-between gap-3">
              <div className="min-w-0">
                <h2 className="truncate font-black">{work.projectTitle}</h2>
                <p className="mt-1 text-xs font-bold text-white/48">{work.studentName}</p>
              </div>
              <GalleryHorizontalEnd className="shrink-0 text-kongyot-blue" size={18} />
            </div>
            <p className="mt-3 line-clamp-2 text-xs font-semibold leading-5 text-white/52">{work.prompt}</p>
          </FuturisticCard>
        ))}
      </section>
    </div>
  );
}
