"use client";

import { CheckCircle2, Copy, Eye, FileArchive, ImageIcon, Palette, Send, Sparkles, Star, Wand2 } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import {
  addStudentWork,
  buildStudentPrompt,
  getStudentWorks,
  gradeLevels,
  promptBlocks,
  schoolArtStyles,
  studentWorkUpdatedEvent,
  updateStudentWork,
  type StudentWork,
  type StudentWorkStatus
} from "@/data/cartoonStudioStorage";
import { FuturisticCard, NeonButton } from "@/components/FuturisticCard";

const statusLabel: Record<StudentWorkStatus, string> = {
  draft: "แบบร่าง",
  submitted: "ส่งแล้ว",
  reviewing: "กำลังตรวจ",
  checked: "ตรวจแล้ว",
  archived: "เก็บถาวร"
};

const statusClass: Record<StudentWorkStatus, string> = {
  draft: "bg-amber-400/15 text-amber-200",
  submitted: "bg-kongyot-blue/18 text-cyan-100",
  reviewing: "bg-kongyot-purple/20 text-purple-100",
  checked: "bg-emerald-400/15 text-emerald-100",
  archived: "bg-slate-400/15 text-slate-200"
};

export function AICartoonStudioWorkspace() {
  const [works, setWorks] = useState<StudentWork[]>([]);
  const [studentName, setStudentName] = useState("นักเรียนตัวอย่าง");
  const [classLevel, setClassLevel] = useState("ป.3");
  const [room, setRoom] = useState("1");
  const [projectTitle, setProjectTitle] = useState("ภาพการ์ตูน AI ของฉัน");
  const [selected, setSelected] = useState({
    character: promptBlocks.characters[0],
    activity: promptBlocks.activities[0],
    place: promptBlocks.places[0],
    emotion: promptBlocks.emotions[0],
    weather: promptBlocks.weather[0],
    color: promptBlocks.colors[0],
    artStyle: promptBlocks.artStyles[0]
  });
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setWorks(getStudentWorks());

    function syncWorks() {
      setWorks(getStudentWorks());
    }

    window.addEventListener("storage", syncWorks);
    window.addEventListener(studentWorkUpdatedEvent, syncWorks);

    return () => {
      window.removeEventListener("storage", syncWorks);
      window.removeEventListener(studentWorkUpdatedEvent, syncWorks);
    };
  }, []);

  const generatedPrompt = useMemo(() => buildStudentPrompt(selected), [selected]);
  const stats = [
    { title: "ผลงานทั้งหมด", value: works.length },
    { title: "ส่งแล้ว", value: works.filter((work) => work.status === "submitted").length },
    { title: "แบบร่าง", value: works.filter((work) => work.status === "draft").length },
    { title: "ตรวจแล้ว", value: works.filter((work) => work.status === "checked").length }
  ];

  async function copyPrompt() {
    await navigator.clipboard.writeText(generatedPrompt);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1200);
  }

  function saveDraft(status: StudentWorkStatus = "draft") {
    const nextWorks = addStudentWork({
      studentName,
      classLevel,
      room,
      projectTitle,
      prompt: generatedPrompt,
      imageUrl: "",
      status,
      teacherComment: ""
    });
    setWorks(nextWorks);
  }

  return (
    <div className="space-y-6 text-white">
      <section className="relative overflow-hidden rounded-[36px] border border-white/12 bg-[#0F1025] p-6 shadow-glow sm:p-8">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_20%,rgba(240,81,147,0.34),transparent_28%),radial-gradient(circle_at_82%_18%,rgba(0,159,209,0.28),transparent_26%)]" />
        <div className="relative grid gap-6 xl:grid-cols-[1fr_420px]">
          <div>
            <p className="text-xs font-black uppercase tracking-[0.22em] text-kongyot-pink">AI Cartoon Studio</p>
            <h1 className="mt-3 text-4xl font-black leading-tight sm:text-5xl">สร้างการ์ตูน AI สำหรับเด็กและครู</h1>
            <p className="mt-4 max-w-3xl text-base font-semibold leading-8 text-white/70">
              เด็กเลือก prompt blocks แบบแตะการ์ด ครูจัดกิจกรรม ตรวจงาน และเก็บ draft/submission ในเครื่องก่อนเชื่อมระบบจริงภายหลัง
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <button type="button" onClick={() => saveDraft("draft")}>
                <NeonButton><FileArchive size={17} />บันทึก Draft</NeonButton>
              </button>
              <button type="button" onClick={() => saveDraft("submitted")}>
                <NeonButton className="from-kongyot-blue to-emerald-500"><Send size={17} />Submit งาน</NeonButton>
              </button>
            </div>
          </div>
          <FuturisticCard>
            <div className="grid grid-cols-2 gap-3">
              {stats.map((stat) => (
                <div key={stat.title} className="rounded-[22px] bg-white/8 p-4">
                  <p className="text-3xl font-black">{stat.value}</p>
                  <p className="mt-1 text-xs font-bold text-white/60">{stat.title}</p>
                </div>
              ))}
            </div>
          </FuturisticCard>
        </div>
      </section>

      <section className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
        <FuturisticCard>
          <div className="mb-5 flex items-center gap-2">
            <Sparkles className="text-kongyot-pink" size={20} />
            <h2 className="text-2xl font-black">Student Mode</h2>
          </div>

          <div className="grid gap-3 sm:grid-cols-3">
            <Input label="ชื่อนักเรียน" value={studentName} onChange={setStudentName} />
            <label className="block">
              <span className="text-xs font-black text-white/60">ระดับชั้น</span>
              <select value={classLevel} onChange={(event) => setClassLevel(event.target.value)} className="mt-2 h-12 w-full rounded-[16px] border border-white/10 bg-white/10 px-3 text-sm font-bold text-white outline-none">
                {gradeLevels.map((grade) => <option key={grade} className="text-slate-950">{grade}</option>)}
              </select>
            </label>
            <Input label="ห้อง" value={room} onChange={setRoom} />
          </div>
          <Input label="ชื่อผลงาน" value={projectTitle} onChange={setProjectTitle} className="mt-3" />

          <div className="mt-5 grid gap-5">
            <PromptBlock title="Characters" items={promptBlocks.characters} value={selected.character} onSelect={(value) => setSelected({ ...selected, character: value })} />
            <PromptBlock title="Activities" items={promptBlocks.activities} value={selected.activity} onSelect={(value) => setSelected({ ...selected, activity: value })} />
            <PromptBlock title="Places" items={promptBlocks.places} value={selected.place} onSelect={(value) => setSelected({ ...selected, place: value })} />
            <PromptBlock title="Emotions" items={promptBlocks.emotions} value={selected.emotion} onSelect={(value) => setSelected({ ...selected, emotion: value })} />
            <PromptBlock title="Weather" items={promptBlocks.weather} value={selected.weather} onSelect={(value) => setSelected({ ...selected, weather: value })} />
            <PromptBlock title="Colors" items={promptBlocks.colors} value={selected.color} onSelect={(value) => setSelected({ ...selected, color: value })} />
          </div>
        </FuturisticCard>

        <div className="space-y-6">
          <FuturisticCard>
            <div className="mb-4 flex items-center gap-2">
              <Palette className="text-kongyot-blue" size={20} />
              <h2 className="text-xl font-black">School Art Style</h2>
            </div>
            <div className="grid gap-3">
              {schoolArtStyles.map((style) => (
                <button
                  key={style.title}
                  type="button"
                  onClick={() => setSelected({ ...selected, artStyle: style.title })}
                  className={`rounded-[20px] border p-4 text-left transition hover:scale-[1.01] ${selected.artStyle === style.title ? "border-kongyot-pink bg-kongyot-pink/15 shadow-glow" : "border-white/10 bg-white/8"}`}
                >
                  <h3 className="font-black">{style.title}</h3>
                  <p className="mt-1 text-sm font-semibold leading-6 text-white/60">{style.description}</p>
                </button>
              ))}
            </div>
          </FuturisticCard>

          <FuturisticCard>
            <div className="mb-4 flex items-center justify-between gap-3">
              <h2 className="text-xl font-black">Generated Prompt</h2>
              <button type="button" onClick={copyPrompt} className="inline-flex rounded-full bg-white/10 px-3 py-2 text-xs font-black text-white">
                {copied ? <CheckCircle2 size={15} /> : <Copy size={15} />}
                <span className="ml-1">{copied ? "Copied" : "Copy"}</span>
              </button>
            </div>
            <p className="rounded-[20px] bg-white/8 p-4 text-sm font-semibold leading-7 text-white/72">{generatedPrompt}</p>
          </FuturisticCard>
        </div>
      </section>

      <section className="grid gap-6 xl:grid-cols-[0.9fr_1.1fr]">
        <FuturisticCard>
          <h2 className="mb-4 text-2xl font-black">Teacher Mode</h2>
          <div className="grid gap-3 sm:grid-cols-2">
            {stats.map((stat) => (
              <div key={stat.title} className="rounded-[22px] bg-white/8 p-4">
                <p className="text-2xl font-black">{stat.value}</p>
                <p className="mt-1 text-xs font-bold text-white/60">{stat.title}</p>
              </div>
            ))}
          </div>
          <div className="mt-5 grid gap-2">
            {works.slice(0, 5).map((work) => (
              <WorkRow key={work.id} work={work} onUpdate={(status) => setWorks(updateStudentWork(work.id, { status }))} />
            ))}
          </div>
        </FuturisticCard>

        <FuturisticCard>
          <h2 className="mb-4 text-2xl font-black">Gallery / Drafts / Submissions</h2>
          <div className="grid gap-3 md:grid-cols-2">
            {works.map((work) => (
              <article key={work.id} className="rounded-[24px] border border-white/10 bg-white/8 p-4">
                <div className="mb-3 grid aspect-video place-items-center rounded-[20px] bg-gradient-to-br from-kongyot-pink/20 via-kongyot-blue/10 to-kongyot-purple/20">
                  <ImageIcon size={38} className="text-white/70" />
                </div>
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-black">{work.projectTitle}</h3>
                  <StatusBadge status={work.status} />
                </div>
                <p className="mt-1 text-xs font-bold text-white/50">{work.studentName} • {work.classLevel}/{work.room}</p>
                <p className="mt-3 line-clamp-2 text-xs font-semibold leading-5 text-white/60">{work.prompt}</p>
              </article>
            ))}
          </div>
        </FuturisticCard>
      </section>
    </div>
  );
}

