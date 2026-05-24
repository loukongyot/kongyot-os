"use client";

import { Copy, ExternalLink, Library } from "lucide-react";
import { useState } from "react";
import { FuturisticCard, NeonButton } from "@/components/FuturisticCard";
import { promptPacks, workspaceConnections } from "@/data/teacherWorkspaceStorage";

export function TeacherPromptLibrary() {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  async function copyPack(packId: string) {
    const pack = promptPacks.find((item) => item.id === packId);
    if (!pack) return;
    await navigator.clipboard.writeText(pack.prompts.join("\n\n"));
    setCopiedId(packId);
    window.setTimeout(() => setCopiedId(null), 1200);
  }

  return (
    <div className="space-y-6 pb-24 text-white lg:pb-0">
      <section className="rounded-[34px] border border-white/12 bg-[#16182D] p-6 shadow-glow sm:p-8">
        <p className="text-xs font-black uppercase tracking-[0.24em] text-kongyot-pink">Prompt Library</p>
        <h1 className="mt-3 text-4xl font-black">Prompt Packs สำหรับครู</h1>
        <p className="mt-3 max-w-3xl text-base font-semibold leading-8 text-white/64">รวบรวม prompt ที่ใช้สอน สร้างกิจกรรม และต่อยอดงาน AI/Canva/Google Workspace</p>
      </section>

      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {promptPacks.map((pack) => (
          <FuturisticCard key={pack.id}>
            <Library className="text-kongyot-pink" size={24} />
            <p className="mt-4 text-xs font-black uppercase tracking-[0.14em] text-kongyot-blue">{pack.category}</p>
            <h2 className="mt-2 text-xl font-black">{pack.title}</h2>
            <p className="mt-2 text-sm font-semibold leading-6 text-white/58">{pack.description}</p>
            <div className="mt-4 space-y-2">
              {pack.prompts.map((prompt) => (
                <p key={prompt} className="rounded-[18px] bg-white/8 p-3 text-xs font-semibold leading-5 text-white/54">{prompt}</p>
              ))}
            </div>
            <button type="button" onClick={() => copyPack(pack.id)} className="mt-5">
              <NeonButton><Copy size={16} /> {copiedId === pack.id ? "คัดลอกแล้ว" : "Copy pack"}</NeonButton>
            </button>
          </FuturisticCard>
        ))}
      </section>

      <FuturisticCard>
        <h2 className="text-2xl font-black">AI / Creative Launchers</h2>
        <div className="mt-5 grid gap-3 md:grid-cols-2 xl:grid-cols-4">
          {workspaceConnections.filter((item) => item.tags.includes("AI") || item.tags.includes("Design")).map((item) => (
            <a key={item.id} href={item.href} target="_blank" rel="noreferrer" className="rounded-[20px] border border-white/10 bg-white/8 p-4 transition hover:bg-white/12">
              <div className="flex items-center justify-between">
                <p className="font-black">{item.title}</p>
                <ExternalLink size={15} className="text-white/44" />
              </div>
              <p className="mt-2 text-xs font-semibold leading-5 text-white/50">{item.description}</p>
            </a>
          ))}
        </div>
      </FuturisticCard>
    </div>
  );
}
