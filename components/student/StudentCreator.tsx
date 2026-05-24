"use client";

import { ArrowLeft, ArrowRight, CheckCircle2, Copy, FileArchive, ImageIcon, Send, Sparkles } from "lucide-react";
import { useMemo, useState } from "react";
import { addStudentWork, buildStudentPrompt, promptBlocks, schoolArtStyles, type StudentWorkStatus } from "@/data/cartoonStudioStorage";

const steps = [
  { key: "character", title: "เลือกตัวละคร", helper: "อยากให้ใครอยู่ในภาพ?", items: promptBlocks.characters },
  { key: "activity", title: "เลือกกิจกรรม", helper: "ตัวละครกำลังทำอะไร?", items: promptBlocks.activities },
  { key: "place", title: "เลือกสถานที่", helper: "เรื่องนี้เกิดที่ไหน?", items: promptBlocks.places },
  { key: "emotion", title: "เลือกอารมณ์", helper: "ภาพควรรู้สึกแบบไหน?", items: promptBlocks.emotions },
  { key: "weather", title: "เลือกแสงและอากาศ", helper: "ให้บรรยากาศเป็นอย่างไร?", items: promptBlocks.weather },
  { key: "color", title: "เลือกสี", helper: "ชอบโทนสีแบบไหน?", items: promptBlocks.colors },
  { key: "artStyle", title: "เลือกสไตล์ภาพ", helper: "อยากให้ภาพออกมาแนวไหน?", items: schoolArtStyles.map((style) => style.title) },
  { key: "preview", title: "ดู Prompt ของฉัน", helper: "พร้อมบันทึกหรือส่งงานแล้ว", items: [] }
] as const;

const styleGradient: Record<string, string> = {
  "Sukrutai Korean Storybook": "from-pink-300/30 to-orange-200/20",
  "Cute Chibi World": "from-fuchsia-300/30 to-sky-200/20",
  "Pixar Adventure": "from-blue-300/30 to-emerald-200/20",
  "Watercolor Dream": "from-cyan-200/30 to-purple-200/20",
  "Future AI World": "from-kongyot-blue/30 to-kongyot-purple/30"
};

