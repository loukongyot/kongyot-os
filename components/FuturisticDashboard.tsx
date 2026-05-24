"use client";

import Link from "next/link";
import {
  Archive,
  Bell,
  Bot,
  BrainCircuit,
  CalendarClock,
  CheckCircle2,
  ClipboardCheck,
  Database,
  FolderKanban,
  GraduationCap,
  LayoutGrid,
  Mail,
  Palette,
  Send,
  Sparkles,
  Table2,
  TerminalSquare,
  Wand2
} from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { FuturisticCard, NeonButton } from "@/components/FuturisticCard";
import { getProjects, getRecentActivity } from "@/data/projectStorage";
import { getStudentWorks } from "@/data/cartoonStudioStorage";
import type { Project } from "@/data/projects";

const toolCards = [
  { title: "AI Command", href: "/ai-command", icon: TerminalSquare, description: "ศูนย์สั่งงาน AI ส่วนตัว จดไอเดีย prompt และเปิด workflow เร็ว", glow: "from-kongyot-blue/42 to-kongyot-pink/22" },
  { title: "Prompt Lab", href: "/prompt-lab", icon: Wand2, description: "จัด prompt pack ค้นหา favorite และคัดลอกไปใช้ต่อได้ทันที", glow: "from-kongyot-pink/42 to-kongyot-purple/24" },
  { title: "Knowledge Feed", href: "/knowledge-feed", icon: BrainCircuit, description: "ฟีดความรู้ AI tools และ media design สำหรับบันทึกไว้ใช้ต่อ", glow: "from-kongyot-purple/42 to-kongyot-blue/20" },
  { title: "Workspace Center", href: "/workspace-center", icon: Database, description: "เปิด Gmail, Drive, Sheets, Forms, Canva และ ChatGPT จากจุดเดียว", glow: "from-kongyot-brown/34 to-kongyot-blue/22" },
  { title: "AI Cartoon Studio", href: "/ai-cartoon-studio", icon: Bot, description: "สร้างการ์ตูน AI ด้วย prompt blocks สำหรับเด็กและครู", glow: "from-kongyot-pink/45 to-kongyot-purple/30" },
  { title: "Teaching Center", href: "/teaching-center", icon: GraduationCap, description: "ศูนย์ออกแบบบทเรียน สื่อสอน และแรงบันดาลใจการศึกษา", glow: "from-kongyot-blue/38 to-kongyot-purple/25" },
  { title: "Prompt Library", href: "/prompt-library", icon: Wand2, description: "คลังพร้อมต์ค้นหาเร็ว คัดลอกง่าย และกดดาวได้", glow: "from-kongyot-purple/45 to-kongyot-pink/20" },
  { title: "Google Workspace", href: "/google-workspace", icon: Database, description: "ศูนย์ลิงก์ Gmail, Drive, Forms, Sheets และ Canva", glow: "from-kongyot-blue/35 to-emerald-400/18" },
  { title: "Creative Studio", href: "/creative-studio", icon: Palette, description: "พื้นที่เริ่มงานออกแบบ ภาพประกอบ แบนเนอร์ และ Canva", glow: "from-kongyot-brown/38 to-kongyot-pink/22" },
  { title: "Project Manager", href: "/projects", icon: FolderKanban, description: "จัดการโปรเจกต์ ลิงก์ โน้ต และทรัพยากรทั้งหมด", glow: "from-kongyot-pink/28 to-kongyot-blue/20" },
  { title: "Daily Tools", href: "/daily-tools", icon: ClipboardCheck, description: "เครื่องมือประจำวัน โน้ต ทางลัด และงานที่เปิดบ่อย", glow: "from-emerald-400/24 to-kongyot-blue/24" },
  { title: "Archive", href: "/files-links", icon: Archive, description: "ไฟล์ ลิงก์ เอกสาร และคลังอ้างอิงที่ต้องเก็บไว้", glow: "from-white/18 to-kongyot-purple/25" }
];

const workspaceStatus = [
  { title: "Gmail", detail: "Connected", icon: Mail, tone: "text-rose-200" },
  { title: "Drive", detail: "Connected", icon: FolderKanban, tone: "text-emerald-200" },
  { title: "Forms", detail: "Ready", icon: ClipboardCheck, tone: "text-purple-200" },
  { title: "Sheets", detail: "Ready", icon: Table2, tone: "text-cyan-200" },
  { title: "Canva", detail: "Ready", icon: Palette, tone: "text-sky-200" },
  { title: "AI Tools", detail: "Ready", icon: Sparkles, tone: "text-pink-200" }
];

const workflow = ["Gmail", "Drive", "Forms", "Sheets", "AI Tools", "Canva", "เผยแพร่"];

