"use client";

import Link from "next/link";
import { ArrowLeft, ArrowRight, Copy, ExternalLink, FileText, Layers3, Search, Sparkles, Star, StickyNote, Workflow } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import type { Project, ProjectResource } from "@/data/projects";
import {
  getProjects,
  getRecentActivity,
  projectActivityUpdatedEvent,
  projectsUpdatedEvent,
  recordProjectActivity,
  updateProject,
  type ProjectActivity
} from "@/data/projectStorage";
import { favoritesUpdatedEvent, getFavorites, recordRecentOpened, toggleFavoriteItem } from "@/data/productivityStorage";
import { ProjectResources } from "@/components/ProjectResources";

const statusLabel = {
  active: "ใช้งานจริง",
  planning: "วางแผน",
  complete: "เสร็จแล้ว"
};

export function ProjectDetailWorkspace({ projectId }: { projectId: string }) {
  const [projects, setProjects] = useState<Project[]>([]);
  const [project, setProject] = useState<Project | null>(null);
  const [activities, setActivities] = useState<ProjectActivity[]>([]);
  const [resourceQuery, setResourceQuery] = useState("");
  const [notes, setNotes] = useState("");
  const [instructions, setInstructions] = useState("");
  const [message, setMessage] = useState("");
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [favorites, setFavorites] = useState<string[]>([]);

  useEffect(() => {
    loadProject();

    function syncProject() {
      loadProject();
    }

    window.addEventListener("storage", syncProject);
    window.addEventListener(projectsUpdatedEvent, syncProject);
    window.addEventListener(projectActivityUpdatedEvent, syncProject);
    window.addEventListener(favoritesUpdatedEvent, syncProject);

    return () => {
      window.removeEventListener("storage", syncProject);
      window.removeEventListener(projectsUpdatedEvent, syncProject);
      window.removeEventListener(projectActivityUpdatedEvent, syncProject);
      window.removeEventListener(favoritesUpdatedEvent, syncProject);
    };
  }, [projectId]);

  function loadProject() {
    const nextProjects = getProjects();
    const nextProject = nextProjects.find((item) => item.id === projectId) ?? null;
    const nextActivities = getRecentActivity(20).filter((activity) => activity.projectId === projectId).slice(0, 6);

    setProjects(nextProjects);
    setProject(nextProject);
    setActivities(nextActivities);
    setFavorites(getFavorites());
    setNotes(nextProject?.notes ?? "");
    setInstructions(nextProject?.instructions ?? "");
  }

  function handleProjectsChange(nextProjects: Project[]) {
    const nextProject = nextProjects.find((item) => item.id === projectId) ?? null;
    setProjects(nextProjects);
    setProject(nextProject);
  }

  function saveWorkspaceText() {
    if (!project) return;

    const nextProjects = updateProject(project.id, {
      notes,
      instructions,
      updatedAt: "อัปเดตล่าสุด: วันนี้"
    });
    const nextProject = nextProjects.find((item) => item.id === project.id) ?? null;

    recordProjectActivity({
      projectId: project.id,
      projectTitle: project.title,
      action: "บันทึกโน้ต",
      detail: "อัปเดตโน้ตและวิธีใช้ในหน้า Workspace"
    });
    setProject(nextProject);
    setMessage("บันทึกโน้ตและวิธีใช้แล้ว");
  }

  async function copyLink(resourceId: string, url: string) {
    await navigator.clipboard.writeText(url);
    setCopiedId(resourceId);
    window.setTimeout(() => setCopiedId(null), 1200);
  }

  function trackProjectOpen(targetProject: Project) {
    recordRecentOpened({
      id: `project:${targetProject.id}`,
      type: "project",
      title: targetProject.title,
      description: targetProject.description,
      href: `/projects/${targetProject.id}`,
      meta: targetProject.category,
      tags: [...targetProject.tags, targetProject.status],
      projectId: targetProject.id
    });
  }

  function trackResourceOpen(resource: ProjectResource) {
    recordRecentOpened({
      id: `resource:${resource.id}`,
      type: "resource",
      title: resource.name,
      description: `${resource.description} • ${project?.title ?? ""}`,
      href: resource.url,
      external: true,
      meta: resource.kind,
      tags: [resource.kind, resource.category, resource.host, project?.title ?? ""],
      projectId: project?.id
    });
  }

  function toggleResourceFavorite(resource: ProjectResource) {
    setFavorites(toggleFavoriteItem(`resource:${resource.id}`));
  }

  const filteredResources = useMemo(() => {
    if (!project) return [];

    const normalizedQuery = resourceQuery.trim().toLowerCase();
    if (!normalizedQuery) return project.resources;

    return project.resources.filter((resource) =>
      [
        resource.name,
        resource.kind,
        resource.category,
        resource.description,
        resource.host,
        resource.url
      ]
        .join(" ")
        .toLowerCase()
        .includes(normalizedQuery)
    );
  }, [project, resourceQuery]);

  const groupedResources = useMemo(() => groupResourcesByCategory(filteredResources), [filteredResources]);
  const projectIndex = projects.findIndex((item) => item.id === projectId);
  const previousProject = projectIndex > 0 ? projects[projectIndex - 1] : null;
  const nextProject = projectIndex >= 0 && projectIndex < projects.length - 1 ? projects[projectIndex + 1] : null;
  const quickOpenResources = (project?.resources ?? []).slice(0, 6);

  if (!project) {
    return (
      <section className="rounded-[32px] border border-white/72 bg-white/76 p-8 text-center shadow-soft">
        <h1 className="text-2xl font-black text-slate-950">ไม่พบโปรเจกต์นี้</h1>
        <p className="mt-2 text-sm font-bold text-slate-500">อาจถูกลบ หรือยังไม่มีข้อมูลใน localStorage</p>
        <Link href="/projects" className="mt-5 inline-flex rounded-full bg-slate-950 px-5 py-3 text-sm font-black text-white">
          กลับไปหน้า Projects
        </Link>
      </section>
    );
  }

  return (
    <div className="space-y-6">
      <section className="overflow-hidden rounded-[34px] border border-white/72 bg-white/76 p-6 shadow-soft backdrop-blur-2xl">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <Link href="/projects" className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-xs font-black text-slate-600 shadow-sm">
            <ArrowLeft size={15} />
            กลับหน้า Projects
          </Link>
          <div className="flex min-w-0 flex-1 justify-end gap-2">
            {previousProject ? (
              <Link href={`/projects/${previousProject.id}`} onClick={() => trackProjectOpen(previousProject)} className="inline-flex min-h-10 items-center gap-1.5 rounded-full bg-white px-3 py-2 text-xs font-black text-slate-600 shadow-sm">
                <ArrowLeft size={14} />
                ก่อนหน้า
              </Link>
            ) : null}
            {nextProject ? (
              <Link href={`/projects/${nextProject.id}`} onClick={() => trackProjectOpen(nextProject)} className="inline-flex min-h-10 items-center gap-1.5 rounded-full bg-slate-950 px-3 py-2 text-xs font-black text-white shadow-sm">
                ถัดไป
                <ArrowRight size={14} />
              </Link>
            ) : null}
          </div>
        </div>
        <div className="mt-5 grid gap-5 xl:grid-cols-[1fr_320px]">
          <div>
            <div className="flex flex-wrap gap-2">
              <span className="rounded-full bg-kongyot-purple/10 px-3 py-1.5 text-xs font-black text-kongyot-purple">{project.category}</span>
              <span className="rounded-full bg-kongyot-blue/10 px-3 py-1.5 text-xs font-black text-kongyot-blue">{statusLabel[project.status]}</span>
            </div>
            <h1 className="mt-4 text-3xl font-black leading-tight text-slate-950 sm:text-4xl">{project.title}</h1>
            <p className="mt-3 max-w-4xl text-base font-semibold leading-7 text-slate-600">{project.description}</p>
            <div className="mt-5 flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <span key={tag} className="rounded-full bg-white px-3 py-1.5 text-xs font-bold text-slate-500 shadow-sm">
                  {tag}
                </span>
              ))}
            </div>
          </div>
          <div className="rounded-[26px] bg-white/82 p-4 shadow-sm">
            <p className="text-xs font-black text-slate-400">ผลลัพธ์</p>
            <p className="mt-2 text-sm font-black text-slate-950">{project.outcome}</p>
            <div className="mt-4 h-2 rounded-full bg-slate-100">
              <div className="h-full rounded-full bg-gradient-to-r from-kongyot-pink via-kongyot-blue to-kongyot-purple" style={{ width: `${project.progress}%` }} />
            </div>
            <div className="mt-3 flex items-center justify-between text-xs font-black text-slate-500">
              <span>{project.updatedAt}</span>
              <span>{project.progress}%</span>
            </div>
          </div>
        </div>
      </section>

      <section className="rounded-[30px] border border-white/72 bg-white/76 p-4 shadow-soft backdrop-blur-2xl">
        <div className="mb-3 flex items-center gap-2">
          <Sparkles size={18} className="text-kongyot-pink" />
          <h2 className="text-lg font-black text-slate-950">Quick Open</h2>
        </div>
        <div className="flex gap-2 overflow-x-auto pb-1">
          <Link href="/projects" className="inline-flex min-h-11 shrink-0 items-center justify-center rounded-[16px] bg-white px-4 py-2 text-xs font-black text-slate-600 shadow-sm">
            รวมโปรเจกต์
          </Link>
          {quickOpenResources.map((resource) => (
            <a
              key={resource.id}
              href={resource.url}
              target="_blank"
              rel="noreferrer"
              onClick={() => trackResourceOpen(resource)}
              className="inline-flex min-h-11 max-w-[220px] shrink-0 items-center justify-center gap-2 rounded-[16px] bg-slate-950 px-4 py-2 text-xs font-black text-white shadow-sm"
            >
              <ExternalLink size={14} />
              <span className="truncate">{resource.name}</span>
            </a>
          ))}
          {quickOpenResources.length === 0 ? (
            <span className="inline-flex min-h-11 shrink-0 items-center justify-center rounded-[16px] border border-dashed border-slate-200 bg-white/70 px-4 py-2 text-xs font-black text-slate-500">
              ยังไม่มีลิงก์ด่วน
            </span>
          ) : null}
        </div>
      </section>

      <section className="grid gap-5 xl:grid-cols-[0.9fr_1.1fr]">
        <div className="rounded-[30px] border border-white/72 bg-white/76 p-5 shadow-soft">
          <div className="mb-4 flex items-center gap-2 text-kongyot-purple">
            <StickyNote size={18} />
            <h2 className="text-lg font-black text-slate-950">โน้ตโปรเจกต์</h2>
          </div>
          <textarea
            value={notes}
            onChange={(event) => setNotes(event.target.value)}
            placeholder="จดไอเดีย สิ่งที่ต้องทำ หรือบริบทของโปรเจกต์นี้"
            className="min-h-44 w-full rounded-[20px] border border-slate-200 bg-white px-4 py-3 text-sm font-bold leading-7 outline-none focus:border-kongyot-pink focus:ring-4 focus:ring-kongyot-pink/10"
          />
        </div>

        <div className="rounded-[30px] border border-white/72 bg-white/76 p-5 shadow-soft">
          <div className="mb-4 flex items-center gap-2 text-kongyot-blue">
            <Workflow size={18} />
            <h2 className="text-lg font-black text-slate-950">วิธีใช้ / คำสั่งงาน</h2>
          </div>
          <textarea
            value={instructions}
            onChange={(event) => setInstructions(event.target.value)}
            placeholder="เขียนขั้นตอนใช้งาน ลำดับงาน หรือคำสั่งที่ต้องทำซ้ำ"
            className="min-h-44 w-full rounded-[20px] border border-slate-200 bg-white px-4 py-3 text-sm font-bold leading-7 outline-none focus:border-kongyot-pink focus:ring-4 focus:ring-kongyot-pink/10"
          />
        </div>
        <div className="xl:col-span-2">
          <button
            type="button"
            onClick={saveWorkspaceText}
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-[16px] bg-slate-950 px-5 py-2 text-sm font-black text-white shadow-sm"
          >
            <FileText size={16} />
            บันทึกโน้ตและวิธีใช้
          </button>
          {message ? <span className="ml-3 inline-flex rounded-full bg-kongyot-blue/10 px-3 py-2 text-xs font-black text-kongyot-blue">{message}</span> : null}
        </div>
      </section>

      <section className="grid gap-5 xl:grid-cols-[0.85fr_1.15fr]">
        <ProjectResources project={project} onProjectsChange={handleProjectsChange} />

        <div className="rounded-[30px] border border-white/72 bg-white/76 p-5 shadow-soft">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-xs font-black uppercase tracking-[0.16em] text-kongyot-pink">Resources</p>
              <h2 className="mt-1 text-lg font-black text-slate-950">ค้นหาในโปรเจกต์นี้</h2>
            </div>
            <span className="rounded-full bg-white px-3 py-1.5 text-xs font-black text-slate-500 shadow-sm">
              {filteredResources.length} / {project.resources.length} รายการ
            </span>
          </div>

          <label className="relative mt-4 block">
            <Search className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input
              value={resourceQuery}
              onChange={(event) => setResourceQuery(event.target.value)}
              placeholder="ค้นหาชื่อ ชนิดลิงก์ เว็บไซต์ หรือคำอธิบาย"
              className="h-12 w-full rounded-[18px] border border-slate-200 bg-white pl-11 pr-4 text-sm font-bold outline-none focus:border-kongyot-pink focus:ring-4 focus:ring-kongyot-pink/10"
            />
          </label>

          <div className="mt-4 grid gap-4">
            {Object.entries(groupedResources).map(([category, resources]) => (
              <section key={category} className="rounded-[24px] bg-white/60 p-3">
                <div className="mb-3 flex items-center justify-between gap-3">
                  <h3 className="inline-flex items-center gap-2 text-sm font-black text-slate-950">
                    <Layers3 size={15} className="text-kongyot-purple" />
                    {category}
                  </h3>
                  <span className="rounded-full bg-white px-2.5 py-1 text-xs font-black text-slate-500 shadow-sm">{resources.length}</span>
                </div>
                <div className="grid gap-3">
                  {resources.map((resource) => (
                    <ResourceRow
                      key={resource.id}
                      resource={resource}
                      copiedId={copiedId}
                      favorite={favorites.includes(`resource:${resource.id}`)}
                      onCopy={copyLink}
                      onOpen={trackResourceOpen}
                      onFavorite={toggleResourceFavorite}
                    />
                  ))}
                </div>
              </section>
            ))}
            {filteredResources.length === 0 ? (
              <p className="rounded-[22px] border border-dashed border-slate-200 bg-white/70 p-5 text-sm font-bold text-slate-500">
                ยังไม่พบทรัพยากรที่ตรงกับคำค้นหา
              </p>
            ) : null}
          </div>
        </div>
      </section>

      <section className="rounded-[30px] border border-white/72 bg-white/76 p-5 shadow-soft">
        <div className="flex items-center justify-between gap-3">
          <div>
            <p className="text-xs font-black uppercase tracking-[0.16em] text-kongyot-pink">Recent Activity</p>
            <h2 className="mt-1 text-lg font-black text-slate-950">กิจกรรมล่าสุดของโปรเจกต์นี้</h2>
          </div>
          <span className="rounded-full bg-white px-3 py-1.5 text-xs font-black text-slate-500 shadow-sm">{activities.length} รายการ</span>
        </div>
        <div className="mt-4 grid gap-3 md:grid-cols-2 xl:grid-cols-3">
          {activities.length > 0 ? (
            activities.map((activity) => (
              <article key={activity.id} className="rounded-[22px] bg-white/82 p-4 shadow-sm">
                <p className="text-sm font-black text-slate-950">{activity.action}</p>
                <p className="mt-1 text-xs font-bold leading-5 text-slate-500">{activity.detail}</p>
                <p className="mt-2 text-[11px] font-black text-kongyot-blue">{formatActivityTime(activity.createdAt)}</p>
              </article>
            ))
          ) : (
            <p className="rounded-[22px] border border-dashed border-slate-200 bg-white/70 p-5 text-sm font-bold text-slate-500 md:col-span-2 xl:col-span-3">
              เมื่อเพิ่มลิงก์ แก้โน้ต หรืออัปเดตโปรเจกต์ กิจกรรมล่าสุดจะแสดงที่นี่
            </p>
          )}
        </div>
      </section>
    </div>
  );
}