export function StudentCreator({ mode = "create" }: { mode?: "home" | "create" | "drafts" | "works" }) {
  const [stepIndex, setStepIndex] = useState(mode === "create" ? 0 : 7);
  const [studentName, setStudentName] = useState("นักเรียน");
  const [classLevel, setClassLevel] = useState("ป.3");
  const [room, setRoom] = useState("1");
  const [projectTitle, setProjectTitle] = useState("การ์ตูน AI ของฉัน");
  const [selected, setSelected] = useState<Record<string, string>>({
    character: promptBlocks.characters[0],
    activity: promptBlocks.activities[0],
    place: promptBlocks.places[0],
    emotion: promptBlocks.emotions[0],
    weather: promptBlocks.weather[0],
    color: promptBlocks.colors[0],
    artStyle: schoolArtStyles[0].title
  });
  const [saved, setSaved] = useState<StudentWorkStatus | null>(null);
  const [copied, setCopied] = useState(false);

  const currentStep = steps[stepIndex];
  const generatedPrompt = useMemo(() => buildStudentPrompt(selected), [selected]);
  const progress = Math.round(((stepIndex + 1) / steps.length) * 100);

  async function copyPrompt() {
    await navigator.clipboard.writeText(generatedPrompt);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1200);
  }

  function saveWork(status: StudentWorkStatus) {
    addStudentWork({
      studentName,
      classLevel,
      room,
      projectTitle,
      prompt: generatedPrompt,
      imageUrl: "",
      status,
      teacherComment: ""
    });
    setSaved(status);
    window.setTimeout(() => setSaved(null), 1400);
  }

  if (mode === "home") {
    return <StudentHome />;
  }

  return (
    <div className="mx-auto flex min-h-[calc(100vh-104px)] max-w-6xl flex-col justify-center py-4">
      <section className="relative overflow-hidden rounded-[36px] border border-white/12 bg-white/[0.07] p-4 shadow-glow backdrop-blur-2xl sm:p-6 lg:p-8">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_16%_12%,rgba(240,81,147,0.22),transparent_28%),radial-gradient(circle_at_88%_8%,rgba(0,159,209,0.2),transparent_28%)]" />
        <div className="relative">
          <div className="mb-5 grid gap-3 lg:grid-cols-[1fr_auto] lg:items-center">
            <div>
              <p className="text-xs font-black uppercase tracking-[0.22em] text-kongyot-pink">Step {stepIndex + 1} / {steps.length}</p>
              <h1 className="mt-2 text-3xl font-black leading-tight sm:text-5xl">{currentStep.title}</h1>
              <p className="mt-2 text-base font-bold text-white/60">{currentStep.helper}</p>
            </div>
            <div className="rounded-[22px] border border-white/10 bg-white/8 p-3">
              <div className="h-2 w-full rounded-full bg-white/10 lg:w-56">
                <div className="h-full rounded-full bg-gradient-to-r from-kongyot-pink to-kongyot-blue" style={{ width: `${progress}%` }} />
              </div>
              <p className="mt-2 text-right text-xs font-black text-white/54">{progress}%</p>
            </div>
          </div>

          {stepIndex === 0 ? (
            <div className="mb-5 grid gap-3 rounded-[26px] border border-white/10 bg-white/8 p-4 sm:grid-cols-4">
              <StudentField label="ชื่อ" value={studentName} onChange={setStudentName} />
              <StudentField label="ชั้น" value={classLevel} onChange={setClassLevel} />
              <StudentField label="ห้อง" value={room} onChange={setRoom} />
              <StudentField label="ชื่อผลงาน" value={projectTitle} onChange={setProjectTitle} />
            </div>
          ) : null}

          {currentStep.key === "preview" ? (
            <PreviewPanel prompt={generatedPrompt} copied={copied} saved={saved} onCopy={copyPrompt} onSave={() => saveWork("draft")} onSubmit={() => saveWork("submitted")} />
          ) : (
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {currentStep.items.map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => setSelected({ ...selected, [currentStep.key]: item })}
                  className={`group min-h-36 rounded-[28px] border p-5 text-left transition hover:-translate-y-1 hover:scale-[1.01] ${
                    selected[currentStep.key] === item ? "border-kongyot-pink bg-kongyot-pink/18 shadow-glow" : "border-white/10 bg-white/8"
                  }`}
                >
                  <div className={`mb-4 grid h-16 w-16 place-items-center rounded-[24px] bg-gradient-to-br ${styleGradient[item] ?? "from-white/16 to-kongyot-blue/12"}`}>
                    <Sparkles className="text-white" size={25} />
                  </div>
                  <p className="text-xl font-black">{item}</p>
                  <p className="mt-2 text-sm font-bold text-white/50">{selected[currentStep.key] === item ? "เลือกแล้ว" : "แตะเพื่อเลือก"}</p>
                </button>
              ))}
            </div>
          )}

          <div className="mt-6 flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => setStepIndex(Math.max(0, stepIndex - 1))}
              disabled={stepIndex === 0}
              className="inline-flex min-h-12 items-center gap-2 rounded-full bg-white/10 px-5 text-sm font-black text-white/70 disabled:opacity-35"
            >
              <ArrowLeft size={17} />
              ย้อนกลับ
            </button>
            <button
              type="button"
              onClick={() => setStepIndex(Math.min(steps.length - 1, stepIndex + 1))}
              disabled={stepIndex === steps.length - 1}
              className="inline-flex min-h-12 items-center gap-2 rounded-full bg-gradient-to-r from-kongyot-pink to-kongyot-blue px-6 text-sm font-black text-white shadow-glow disabled:opacity-35"
            >
              ต่อไป
              <ArrowRight size={17} />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}

