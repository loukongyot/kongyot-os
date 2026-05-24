"use client";

import Link from "next/link";
import { Bot, CheckCircle2, ClipboardCheck, Copy, ExternalLink, FileDown, GalleryHorizontalEnd, Library, Plus, Send, Sparkles } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { FuturisticCard, NeonButton } from "@/components/FuturisticCard";
import { getStudentWorks, updateStudentWork, type StudentWork, type StudentWorkStatus } from "@/data/cartoonStudioStorage";
import {
  addTeacherActivity,
  getPromptBlocksSummary,
  getTeacherActivities,
  promptPacks,
  teacherActivitiesUpdatedEvent,
  workspaceConnections,
  type TeacherActivity
} from "@/data/teacherWorkspaceStorage";

const statusLabel: Record<StudentWorkStatus, string> = {
  draft: "Draft",
  submitted: "Submitted",
  reviewing: "Reviewing",
  checked: "Checked",
  archived: "Archived"
};

export function TeacherDashboard() {
  const [works, setWorks] = useState<StudentWork[]>([]);
  const [activities, setActivities] = useState<TeacherActivity[]>([]);
  const [activityTitle, setActivityTitle] = useState("การ์ตูนความฝันของฉัน");
  const [classLevel, setClassLevel] = useState("ป.3");
  const [promptPackId, setPromptPackId] = useState(promptPacks[0].id);
  const [copiedPack, setCopiedPack] = useState<string | null>(null);

  useEffect(() => {
    sync();

    function sync() {
      setWorks(getStudentWorks());
      setActivities(getTeacherActivities());
    }

    window.addEventListener("storage", sync);
    window.addEventListener(teacherActivitiesUpdatedEvent, sync);
    window.addEventListener("kongyot-os-student-work-updated", sync);
    return () => {
      window.removeEventListener("storage", sync);
      window.removeEventListener(teacherActivitiesUpdatedEvent, sync);
      window.removeEventListener("kongyot-os-student-work-updated", sync);
    };
  }, []);

  const stats = [
    { title: "กิจกรรม", value: activities.length, icon: Bot },
    { title: "รอตรวจ", value: works.filter((work) => work.status === "submitted" || work.status === "reviewing").length, icon: ClipboardCheck },
    { title: "Drafts", value: works.filter((work) => work.status === "draft").length, icon: Sparkles },
    { title: "ตรวจแล้ว", value: works.filter((work) => work.status === "checked").length, icon: CheckCircle2 }
  ];
  const promptSummary = useMemo(() => getPromptBlocksSummary(), []);

  function createActivity() {
    const selectedPack = promptPacks.find((pack) => pack.id === promptPackId) ?? promptPacks[0];
    setActivities(addTeacherActivity({
      title: activityTitle,
      description: selectedPack.description,
      classLevel,
      promptPackId,
      status: "active"
    }));
  }

  function markWork(workId: string, status: StudentWorkStatus) {
    setWorks(updateStudentWork(workId, { status }));
  }

  async function copyPack(packId: string) {
    const pack = promptPacks.find((item) => item.id === packId);
    if (!pack) return;
    await navigator.clipboard.writeText(pack.prompts.join("\n\n"));
    setCopiedPack(packId);
    window.setTimeout(() => setCopiedPack(null), 1200);
  }

  function exportReport() {
    const report = {
      exportedAt: new Date().toISOString(),
      activities,
      submissions: works
    };
    const blob = new Blob([JSON.stringify(report, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "kongyot-teacher-report.json";
    link.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="space-y-6 pb-24 text-white lg:pb-0">
      <section className="grid gap-5 xl:grid-cols-[1fr_340px]">
        <div className="relative overflow-hidden rounded-[34px] border border-white/12 bg-[#16182D] p-6 shadow-glow sm:p-8">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_15%_20%,rgba(240,81,147,0.2),transparent_30%),radial-gradient(circle_at_88%_10%,rgba(0,159,209,0.18),transparent_26%)]" />
          <div className="relative">
            <p className="text-xs font-black uppercase tracking-[0.24em] text-kongyot-pink">Teacher Workspace</p>
            <h1 className="mt-3 max-w-4xl text-4xl font-black leading-tight sm:text-5xl">ห้องทำงานครูสำหรับกิจกรรม AI และผลงานนักเรียน</h1>
            <p className="mt-4 max-w-3xl text-base font-semibold leading-8 text-white/68">
              จัดกิจกรรม ตรวจ submissions เปิด prompt packs และเข้าถึง Google Workspace แบบเร็ว โดยยังไม่เชื่อม API จริง
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href="/student/create">
                <NeonButton><Send size={17} /> เปิด Student Creator</NeonButton>
              </Link>
              <button type="button" onClick={exportReport}>
                <NeonButton className="from-kongyot-blue to-emerald-500"><FileDown size={17} /> Export Report</NeonButton>
              </button>
            </div>
          </div>
        </div>

        <FuturisticCard>
          <h2 className="text-xl font-black">Prompt Blocks</h2>
          <div className="mt-4 grid grid-cols-2 gap-3">
            {Object.entries(promptSummary).map(([key, value]) => (
              <div key={key} className="rounded-[20px] bg-white/8 p-4">
                <p className="text-3xl font-black">{value}</p>
                <p className="text-xs font-bold capitalize text-white/52">{key}</p>
              </div>
            ))}
          </div>
        </FuturisticCard>
      </section>

      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <FuturisticCard key={stat.title}>
              <Icon className="text-kongyot-blue" size={24} />
              <p className="mt-4 text-4xl font-black">{stat.value}</p>
              <p className="text-sm font-bold text-white/58">{stat.title}</p>
            </FuturisticCard>
          );
        })}
      </section>

      <section className="grid gap-6 xl:grid-cols-[0.9fr_1.1fr]">
        <FuturisticCard>
          <div className="mb-5 flex items-center gap-2">
            <Plus className="text-kongyot-pink" size={21} />
            <h2 className="text-2xl font-black">Create Activity</h2>
          </div>
          <div className="grid gap-3">
            <label>
              <span className="text-xs font-black text-white/56">ชื่อกิจกรรม</span>
              <input value={activityTitle} onChange={(event) => setActivityTitle(event.target.value)} className="mt-2 h-12 w-full rounded-[18px] border border-white/10 bg-white/10 px-4 text-sm font-bold text-white outline-none" />
            </label>
            <div className="grid gap-3 sm:grid-cols-2">
              <label>
                <span className="text-xs font-black text-white/56">ระดับชั้น</span>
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
          <div className="mt-5 space-y-2">
            {activities.slice(0, 4).map((activity) => (
              <div key={activity.id} className="rounded-[18px] bg-white/8 p-3">
                <p className="font-black">{activity.title}</p>
                <p className="text-xs font-bold text-white/48">{activity.classLevel} • {activity.status}</p>
              </div>
            ))}
          </div>
        </FuturisticCard>

        <FuturisticCard>
          <div className="mb-5 flex items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <ClipboardCheck className="text-kongyot-blue" size={21} />
              <h2 className="text-2xl font-black">Submissions</h2>
            </div>
            <Link href="/teacher/submissions" className="rounded-full bg-white/10 px-3 py-2 text-xs font-black text-white/64">ดูทั้งหมด</Link>
          </div>
          <div className="grid gap-3">
            {works.slice(0, 6).map((work) => (
              <article key={work.id} className="rounded-[22px] border border-white/10 bg-white/8 p-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="min-w-0">
                    <h3 className="truncate font-black">{work.projectTitle}</h3>
                    <p className="mt-1 text-xs font-bold text-white/48">{work.studentName} • {work.classLevel}/{work.room}</p>
                  </div>
                  <span className="rounded-full bg-kongyot-pink/14 px-3 py-1 text-[11px] font-black text-pink-100">{statusLabel[work.status]}</span>
                </div>
                <p className="mt-3 line-clamp-2 text-xs font-semibold leading-5 text-white/54">{work.prompt}</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  <button type="button" onClick={() => markWork(work.id, "reviewing")} className="rounded-full bg-kongyot-blue/14 px-3 py-1.5 text-xs font-black text-cyan-100">Review</button>
                  <button type="button" onClick={() => markWork(work.id, "checked")} className="rounded-full bg-emerald-400/14 px-3 py-1.5 text-xs font-black text-emerald-100">Checked</button>
                </div>
              </article>
            ))}
          </div>
        </FuturisticCard>
      </section>

      <section className="grid gap-6 xl:grid-cols-[1fr_0.9fr]">
        <FuturisticCard>
          <div className="mb-5 flex items-center gap-2">
            <Library className="text-kongyot-pink" size={21} />
            <h2 className="text-2xl font-black">Prompt Packs</h2>
          </div>
          <div className="grid gap-3 md:grid-cols-3">
            {promptPacks.map((pack) => (
              <article key={pack.id} className="rounded-[22px] bg-white/8 p-4">
                <p className="text-xs font-black text-kongyot-blue">{pack.category}</p>
                <h3 className="mt-2 font-black">{pack.title}</h3>
                <p className="mt-2 min-h-12 text-xs font-semibold leading-5 text-white/52">{pack.description}</p>
                <button type="button" onClick={() => copyPack(pack.id)} className="mt-4 inline-flex min-h-9 items-center gap-2 rounded-full bg-white/10 px-3 text-xs font-black text-white/72">
                  <Copy size={14} />
                  {copiedPack === pack.id ? "Copied" : "Copy"}
                </button>
              </article>
            ))}
          </div>
        </FuturisticCard>

        <FuturisticCard>
          <div className="mb-5 flex items-center gap-2">
            <GalleryHorizontalEnd className="text-kongyot-blue" size={21} />
            <h2 className="text-2xl font-black">Workspace Links</h2>
          </div>
          <div className="grid gap-2 sm:grid-cols-2">
            {workspaceConnections.slice(0, 8).map((connection) => (
              <a key={connection.id} href={connection.href} target="_blank" rel="noreferrer" className="rounded-[18px] border border-white/10 bg-white/8 p-3 transition hover:bg-white/12">
                <div className="flex items-center justify-between gap-2">
                  <p className="font-black">{connection.title}</p>
                  <ExternalLink size={15} className="text-white/42" />
                </div>
                <p className="mt-1 text-[11px] font-bold text-white/44">{connection.status}</p>
              </a>
            ))}
          </div>
        </FuturisticCard>
      </section>
    </div>
  );
}
