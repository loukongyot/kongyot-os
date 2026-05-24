"use client";

import { Copy, Search, Star, Wand2 } from "lucide-react";
import { useMemo, useState } from "react";
import { FuturisticCard, NeonButton } from "@/components/FuturisticCard";
import { promptBlocks, schoolArtStyles } from "@/data/cartoonStudioStorage";
import { getFavorites, productivityPrompts, toggleFavoriteItem } from "@/data/productivityStorage";
import { teacherPromptCategories } from "@/data/teachingHub";

const generatedPromptCards = [
  ...productivityPrompts.map((prompt) => ({ id: `base:${prompt.id}`, title: prompt.title, category: "Productivity", prompt: prompt.prompt, tags: prompt.tags })),
  ...teacherPromptCategories.map((prompt, index) => ({ id: `teacher:${index}`, title: `Prompt ${prompt.category}`, category: prompt.category, prompt: prompt.prompt, tags: [prompt.category, "Teacher", "AI"] })),
  ...schoolArtStyles.map((style) => ({ id: `style:${style.title}`, title: style.title, category: "Style", prompt: `Create an educational illustration in ${style.title}. ${style.description}`, tags: ["Art Style", "Cartoon", "AI"] })),
  ...Object.entries(promptBlocks).flatMap(([category, values]) =>
    values.map((value) => ({
      id: `block:${category}:${value}`,
      title: value,
      category,
      prompt: `Use this prompt block in a student-friendly AI cartoon prompt: ${value}`,
      tags: [category, "Prompt Block", "Student"]
    }))
  )
];

const categories = ["ทั้งหมด", "Worksheet", "Quiz", "Rubric", "Vocabulary", "Storytelling", "Classroom activity", "Infographic", "Style", "characters", "activities", "places"];

export function PromptLibraryWorkspace() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("ทั้งหมด");
  const [favorites, setFavorites] = useState<string[]>(() => getFavorites());
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const prompts = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    return generatedPromptCards.filter((prompt) => {
      const matchesCategory = category === "ทั้งหมด" || prompt.category === category;
      const searchable = [prompt.title, prompt.category, prompt.prompt, ...prompt.tags].join(" ").toLowerCase();
      return matchesCategory && (!normalizedQuery || searchable.includes(normalizedQuery));
    });
  }, [category, query]);

  async function copyPrompt(id: string, prompt: string) {
    await navigator.clipboard.writeText(prompt);
    setCopiedId(id);
    window.setTimeout(() => setCopiedId(null), 1200);
  }

  function toggleFavorite(id: string) {
    setFavorites(toggleFavoriteItem(`prompt-library:${id}`));
  }

  return (
    <div className="space-y-6 text-white">
      <section className="relative overflow-hidden rounded-[36px] border border-white/12 bg-[#0F1025] p-6 shadow-glow sm:p-8">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_20%,rgba(107,80,149,0.34),transparent_28%),radial-gradient(circle_at_86%_12%,rgba(240,81,147,0.24),transparent_26%)]" />
        <div className="relative max-w-4xl">
          <p className="text-xs font-black uppercase tracking-[0.24em] text-kongyot-pink">Prompt Library</p>
          <h1 className="mt-3 text-4xl font-black sm:text-5xl">คลัง Prompt สำหรับครู เด็ก และงานสร้างสรรค์</h1>
          <p className="mt-4 text-base font-semibold leading-8 text-white/66">
            ค้นหา กดดาว และคัดลอกพร้อมต์ได้ทันที รองรับ AI Cartoon Studio, ใบงาน, แบบทดสอบ, rubric, vocabulary และไอเดียห้องเรียน
          </p>
        </div>
      </section>

      <FuturisticCard>
        <div className="grid gap-3 lg:grid-cols-[1fr_auto]">
          <label className="flex min-h-14 items-center gap-3 rounded-[20px] border border-white/10 bg-white/8 px-4">
            <Search size={19} className="text-white/52" />
            <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="ค้นหา prompt, tag, style, subject..." className="min-w-0 flex-1 bg-transparent text-sm font-bold text-white outline-none placeholder:text-white/36" />
          </label>
          <div className="flex gap-2 overflow-x-auto pb-1">
            {categories.map((item) => (
              <button key={item} type="button" onClick={() => setCategory(item)} className={`min-h-12 shrink-0 rounded-[18px] px-4 text-sm font-black transition ${category === item ? "bg-kongyot-pink text-white shadow-glow" : "bg-white/10 text-white/64 hover:bg-white/14"}`}>
                {item}
              </button>
            ))}
          </div>
        </div>
      </FuturisticCard>

      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {prompts.map((prompt) => {
          const favoriteId = `prompt-library:${prompt.id}`;
          return (
            <FuturisticCard key={prompt.id} className="min-h-72">
              <div className="flex items-start justify-between gap-3">
                <span className="grid h-12 w-12 place-items-center rounded-[20px] bg-white/10 text-kongyot-pink">
                  <Wand2 size={21} />
                </span>
                <button type="button" onClick={() => toggleFavorite(prompt.id)} className={`grid h-10 w-10 place-items-center rounded-full ${favorites.includes(favoriteId) ? "bg-kongyot-pink/15 text-kongyot-pink" : "bg-white/10 text-white/44"}`}>
                  <Star size={16} />
                </button>
              </div>
              <p className="mt-4 text-xs font-black uppercase tracking-[0.14em] text-kongyot-blue">{prompt.category}</p>
              <h2 className="mt-2 text-xl font-black">{prompt.title}</h2>
              <p className="mt-3 line-clamp-3 text-sm font-semibold leading-6 text-white/58">{prompt.prompt}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {prompt.tags.slice(0, 3).map((tag) => <span key={tag} className="rounded-full bg-white/10 px-2.5 py-1 text-[11px] font-black text-white/52">{tag}</span>)}
              </div>
              <button type="button" onClick={() => copyPrompt(prompt.id, prompt.prompt)} className="mt-5">
                <NeonButton><Copy size={16} /> {copiedId === prompt.id ? "คัดลอกแล้ว" : "Copy"}</NeonButton>
              </button>
            </FuturisticCard>
          );
        })}
      </section>
    </div>
  );
}