function ResourceRow({
  resource,
  copiedId,
  favorite,
  onCopy,
  onOpen,
  onFavorite
}: {
  resource: ProjectResource;
  copiedId: string | null;
  favorite: boolean;
  onCopy: (resourceId: string, url: string) => void;
  onOpen: (resource: ProjectResource) => void;
  onFavorite: (resource: ProjectResource) => void;
}) {
  return (
    <article className="rounded-[22px] bg-white/86 p-4 shadow-sm">
      <div className="flex flex-wrap items-center gap-2">
        <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-black text-slate-600">{resource.kind}</span>
        <span className="rounded-full bg-kongyot-purple/10 px-2.5 py-1 text-xs font-black text-kongyot-purple">{resource.category}</span>
      </div>
      <h3 className="mt-2 text-base font-black text-slate-950">{resource.name}</h3>
      <p className="mt-1 text-sm font-semibold leading-6 text-slate-500">{resource.description}</p>
      <p className="mt-1 truncate text-xs font-bold text-slate-400">{resource.host}</p>
      <div className="mt-3 flex flex-wrap gap-2">
        <a href={resource.url} target="_blank" rel="noreferrer" onClick={() => onOpen(resource)} className="inline-flex min-h-9 items-center gap-1.5 rounded-full bg-slate-950 px-3 py-1.5 text-xs font-black text-white">
          <ExternalLink size={13} />
          เปิด
        </a>
        <button
          type="button"
          onClick={() => onCopy(resource.id, resource.url)}
          className="inline-flex min-h-9 items-center gap-1.5 rounded-full bg-kongyot-blue/10 px-3 py-1.5 text-xs font-black text-kongyot-blue"
        >
          <Copy size={13} />
          {copiedId === resource.id ? "คัดลอกแล้ว" : "คัดลอก"}
        </button>
        <button
          type="button"
          onClick={() => onFavorite(resource)}
          className={`inline-flex min-h-9 items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-black ${favorite ? "bg-kongyot-pink/10 text-kongyot-pink" : "bg-slate-100 text-slate-500"}`}
        >
          <Star size={13} />
          โปรด
        </button>
      </div>
    </article>
  );
}

function groupResourcesByCategory(resources: ProjectResource[]) {
  return resources.reduce<Record<string, ProjectResource[]>>((groups, resource) => {
    groups[resource.category] ??= [];
    groups[resource.category].push(resource);
    return groups;
  }, {});
}

function formatActivityTime(value: string) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "เมื่อสักครู่";

  return date.toLocaleString("th-TH", {
    dateStyle: "medium",
    timeStyle: "short"
  });
}