function Input({ label, value, onChange, className = "" }: { label: string; value: string; onChange: (value: string) => void; className?: string }) {
  return (
    <label className={`block ${className}`}>
      <span className="text-xs font-black text-white/60">{label}</span>
      <input value={value} onChange={(event) => onChange(event.target.value)} className="mt-2 h-12 w-full rounded-[16px] border border-white/10 bg-white/10 px-3 text-sm font-bold text-white outline-none placeholder:text-white/30" />
    </label>
  );
}

function PromptBlock({ title, items, value, onSelect }: { title: string; items: string[]; value: string; onSelect: (value: string) => void }) {
  return (
    <div>
      <h3 className="mb-2 text-sm font-black text-white/70">{title}</h3>
      <div className="flex gap-2 overflow-x-auto pb-1">
        {items.map((item) => (
          <button key={item} type="button" onClick={() => onSelect(item)} className={`min-h-11 shrink-0 rounded-[16px] px-4 py-2 text-sm font-black transition ${value === item ? "bg-kongyot-pink text-white shadow-glow" : "bg-white/10 text-white/72 hover:bg-white/16"}`}>
            {item}
          </button>
        ))}
      </div>
    </div>
  );
}

function WorkRow({ work, onUpdate }: { work: StudentWork; onUpdate: (status: StudentWorkStatus) => void }) {
  return (
    <div className="flex items-center justify-between gap-3 rounded-[20px] bg-white/8 p-3">
      <div className="min-w-0">
        <p className="truncate text-sm font-black">{work.projectTitle}</p>
        <p className="mt-1 text-xs font-bold text-white/50">{work.studentName}</p>
      </div>
      <div className="flex items-center gap-2">
        <StatusBadge status={work.status} />
        <button type="button" onClick={() => onUpdate("checked")} className="grid h-9 w-9 place-items-center rounded-full bg-emerald-400/15 text-emerald-100">
          <Eye size={15} />
        </button>
      </div>
    </div>
  );
}

function StatusBadge({ status }: { status: StudentWorkStatus }) {
  return <span className={`rounded-full px-2.5 py-1 text-[11px] font-black ${statusClass[status]}`}>{statusLabel[status]}</span>;
}
