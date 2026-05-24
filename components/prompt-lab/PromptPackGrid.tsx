"use client";

import { useMemo, useState } from "react";
import { Check, Copy, PenLine, Search, Star, Trash2 } from "lucide-react";
import {
  type AIPrompt,
  deletePrompt,
  promptCategories,
  updatePrompt
} from "@/data/aiCommandStorage";

type PromptPackGridProps = {
  prompts: AIPrompt[];
  onEdit?: (prompt: AIPrompt) => void;
  onChanged?: () => void;
};

export function PromptPackGrid({ prompts, onEdit, onChanged }: PromptPackGridProps) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("ทั้งหมด");
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const filteredPrompts = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    return prompts
      .filter((prompt) => category === "ทั้งหมด" || prompt.category === category)
      .filter((prompt) => {
        if (!normalizedQuery) return true;
        return [prompt.title, prompt.category, prompt.content, ...prompt.tags]
          .join(" ")
          .toLowerCase()
          .includes(normalizedQuery);
      })
      .sort((first, second) => Number(second.favorite) - Number(first.favorite));
  }, [category, prompts, query]);

  async function copyPrompt(prompt: AIPrompt) {
    await navigator.clipboard?.writeText(prompt.content);
    setCopiedId(prompt.id);
    window.setTimeout(() => setCopiedId(null), 1200);
  }

  return (
    <section className="rounded-2xl border border-white/12 bg-white/[0.05] p-4 shadow-[0_20px_70px_rgba(0,0,0,0.24)] backdrop-blur-2xl">
      <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-xs font-black uppercase tracking-[0.28em] text-[#009FD1]">Prompt Packs</p>
          <h2 className="mt-1 text-2xl font-black text-white">คลัง Prompt ใช้ซ้ำ</h2>
        </div>
        <div className="flex flex-col gap-2 sm:flex-row">
          <label className="relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-white/40" />
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="ค้นหา prompt, tag, หมวด..."
              className="min-h-11 w-full rounded-2xl border border-white/10 bg-[#0F1025]/75 pl-10 pr-4 text-sm text-white outline-none placeholder:text-white/35 focus:border-[#009FD1]/55 sm:w-72"
            />
          </label>
          <select
            value={category}
            onChange={(event) => setCategory(event.target.value)}
            className="min-h-11 rounded-2xl border border-white/10 bg-[#0F1025]/75 px-4 text-sm font-bold text-white outline-none focus:border-[#009FD1]/55"
          >
            <option>ทั้งหมด</option>
            {promptCategories.map((promptCategory) => (
              <option key={promptCategory}>{promptCategory}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="mt-5 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {filteredPrompts.map((prompt) => (
          <article
            key={prompt.id}
            className="flex min-h-72 flex-col rounded-2xl border border-white/10 bg-[#0F1025]/55 p-4 transition hover:-translate-y-1 hover:border-[#f05193]/35"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <span className="rounded-full border border-[#009FD1]/25 bg-[#009FD1]/10 px-3 py-1 text-xs font-black text-[#8be5ff]">
                  {prompt.category}
                </span>
                <h3 className="mt-3 text-lg font-black text-white">{prompt.title}</h3>
              </div>
              <button
                type="button"
                onClick={() => {
                  updatePrompt(prompt.id, { favorite: !prompt.favorite });
                  onChanged?.();
                }}
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-white/50 transition hover:text-white"
                aria-label="favorite prompt"
              >
                <Star className={prompt.favorite ? "h-4 w-4 fill-[#f05193] text-[#f05193]" : "h-4 w-4"} />
              </button>
            </div>
            <p className="mt-3 line-clamp-5 flex-1 text-sm leading-6 text-white/66">{prompt.content}</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {prompt.tags.slice(0, 4).map((tag) => (
                <span key={tag} className="rounded-full bg-white/7 px-2 py-1 text-[11px] font-bold text-white/50">
                  #{tag}
                </span>
              ))}
            </div>
            <div className="mt-4 grid grid-cols-3 gap-2">
              <button
                type="button"
                onClick={() => copyPrompt(prompt)}
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-white/8 text-xs font-black text-white transition hover:bg-white/12"
              >
                {copiedId === prompt.id ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                {copiedId === prompt.id ? "คัดลอกแล้ว" : "Copy"}
              </button>
              <button
                type="button"
                onClick={() => onEdit?.(prompt)}
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-white/8 text-xs font-black text-white transition hover:bg-white/12"
              >
                <PenLine className="h-4 w-4" />
                แก้
              </button>
              <button
                type="button"
                onClick={() => {
                  deletePrompt(prompt.id);
                  onChanged?.();
                }}
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-[#f05193]/20 bg-[#f05193]/10 text-xs font-black text-[#f7b3d0] transition hover:bg-[#f05193]/16"
              >
                <Trash2 className="h-4 w-4" />
                ลบ
              </button>
            </div>
          </article>
        ))}
      </div>

      {filteredPrompts.length === 0 ? (
        <div className="mt-5 rounded-2xl border border-dashed border-white/12 bg-white/[0.03] p-8 text-center text-white/52">
          ไม่พบ prompt ที่ตรงกับการค้นหา
        </div>
      ) : null}
    </section>
  );
}
