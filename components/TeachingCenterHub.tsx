"use client";

import { BookOpenCheck, Brain, ClipboardList, Code2, Copy, FileText, Lightbulb, MonitorSmartphone, Palette, Star } from "lucide-react";
import { useState } from "react";
import { FuturisticCard, NeonButton } from "@/components/FuturisticCard";
import { computerTeachingResources, educationNews, lessonDesignIdeas, teacherPromptCategories, teachingMedia } from "@/data/teachingHub";
import { getFavorites, toggleFavoriteItem } from "@/data/productivityStorage";

export function TeachingCenterHub() {
  const [favorites, setFavorites] = useState<string[]>(() => getFavorites());
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const stats = [
    { title: "AI Education News", value: educationNews.length, icon: Brain },
    { title: "Teaching Media", value: teachingMedia.length, icon: FileText },
    { title: "Lesson Ideas", value: lessonDesignIdeas.length, icon: ClipboardList },
    { title: "Computer Teaching", value: computerTeachingResources.length, icon: Code2 }
  ];

  async function copyPrompt(id: string, prompt: string) {
    await navigator.clipboard.writeText(prompt);
    setCopiedId(id);
    window.setTimeout(() => setCopiedId(null), 1200);
  }

  function toggleFavorite(id: string) {
    setFavorites(toggleFavoriteItem(id));
  }

  return (
    <div className="space-y-6 text-white">
      <section className="relative overflow-hidden rounded-[36px] border border-white/12 bg-[#0F1025] p-6 shadow-glow sm:p-8">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_20%,rgba(240,81,147,0.26),transparent_28%),radial-gradient(circle_at_80%_18%,rgba(0,159,209,0.24),transparent_26%)]" />
        <div className="relative max-w-4xl">
          <p className="text-xs font-black uppercase tracking-[0.24em] text-kongyot-pink">Teaching Center</p>
          <h1 className="mt-3 text-4xl font-black sm:text-5xl">AI Education Hub สำหรับครูยุคใหม่</h1>
          <p className="mt-4 text-base font-semibold leading-8 text-white/66">
            รวมข่าวการศึกษา ไอเดียบทเรียน สื่อสอน พร้อมต์ครู และห้องคอมพิวเตอร์ ให้เป็น dashboard เดียวที่เปิดแล้วใช้สอนได้ทันที
          </p>
        </div>
      </section>

      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {stats.map(({ title, value, icon: Icon }) => (
          <FuturisticCard key={title}>
            <Icon className="text-kongyot-blue" size={26} />
            <p className="mt-4 text-4xl font-black">{value}</p>
            <p className="mt-1 text-sm font-bold text-white/60">{title}</p>
          </FuturisticCard>
        ))}
      </section>

      <section className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
        <FuturisticCard>
          <div className="mb-5 flex items-center gap-2">
            <Lightbulb className="text-kongyot-pink" size={21} />
            <h2 className="text-2xl font-black">AI Education News</h2>
          </div>
          <div className="grid gap-3 md:grid-cols-2">
            {educationNews.map((news) => (
              <article key={news.title} className="rounded-[24px] border border-white/10 bg-white/8 p-5">
                <span className="rounded-full bg-kongyot-blue/14 px-3 py-1 text-[11px] font-black text-cyan-100">{news.category}</span>
                <h3 className="mt-4 text-lg font-black">{news.title}</h3>
                <p className="mt-2 text-sm font-semibold leading-6 text-white/58">{news.summary}</p>
              </article>
            ))}
          </div>
        </FuturisticCard>

        <FuturisticCard>
          <div className="mb-5 flex items-center gap-2">
            <BookOpenCheck className="text-kongyot-blue" size={21} />
            <h2 className="text-2xl font-black">Teaching Media Library</h2>
          </div>
          <div className="space-y-3">
            {teachingMedia.map((item) => (
              <div key={item.title} className="rounded-[22px] border border-white/10 bg-white/8 p-4">
                <div className="flex items-center justify-between gap-3">
                  <p className="font-black">{item.title}</p>
                  <span className="rounded-full bg-white/10 px-2.5 py-1 text-[11px] font-black text-white/58">{item.type}</span>
                </div>
                <p className="mt-1 text-xs font-bold text-white/50">{item.subject}</p>
              </div>
            ))}
          </div>
        </FuturisticCard>
      </section>

      <section className="grid gap-6 xl:grid-cols-[0.9fr_1.1fr]">
        <FuturisticCard>
          <div className="mb-5 flex items-center gap-2">
            <Palette className="text-kongyot-pink" size={21} />
            <h2 className="text-2xl font-black">Lesson Design Center</h2>
          </div>
          <div className="grid gap-3">
            {lessonDesignIdeas.map((idea, index) => (
              <article key={idea} className="rounded-[22px] bg-white/8 p-4">
                <p className="font-black">ไอเดียบทเรียน {index + 1}</p>
                <p className="mt-1 text-sm font-semibold leading-6 text-white/56">{idea}</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {["AI workflow", "Activity", "Classroom"].map((tag) => <span key={tag} className="rounded-full bg-white/10 px-2.5 py-1 text-[11px] font-black text-white/54">{tag}</span>)}
                </div>
              </article>
            ))}
          </div>
        </FuturisticCard>

        <FuturisticCard>
          <div className="mb-5 flex items-center gap-2">
            <MonitorSmartphone className="text-kongyot-blue" size={21} />
            <h2 className="text-2xl font-black">Prompt for Teachers</h2>
          </div>
          <div className="grid gap-3 md:grid-cols-2">
            {teacherPromptCategories.map((prompt, index) => (
              <article key={`${prompt.category}-${index}`} className="rounded-[24px] border border-white/10 bg-white/8 p-4">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-xs font-black text-kongyot-pink">{prompt.category}</p>
                    <h3 className="mt-1 font-black">Prompt {prompt.category}</h3>
                  </div>
                  <button type="button" onClick={() => toggleFavorite(`teacher-prompt:${prompt.category}`)} className={`grid h-10 w-10 place-items-center rounded-full ${favorites.includes(`teacher-prompt:${prompt.category}`) ? "bg-kongyot-pink/15 text-kongyot-pink" : "bg-white/10 text-white/48"}`}>
                    <Star size={16} />
                  </button>
                </div>
                <p className="mt-3 line-clamp-3 text-sm font-semibold leading-6 text-white/58">{prompt.prompt}</p>
                <button type="button" onClick={() => copyPrompt(prompt.category, prompt.prompt)} className="mt-4">
                  <NeonButton><Copy size={16} /> {copiedId === prompt.category ? "คัดลอกแล้ว" : "Copy prompt"}</NeonButton>
                </button>
              </article>
            ))}
          </div>
        </FuturisticCard>
      </section>

      <FuturisticCard>
        <h2 className="text-2xl font-black">Computer Teaching Section</h2>
        <div className="mt-5 grid gap-3 md:grid-cols-2 xl:grid-cols-4">
          {computerTeachingResources.map((resource) => (
            <div key={resource.title} className="rounded-[22px] bg-white/8 p-5">
              <p className="font-black">{resource.title}</p>
              <p className="mt-2 text-sm font-semibold leading-6 text-white/56">{resource.description}</p>
              <span className="mt-4 inline-flex rounded-full bg-kongyot-blue/14 px-3 py-1 text-[11px] font-black text-cyan-100">{resource.badge}</span>
            </div>
          ))}
        </div>
      </FuturisticCard>
    </div>
  );
}