function StudentHome() {
  return (
    <div className="mx-auto flex min-h-[calc(100vh-104px)] max-w-5xl flex-col justify-center py-8 text-center">
      <div className="rounded-[38px] border border-white/12 bg-white/[0.07] p-8 shadow-glow backdrop-blur-2xl">
        <div className="mx-auto grid h-24 w-24 place-items-center rounded-[34px] bg-gradient-to-br from-kongyot-pink to-kongyot-blue shadow-glow">
          <Sparkles size={42} />
        </div>
        <h1 className="mt-6 text-4xl font-black leading-tight sm:text-6xl">สร้างการ์ตูน AI ของฉัน</h1>
        <p className="mx-auto mt-4 max-w-2xl text-lg font-bold leading-8 text-white/62">เลือกการ์ดทีละใบ แล้วระบบจะช่วยสร้าง prompt ให้อัตโนมัติ ไม่ต้องพิมพ์ยาว</p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <a href="/student/create" className="inline-flex min-h-14 items-center justify-center rounded-full bg-gradient-to-r from-kongyot-pink to-kongyot-blue px-7 text-base font-black text-white shadow-glow">
            เริ่มสร้างเลย
          </a>
          <a href="/student/my-works" className="inline-flex min-h-14 items-center justify-center rounded-full bg-white/10 px-7 text-base font-black text-white/70">
            ดูผลงานของฉัน
          </a>
        </div>
      </div>
    </div>
  );
}

function PreviewPanel({
  prompt,
  copied,
  saved,
  onCopy,
  onSave,
  onSubmit
}: {
  prompt: string;
  copied: boolean;
  saved: StudentWorkStatus | null;
  onCopy: () => void;
  onSave: () => void;
  onSubmit: () => void;
}) {
  return (
    <div className="grid gap-5 lg:grid-cols-[0.85fr_1.15fr]">
      <div className="grid min-h-72 place-items-center rounded-[30px] border border-white/10 bg-gradient-to-br from-kongyot-pink/20 via-kongyot-blue/10 to-kongyot-purple/20">
        <div className="text-center">
          <ImageIcon className="mx-auto text-white/70" size={64} />
          <p className="mt-4 text-lg font-black">Preview Card</p>
          <p className="mt-1 text-sm font-bold text-white/50">เอา prompt นี้ไปสร้างภาพในเครื่องมือ AI ได้เลย</p>
        </div>
      </div>
      <div className="rounded-[30px] border border-white/10 bg-white/8 p-5">
        <h2 className="text-2xl font-black">Prompt พร้อมใช้</h2>
        <p className="mt-4 rounded-[24px] bg-[#0F1025]/60 p-4 text-sm font-semibold leading-7 text-white/70">{prompt}</p>
        <div className="mt-5 flex flex-wrap gap-3">
          <button type="button" onClick={onCopy} className="inline-flex min-h-12 items-center gap-2 rounded-full bg-white/10 px-5 text-sm font-black text-white/72">
            {copied ? <CheckCircle2 size={17} /> : <Copy size={17} />}
            {copied ? "คัดลอกแล้ว" : "Copy Prompt"}
          </button>
          <button type="button" onClick={onSave} className="inline-flex min-h-12 items-center gap-2 rounded-full bg-kongyot-purple/30 px-5 text-sm font-black text-white">
            <FileArchive size={17} />
            Save Draft
          </button>
          <button type="button" onClick={onSubmit} className="inline-flex min-h-12 items-center gap-2 rounded-full bg-gradient-to-r from-kongyot-pink to-kongyot-blue px-5 text-sm font-black text-white shadow-glow">
            <Send size={17} />
            Submit
          </button>
        </div>
        {saved ? <p className="mt-4 rounded-full bg-emerald-400/14 px-4 py-2 text-sm font-black text-emerald-100">บันทึกเป็น {saved} แล้ว</p> : null}
      </div>
    </div>
  );
}

function StudentField({ label, value, onChange }: { label: string; value: string; onChange: (value: string) => void }) {
  return (
    <label className="text-left">
      <span className="text-xs font-black text-white/52">{label}</span>
      <input value={value} onChange={(event) => onChange(event.target.value)} className="mt-2 h-12 w-full rounded-[18px] border border-white/10 bg-white/10 px-4 text-sm font-bold text-white outline-none" />
    </label>
  );
}