export function FuturisticDashboard() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [now, setNow] = useState<Date | null>(null);
  const [worksCount, setWorksCount] = useState({ draft: 0, submitted: 0, checked: 0 });

  useEffect(() => {
    setProjects(getProjects());
    const works = getStudentWorks();
    setWorksCount({
      draft: works.filter((work) => work.status === "draft").length,
      submitted: works.filter((work) => work.status === "submitted").length,
      checked: works.filter((work) => work.status === "checked").length
    });
    setNow(new Date());
    const timer = window.setInterval(() => setNow(new Date()), 30000);
    return () => window.clearInterval(timer);
  }, []);

  const recentActivity = useMemo(() => getRecentActivity(5), [projects]);
  const totalResources = projects.reduce((sum, project) => sum + project.resources.length, 0);
  const overview = [
    { title: "งานทั้งหมด", value: projects.length + worksCount.draft + worksCount.submitted, icon: LayoutGrid, tone: "from-kongyot-pink/30 to-white/6" },
    { title: "รอดำเนินการ", value: projects.filter((project) => project.status !== "complete").length, icon: CalendarClock, tone: "from-kongyot-purple/28 to-white/6" },
    { title: "Drafts", value: worksCount.draft, icon: Archive, tone: "from-amber-400/24 to-white/6" },
    { title: "Submitted", value: worksCount.submitted, icon: Send, tone: "from-kongyot-blue/26 to-white/6" },
    { title: "Completed", value: projects.filter((project) => project.status === "complete").length + worksCount.checked, icon: CheckCircle2, tone: "from-emerald-400/24 to-white/6" }
  ];

  return (
    <div className="space-y-6 text-white">
      <section className="grid gap-6 xl:grid-cols-[1fr_340px]">
        <div className="relative overflow-hidden rounded-[36px] border border-white/12 bg-[#0F1025] p-6 shadow-glow sm:p-8">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_20%,rgba(240,81,147,0.32),transparent_28%),radial-gradient(circle_at_82%_8%,rgba(0,159,209,0.24),transparent_26%)]" />
          <div className="relative flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="text-xs font-black uppercase tracking-[0.28em] text-kongyot-pink">My Dashboard</p>
              <h1 className="mt-3 text-4xl font-black leading-tight text-white drop-shadow-[0_3px_18px_rgba(0,0,0,0.45)] sm:text-5xl">สวัสดีตอนเย็น ครูก้องยศ</h1>
              <p className="mt-3 max-w-3xl text-base font-semibold leading-8 text-white/68">
                Kongyot OS — Personal Creative & School Work Hub สำหรับงานสอน งานสร้างสรรค์ AI และลิงก์ Google Workspace ในที่เดียว
              </p>
            </div>
            <div className="grid gap-3 sm:grid-cols-2 lg:w-80">
              <div className="rounded-[24px] border border-white/10 bg-white/8 p-4">
                <p className="text-xs font-bold text-white/54">วันนี้</p>
                <p className="mt-1 text-lg font-black">{now?.toLocaleDateString("th-TH", { weekday: "long", day: "numeric", month: "long", year: "numeric" })}</p>
                <p className="text-sm font-bold text-kongyot-blue">{now?.toLocaleTimeString("th-TH", { hour: "2-digit", minute: "2-digit" })}</p>
              </div>
              <div className="rounded-[24px] border border-white/10 bg-white/8 p-4">
                <div className="flex items-center justify-between">
                  <span className="grid h-11 w-11 place-items-center rounded-full bg-gradient-to-br from-kongyot-pink to-kongyot-blue font-black">K</span>
                  <Bell className="text-white/60" size={19} />
                </div>
                <p className="mt-3 text-sm font-black">ก้องยศ</p>
                <p className="text-xs font-bold text-white/50">Admin Workspace</p>
              </div>
            </div>
          </div>
        </div>

        <FuturisticCard className="grid content-between">
          <div>
            <p className="text-xs font-black uppercase tracking-[0.2em] text-kongyot-blue">System Pulse</p>
            <h2 className="mt-2 text-2xl font-black">ทุกระบบพร้อมใช้งาน</h2>
            <p className="mt-2 text-sm font-semibold leading-6 text-white/58">โหมด mock connection ยังไม่ใช้ OAuth หรือ Google Cloud</p>
          </div>
          <div className="mt-5 grid place-items-center rounded-full border border-kongyot-blue/30 bg-kongyot-blue/10 p-8">
            <CheckCircle2 size={72} className="text-emerald-300 drop-shadow-[0_0_28px_rgba(52,211,153,0.55)]" />
          </div>
        </FuturisticCard>
      </section>

      <section className="grid gap-3 md:grid-cols-3 xl:grid-cols-6">
        {workspaceStatus.map((item) => {
          const Icon = item.icon;
          return (
            <FuturisticCard key={item.title} className="p-4">
              <div className="flex items-center gap-3">
                <span className="grid h-11 w-11 place-items-center rounded-2xl bg-white/10">
                  <Icon className={item.tone} size={21} />
                </span>
                <div>
                  <p className="text-sm font-black">{item.title}</p>
                  <p className="text-xs font-bold text-emerald-200">{item.detail}</p>
                </div>
              </div>
            </FuturisticCard>
          );
        })}
      </section>

      <section className="grid gap-6 xl:grid-cols-[1fr_340px]">
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {toolCards.map((tool) => {
            const Icon = tool.icon;
            return (
              <Link key={tool.href} href={tool.href} className="group">
                <FuturisticCard glow={tool.glow} className="min-h-52 transition duration-300 group-hover:-translate-y-1 group-hover:border-white/24">
                  <span className="grid h-14 w-14 place-items-center rounded-[22px] bg-white/10 text-white shadow-glow">
                    <Icon size={25} />
                  </span>
                  <h2 className="mt-5 text-xl font-black">{tool.title}</h2>
                  <p className="mt-2 min-h-12 text-sm font-semibold leading-6 text-white/60">{tool.description}</p>
                  <div className="mt-5">
                    <NeonButton>เข้าใช้งาน</NeonButton>
                  </div>
                </FuturisticCard>
              </Link>
            );
          })}
        </div>

        <div className="space-y-6">
          <FuturisticCard>
            <h2 className="text-xl font-black">ทางลัดด่วน</h2>
            <div className="mt-4 grid gap-3">
              {[
                ["สร้างฟอร์มใหม่", "Google Forms", "/google-workspace"],
                ["เปิด Drive", "รวมไฟล์งาน", "https://drive.google.com/"],
                ["ออกแบบ Canva", "งานภาพและสื่อ", "https://www.canva.com/"],
                ["สร้างการ์ตูน AI", "Student Mode", "/ai-cartoon-studio"]
              ].map(([title, detail, href]) => (
                <Link key={title} href={href} target={href.startsWith("http") ? "_blank" : undefined} className="rounded-[20px] border border-white/10 bg-white/8 p-4 transition hover:bg-white/12">
                  <p className="font-black">{title}</p>
                  <p className="mt-1 text-xs font-bold text-white/52">{detail}</p>
                </Link>
              ))}
            </div>
          </FuturisticCard>

          <FuturisticCard>
            <h2 className="text-xl font-black">Recent Activity</h2>
            <div className="mt-4 space-y-3">
              {(recentActivity.length ? recentActivity : [{ id: "empty", action: "เริ่มต้นใช้งาน", detail: "พร้อมจัดระบบงานวันนี้", createdAt: new Date().toISOString() }]).map((activity) => (
                <div key={activity.id} className="rounded-[18px] bg-white/8 p-3">
                  <p className="text-sm font-black">{activity.action}</p>
                  <p className="text-xs font-bold text-white/52">{activity.detail}</p>
                </div>
              ))}
            </div>
          </FuturisticCard>
        </div>
      </section>

      <section className="grid gap-4 md:grid-cols-5">
        {overview.map((item) => {
          const Icon = item.icon;
          return (
            <FuturisticCard key={item.title} className={`bg-gradient-to-br ${item.tone}`}>
              <Icon className="text-white/68" size={24} />
              <p className="mt-4 text-4xl font-black">{item.value}</p>
              <p className="mt-1 text-sm font-bold text-white/60">{item.title}</p>
            </FuturisticCard>
          );
        })}
      </section>

      <section className="grid gap-6 xl:grid-cols-[1fr_1.2fr]">
        <FuturisticCard>
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-black">โปรเจกต์ล่าสุด</h2>
            <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-black text-white/60">{totalResources} resources</span>
          </div>
          <div className="mt-4 grid gap-3">
            {projects.slice(0, 5).map((project) => (
              <Link key={project.id} href={`/projects/${project.id}`} className="flex items-center justify-between gap-3 rounded-[20px] bg-white/8 p-4 transition hover:bg-white/12">
                <div className="min-w-0">
                  <p className="truncate font-black">{project.title}</p>
                  <p className="mt-1 text-xs font-bold text-white/52">{project.category}</p>
                </div>
                <span className="shrink-0 rounded-full bg-kongyot-pink/15 px-3 py-1 text-[11px] font-black text-pink-100">{project.status}</span>
              </Link>
            ))}
          </div>
        </FuturisticCard>

        <FuturisticCard>
          <h2 className="text-xl font-black">Workflow Visualization</h2>
          <div className="mt-5 grid gap-3 sm:grid-cols-7">
            {workflow.map((step, index) => (
              <div key={step} className="relative rounded-[20px] border border-white/10 bg-white/8 p-4 text-center">
                <p className="text-sm font-black">{step}</p>
                <p className="mt-1 text-[11px] font-bold text-white/44">Step {index + 1}</p>
                {index < workflow.length - 1 ? <span className="absolute -right-2 top-1/2 hidden text-kongyot-blue sm:block">→</span> : null}
              </div>
            ))}
          </div>
        </FuturisticCard>
      </section>
    </div>
  );
}
