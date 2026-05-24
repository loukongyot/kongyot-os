"use client";

import Link from "next/link";
import { ArrowUpRight, Clock3, FolderKanban, Link2, StickyNote } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import type { Project } from "@/data/projects";
import {
  getProjects,
  getRecentActivity,
  projectActivityUpdatedEvent,
  projectsUpdatedEvent,
  type ProjectActivity
} from "@/data/projectStorage";

export function DashboardWorkspaceWidgets() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [activities, setActivities] = useState<ProjectActivity[]>([]);

  useEffect(() => {
    syncWorkspace();

    window.addEventListener("storage", syncWorkspace);
    window.addEventListener(projectsUpdatedEvent, syncWorkspace);
    window.addEventListener(projectActivityUpdatedEvent, syncWorkspace);

    return () => {
      window.removeEventListener("storage", syncWorkspace);
      window.removeEventListener(projectsUpdatedEvent, syncWorkspace);
      window.removeEventListener(projectActivityUpdatedEvent, syncWorkspace);
    };
  }, []);

  function syncWorkspace() {
    setProjects(getProjects());
    setActivities(getRecentActivity(6));
  }

  const stats = useMemo(() => {
    const resourceCount = projects.reduce((total, project) => total + project.resources.length, 0);
    const noteCount = projects.filter((project) => project.notes.trim() || project.instructions.trim()).length;
    const activeCount = projects.filter((project) => project.status === "active").length;

    return [
      { label: "โปรเจกต์ทั้งหมด", value: projects.length, icon: FolderKanban },
      { label: "ลิงก์ที่เก็บไว้", value: resourceCount, icon: Link2 },
      { label: "มีโน้ต/วิธีใช้", value: noteCount, icon: StickyNote },
      { label: "ใช้งานจริง", value: activeCount, icon: Clock3 }
    ];
  }, [projects]);

  const quickProjects = projects
    .slice()
    .sort((first, second) => second.resources.length - first.resources.length)
    .slice(0, 4);

  return (
    <section className="grid gap-5 xl:grid-cols-[0.9fr_1.1fr]">
      <div className="glass-panel rounded-[32px] p-5">
        <div className="mb-4 flex items-center justify-between gap-3">
          <div>
            <p className="text-xs font-black uppercase tracking-[0.16em] text-kongyot-pink">Workspace</p>
            <h2 className="mt-1 text-xl font-black text-slate-950">ภาพรวมจาก localStorage</h2>
          </div>
          <Link href="/projects" className="grid h-10 w-10 place-items-center rounded-full bg-slate-950 text-white">
            <ArrowUpRight size={17} />
          </Link>
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          {stats.map((stat) => {
            const Icon = stat.icon;
            return (
              <div key={stat.label} className="rounded-[24px] bg-white/82 p-4 shadow-sm">
                <div className="flex items-center justify-between gap-3">
                  <span className="grid h-10 w-10 place-items-center rounded-2xl bg-kongyot-blue/10 text-kongyot-blue">
                    <Icon size={18} />
                  </span>
                  <span className="text-2xl font-black text-slate-950">{stat.value}</span>
                </div>
                <p className="mt-3 text-sm font-black text-slate-700">{stat.label}</p>
              </div>
            );
          })}
        </div>
      </div>

      <div className="grid gap-5 lg:grid-cols-2">
        <div className="glass-panel rounded-[32px] p-5">
          <h2 className="text-xl font-black text-slate-950">Quick Open</h2>
          <div className="mt-4 grid gap-3">
            {quickProjects.map((project) => (
              <Link
                key={project.id}
                href={`/projects/${project.id}`}
                className="flex items-center justify-between gap-3 rounded-[22px] bg-white/82 p-4 shadow-sm transition hover:-translate-y-0.5 hover:shadow-soft"
              >
                <span className="min-w-0">
                  <span className="block truncate text-sm font-black text-slate-950">{project.title}</span>
                  <span className="mt-1 block text-xs font-bold text-slate-500">{project.resources.length} ลิงก์</span>
                </span>
                <ArrowUpRight className="shrink-0 text-kongyot-purple" size={17} />
              </Link>
            ))}
          </div>
        </div>

        <div className="glass-panel rounded-[32px] p-5">
          <h2 className="text-xl font-black text-slate-950">กิจกรรมล่าสุด</h2>
          <div className="mt-4 grid gap-3">
            {activities.length > 0 ? (
              activities.map((activity) => (
                <div key={activity.id} className="rounded-[22px] bg-white/82 p-4 shadow-sm">
                  <p className="text-sm font-black text-slate-950">{activity.action}</p>
                  <p className="mt-1 text-xs font-bold leading-5 text-slate-500">{activity.detail}</p>
                  {activity.projectTitle ? <p className="mt-2 text-xs font-black text-kongyot-blue">{activity.projectTitle}</p> : null}
                </div>
              ))
            ) : (
              <p className="rounded-[22px] border border-dashed border-slate-200 bg-white/70 p-4 text-sm font-bold text-slate-500">
                เริ่มเพิ่มลิงก์หรือแก้โปรเจกต์ แล้วกิจกรรมจะมาแสดงตรงนี้
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
