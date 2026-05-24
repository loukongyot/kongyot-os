"use client";

import { useEffect, useMemo, useState } from "react";
import { Sparkles, Star, Wand2 } from "lucide-react";
import { type AIPrompt, aiPromptsUpdatedEvent, getPrompts } from "@/data/aiCommandStorage";
import { PromptEditor } from "@/components/prompt-lab/PromptEditor";
import { PromptPackGrid } from "@/components/prompt-lab/PromptPackGrid";

export function PromptLab() {
  const [prompts, setPrompts] = useState<AIPrompt[]>([]);
  const [editingPrompt, setEditingPrompt] = useState<AIPrompt | null>(null);

  function refreshPrompts() {
    setPrompts(getPrompts());
  }

  useEffect(() => {
    refreshPrompts();
    window.addEventListener(aiPromptsUpdatedEvent, refreshPrompts);
    return () => window.removeEventListener(aiPromptsUpdatedEvent, refreshPrompts);
  }, []);

  const stats = useMemo(
    () => [
      { label: "Prompt ทั้งหมด", value: prompts.length, icon: Wand2 },
      { label: "Favorite", value: prompts.filter((prompt) => prompt.favorite).length, icon: Star },
      { label: "หมวดใช้งาน", value: new Set(prompts.map((prompt) => prompt.category)).size, icon: Sparkles }
    ],
    [prompts]
  );

  return (
    <main className="mx-auto w-full max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
      <section className="relative overflow-hidden rounded-[32px] border border-white/12 bg-[#16182D]/72 p-5 shadow-[0_26px_90px_rgba(0,0,0,0.36)] backdrop-blur-2xl sm:p-7">
        <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#f05193]/14 blur-3xl" />
        <div className="absolute -bottom-24 left-1/4 h-72 w-72 rounded-full bg-[#009FD1]/12 blur-3xl" />
        <div className="relative">
          <div className="flex flex-col gap-5 xl:flex-row xl:items-end xl:justify-between">
            <div>
              <p className="text-xs font-black uppercase tracking-[0.32em] text-[#f05193]">Prompt Lab</p>
              <h1 className="mt-2 text-3xl font-black text-white sm:text-4xl">ห้องทดลอง Prompt ส่วนตัว</h1>
              <p className="mt-3 max-w-3xl text-base leading-7 text-white/68">
                เก็บ prompt ที่ใช้บ่อย ค้นหาเร็ว favorite และคัดลอกไปใช้งานต่อกับ AI, Canva, Google Workspace หรืองานสร้างสรรค์อื่น ๆ
              </p>
            </div>
            <div className="grid gap-3 sm:grid-cols-3 xl:min-w-[500px]">
              {stats.map((stat) => {
                const Icon = stat.icon;
                return (
                  <div key={stat.label} className="rounded-2xl border border-white/12 bg-white/7 p-4">
                    <Icon className="h-5 w-5 text-[#8be5ff]" />
                    <p className="mt-3 text-3xl font-black text-white">{stat.value}</p>
                    <p className="text-xs font-bold text-white/48">{stat.label}</p>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="mt-6 grid gap-5 xl:grid-cols-[380px_minmax(0,1fr)]">
            <PromptEditor
              editingPrompt={editingPrompt}
              onSaved={() => {
                setEditingPrompt(null);
                refreshPrompts();
              }}
            />
            <PromptPackGrid
              prompts={prompts}
              onEdit={setEditingPrompt}
              onChanged={() => {
                setEditingPrompt(null);
                refreshPrompts();
              }}
            />
          </div>
        </div>
      </section>
    </main>
  );
}
