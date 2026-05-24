"use client";

import { useEffect, useMemo, useState } from "react";
import { BookOpenCheck, BrainCircuit, Command, Database, Layers3, Sparkles, Wand2 } from "lucide-react";
import { CommandCard } from "@/components/ai-command/CommandCard";
import { CommandComposer } from "@/components/ai-command/CommandComposer";
import { workspaceTools } from "@/components/workspace/WorkspaceCenter";
import { type AICommand, type AIPrompt, getCommands, getPrompts } from "@/data/aiCommandStorage";
import { getMockFeed } from "@/data/knowledgeFeedStorage";
import { getProjects } from "@/data/projectStorage";

const mainActions = [
  {
    title: "Open Prompt Lab",
    description: "จัด prompt pack ค้นหา favorite และคัดลอกไปใช้ต่อได้ทันที",
    href: "/prompt-lab",
    icon: Wand2,
    tone: "pink" as const
  },
  {
    title: "Create Media Prompt",
    description: "เริ่ม prompt สำหรับภาพ สื่อ Canva โปสเตอร์ และไอเดียงานสร้างสรรค์",
    href: "/prompt-lab",
    icon: Sparkles,
    tone: "purple" as const
  },
  {
    title: "Open Knowledge Feed",
    description: "อ่านฟีด AI, tools, media design และบันทึกแหล่งความรู้สำคัญ",
    href: "/knowledge-feed",
    icon: BrainCircuit,
    tone: "blue" as const
  },
  {
    title: "Open Workspace Center",
    description: "เปิด Gmail, Drive, Sheets, Forms, Canva และ ChatGPT จากจุดเดียว",
    href: "/workspace-center",
    icon: Database,
    tone: "brown" as const
  }
];

export function AICommandDashboard() {
  const [commands, setCommands] = useState<AICommand[]>([]);
  const [prompts, setPrompts] = useState<AIPrompt[]>([]);
  const [projectCount, setProjectCount] = useState(0);

  useEffect(() => {
    setCommands(getCommands());
    setPrompts(getPrompts());
    setProjectCount(getProjects().length);
  }, []);

  const favoritePrompts = useMemo(() => prompts.filter((prompt) => prompt.favorite).slice(0, 4), [prompts]);
  const feedPreview = getMockFeed().slice(0, 3);

  const statusCards = [
    { label: "Commands", value: commands.length, helper: "บันทึกไว้ในเครื่อง", icon: Command },
    { label: "Prompts", value: prompts.length, helper: "พร้อมค้นและ copy", icon: Wand2 },
    { label: "Projects", value: projectCount, helper: "เชื่อมกับระบบเดิม", icon: Layers3 },
    { label: "Workspace", value: workspaceTools.length, helper: "mock launchers", icon: Database }
  ];

  return (
    <main className="mx-auto w-full max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
      <section className="relative overflow-hidden rounded-[36px] border border-white/12 bg-[#0F1025]/88 p-5 shadow-[0_28px_100px_rgba(0,0,0,0.42)] backdrop-blur-2xl sm:p-7">
        <div className="absolute -right-28 -top-28 h-80 w-80 rounded-full bg-[#009FD1]/16 blur-3xl" />
        <div className="absolute -bottom-28 left-1/4 h-80 w-80 rounded-full bg-[#f05193]/14 blur-3xl" />
        <div className="relative">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-xs font-black uppercase tracking-[0.34em] text-[#8be5ff]">Kongyot OS V1</p>
              <h1 className="mt-3 text-4xl font-black leading-tight text-white sm:text-5xl">
                AI Command Workspace
              </h1>
              <p className="mt-4 max-w-3xl text-base leading-7 text-white/70">
                พื้นที่สั่งงาน AI ส่วนตัวสำหรับเก็บไอเดีย prompt ความรู้ และลิงก์เครื่องมือสำคัญ เน้นเร็ว สะอาด และต่อยอดงานสร้างสรรค์ได้ทันที
              </p>
            </div>
            <div className="rounded-2xl border border-emerald-300/20 bg-emerald-400/10 px-5 py-4 text-emerald-100">
              <p className="text-xs font-black uppercase tracking-[0.2em]">System Status</p>
              <p className="mt-1 text-xl font-black">Local Ready</p>
              <p className="text-xs text-emerald-100/65">no backend / no OAuth</p>
            </div>
          </div>

          <div className="mt-6 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
            {statusCards.map((card) => {
              const Icon = card.icon;
              return (
                <div key={card.label} className="rounded-2xl border border-white/12 bg-white/[0.06] p-4">
                  <div className="flex items-center justify-between">
                    <Icon className="h-5 w-5 text-[#f7b3d0]" />
                    <span className="rounded-full bg-white/7 px-2 py-1 text-[11px] font-black text-white/45">
                      LIVE
                    </span>
                  </div>
                  <p className="mt-4 text-3xl font-black text-white">{card.value}</p>
                  <p className="text-sm font-bold text-white/65">{card.label}</p>
                  <p className="text-xs text-white/42">{card.helper}</p>
                </div>
              );
            })}
          </div>

          <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {mainActions.map((action) => (
              <CommandCard key={action.title} {...action} />
            ))}
          </div>

          <div className="mt-6 grid gap-5 xl:grid-cols-[minmax(0,1fr)_380px]">
            <CommandComposer />
            <aside className="grid gap-4">
              <section className="rounded-2xl border border-white/12 bg-white/[0.06] p-4 backdrop-blur-2xl">
                <div className="mb-3 flex items-center justify-between">
                  <h2 className="font-black text-white">Prompt ที่ปักดาว</h2>
                  <BookOpenCheck className="h-5 w-5 text-[#f7b3d0]" />
                </div>
                <div className="grid gap-2">
                  {favoritePrompts.length > 0 ? (
                    favoritePrompts.map((prompt) => (
                      <div key={prompt.id} className="rounded-2xl border border-white/10 bg-[#0F1025]/55 p-3">
                        <p className="font-black text-white">{prompt.title}</p>
                        <p className="mt-1 line-clamp-2 text-sm leading-6 text-white/55">{prompt.content}</p>
                      </div>
                    ))
                  ) : (
                    <p className="rounded-2xl border border-dashed border-white/12 p-4 text-sm text-white/48">
                      ยังไม่มี favorite prompt
                    </p>
                  )}
                </div>
              </section>

              <section className="rounded-2xl border border-white/12 bg-white/[0.06] p-4 backdrop-blur-2xl">
                <div className="mb-3 flex items-center justify-between">
                  <h2 className="font-black text-white">Knowledge Feed Preview</h2>
                  <BrainCircuit className="h-5 w-5 text-[#8be5ff]" />
                </div>
                <div className="grid gap-2">
                  {feedPreview.map((item) => (
                    <div key={item.id} className="rounded-2xl border border-white/10 bg-[#0F1025]/55 p-3">
                      <p className="text-xs font-black text-[#8be5ff]">{item.category}</p>
                      <p className="mt-1 font-black text-white">{item.title}</p>
                    </div>
                  ))}
                </div>
              </section>
            </aside>
          </div>
        </div>
      </section>
    </main>
  );
}
