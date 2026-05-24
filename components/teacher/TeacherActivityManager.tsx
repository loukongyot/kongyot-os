"use client";

import { Archive, Bot, Plus } from "lucide-react";
import { useEffect, useState } from "react";
import { FuturisticCard, NeonButton } from "@/components/FuturisticCard";
import { addTeacherActivity, getTeacherActivities, promptPacks, updateTeacherActivity, type TeacherActivity } from "@/data/teacherWorkspaceStorage";

export function TeacherActivityManager() {
  const [activities, setActivities] = useState<TeacherActivity[]>([]);
  const [title, setTitle] = useState("ภารกิจสร้างตัวละคร AI");
  const [description, setDescription] = useState("ให้นักเรียนเลือก prompt blocks แล้วสร้างภาพการ์ตูนของตนเอง");
  const [classLevel, setClassLevel] = useState("ป.3");
  const [promptPackId, setPromptPackId] = useState(promptPacks[0].id);

  useEffect(() => {
    setActivities(getTeacherActivities());
  }, []);

  function createActivity() {
    setActivities(addTeacherActivity({ title, description, classLevel, promptPackId, status: "active" }));
  }

  function archiveActivity(activityId: string) {
    setActivities(updateTeacherActivity(activityId, { status: "archived" }));
  }

  return (
    <div className="space-y-6 pb-24 text-white lg:pb-0">
      <section className="rounded-[34px] border border-white/12 bg-[#16182D] p-6 shadow-glow sm:p-8">
        <p className="text-xs font-black uppercase tracking-[0.24em] text-kongyot-pink">AI Activities</p>
        <h1 className="mt-3 text-4xl font-black">สร้างกิจกรรม AI สำหรับห้องเรียน</h1>
        <p className="mt-3 max-w-3xl text-base font-semibold leading-8 text-white/64">จัด activity, prompt pack และระดับชั้นให้พร้อมส่งต่อไปยัง Student Creator</p>
      </section>

      <section className="grid gap-6 xl:grid-cols-[420px_1fr]">
        <FuturisticCard>
          <div className="mb-5 flex items-center gap-2">
            <Plus className="text-kongyot-pink" size={21} />
            <h2 className="text-2xl font-black">New Activity</h2>
          </div>
          <div className="grid gap-3">
            <Field label="ชื่อกิจกรรม" value={title} onChange={setTitle} />
            <label>
              <span className="text-xs font-black text-white/56">คำอธิบาย</span>
              <textarea value={description} onChange={(event) => setDescription(event.target.value)} className="mt-2 min-h-28 w-full rounded-[18px] border border-white/10 bg-white/10 px-4 py-3 text-sm font-bold leading-6 text-white outline-none" />
            </label>
            <div className="grid gap-3 sm:grid-cols-2">
              <label>
                <span className="text-xs font-black text-white/56">ชั้น</span>
                <select value={classLevel} onChange={(event) => setClassLevel(event.target.value)} className="mt-2 h-12 w-full rounded-[18px] border border-white/10 bg-white/10 px-4 text-sm font-bold text-white outline-none">
                  {["ป.1", "ป.2", "ป.3", "ป.4", "ป.5", "ป.6"].map((grade) => <option key={grade} className="text-slate-950">{grade}</option>)}
                </select>
              </label>
              <label>
                <span className="text-xs font-black text-white/56">Prompt Pack</span>
                <select value={promptPackId} onChange={(event) => setPromptPackId(event.target.value)} className="mt-2 h-12 w-full rounded-[18px] border border-white/10 bg-white/10 px-4 text-sm font-bold text-white outline-none">
                  {promptPacks.map((pack) => <option key={pack.id} value={pack.id} className="text-slate-950">{pack.title}</option>)}
                </select>
              </label>
            </div>
            <button type="button" onClick={createActivity} className="mt-2">
              <NeonButton><Plus size={17} /> สร้างกิจกรรม</NeonButton>
            </button>
          </div>
        </FuturisticCard>

        <div className="grid gap-4 md:grid-cols-2">
          {activities.map((activity) => {
            const pack = promptPacks.find((item) => item.id === activity.promptPackId);
            return (
              <FuturisticCard key={activity.id}>
                <div className="flex items-start justify-between gap-3">
                  <span className="grid h-12 w-12 place-items-center rounded-[20px] bg-white/10 text-kongyot-blue">
                    <Bot size={21} />
                  </span>
                  <span className="rounded-full bg-white/10 px-3 py-1 text-[11px] font-black text-white/60">{activity.status}</span>
                </div>
                <h2 className="mt-4 text-xl font-black">{activity.title}</h2>
                <p className="mt-2 text-sm font-semibold leading-6 text-white/58">{activity.description}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  <span className="rounded-full bg-kongyot-pink/14 px-3 py-1 text-[11px] font-black text-pink-100">{activity.classLevel}</span>
                  <span className="rounded-full bg-kongyot-blue/14 px-3 py-1 text-[11px] font-black text-cyan-100">{pack?.title ?? "Prompt Pack"}</span>
                </div>
                {activity.status !== "archived" ? (
                  <button type="button" onClick={() => archiveActivity(activity.id)} className="mt-5 inline-flex min-h-9 items-center gap-2 rounded-full bg-white/10 px-3 text-xs font-black text-white/62">
                    <Archive size={14} />
                    Archive
                  </button>
                ) : null}
              </FuturisticCard>
            );
          })}
        </div>
      </section>
    </div>
  );
}

function Field({ label, value, onChange }: { label: string; value: string; onChange: (value: string) => void }) {
  return (
    <label>
      <span className="text-xs font-black text-white/56">{label}</span>
      <input value={value} onChange={(event) => onChange(event.target.value)} className="mt-2 h-12 w-full rounded-[18px] border border-white/10 bg-white/10 px-4 text-sm font-bold text-white outline-none" />
    </label>
  );
}
