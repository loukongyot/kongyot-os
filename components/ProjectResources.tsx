"use client";

import {
  Copy,
  ExternalLink,
  FileCode2,
  FileImage,
  FileSpreadsheet,
  FileText,
  FolderOpen,
  Globe2,
  LayoutTemplate,
  Plus,
  Presentation,
  Rows3,
  Star,
  Trash2
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { FormEvent, useEffect, useMemo, useState } from "react";
import type { Project, ProjectResource, WorkspaceLinkType } from "@/data/projects";
import { addResourceToProject, createProjectResource, extractUrls, updateProject } from "@/data/projectStorage";
import { favoritesUpdatedEvent, getFavorites, recordRecentOpened, toggleFavoriteItem } from "@/data/productivityStorage";

const linkMeta: Record<WorkspaceLinkType, { icon: LucideIcon; color: string }> = {
  "Google Sheets": {
    icon: FileSpreadsheet,
    color: "bg-emerald-500"
  },
  "Google Forms": {
    icon: Rows3,
    color: "bg-violet-500"
  },
  "Google Drive": {
    icon: FolderOpen,
    color: "bg-sky-500"
  },
  "Google Docs": {
    icon: FileText,
    color: "bg-blue-600"
  },
  "Google Slides": {
    icon: Presentation,
    color: "bg-amber-500"
  },
  "Apps Script": {
    icon: FileCode2,
    color: "bg-slate-800"
  },
  Canva: {
    icon: LayoutTemplate,
    color: "bg-cyan-500"
  },
  PDF: {
    icon: FileText,
    color: "bg-rose-500"
  },
  Image: {
    icon: FileImage,
    color: "bg-fuchsia-500"
  },
  "External URL": {
    icon: Globe2,
    color: "bg-indigo-500"
  }
};

export function ProjectResources({
  project,
  onProjectsChange
}: {
  project: Project;
  onProjectsChange?: (projects: Project[]) => void;
}) {
  const [resources, setResources] = useState<ProjectResource[]>(project.resources ?? []);
  const [pastedLinks, setPastedLinks] = useState("");
  const [customName, setCustomName] = useState("");
  const [message, setMessage] = useState("");
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [favorites, setFavorites] = useState<string[]>([]);

  useEffect(() => {
    setResources(project.resources ?? []);
  }, [project.resources]);

  useEffect(() => {
    setFavorites(getFavorites());

    function syncFavorites() {
      setFavorites(getFavorites());
    }

    window.addEventListener(favoritesUpdatedEvent, syncFavorites);
    window.addEventListener("storage", syncFavorites);

    return () => {
      window.removeEventListener(favoritesUpdatedEvent, syncFavorites);
      window.removeEventListener("storage", syncFavorites);
    };
  }, []);

  const previewResources = useMemo(() => {
    return extractUrls(pastedLinks).map((url, index) => createProjectResource(project.id, url, index === 0 ? customName : ""));
  }, [customName, pastedLinks, project.id]);

  function addResources(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage("");

    if (previewResources.length === 0) {
      setMessage("วางลิงก์อย่างน้อย 1 รายการก่อนบันทึก");
      return;
    }

    const nextProjects = addResourceToProject(project.id, previewResources);
    const nextResources = nextProjects.find((item) => item.id === project.id)?.resources ?? [];

    setResources(nextResources);
    onProjectsChange?.(nextProjects);
    setPastedLinks("");
    setCustomName("");
    setMessage(`เพิ่มลิงก์ให้โปรเจกต์แล้ว ${previewResources.length} รายการ`);
  }

  async function copyResourceLink(resource: ProjectResource) {
    await navigator.clipboard.writeText(resource.url);
    setCopiedId(resource.id);
    window.setTimeout(() => setCopiedId(null), 1400);
  }

  function removeResource(resourceId: string) {
    const nextResources = resources.filter((resource) => resource.id !== resourceId);
    const nextProjects = updateProject(project.id, { resources: nextResources });

    setResources(nextResources);
    onProjectsChange?.(nextProjects);
    setMessage("ลบลิงก์ออกจากโปรเจกต์แล้ว");
  }

  function toggleFavorite(resource: ProjectResource) {
    setFavorites(toggleFavoriteItem(`resource:${resource.id}`));
  }

  function trackResourceOpen(resource: ProjectResource) {
    recordRecentOpened({
      id: `resource:${resource.id}`,
      type: "resource",
      title: resource.name,
      description: `${resource.description} • ${project.title}`,
      href: resource.url,
      external: true,
      meta: resource.kind,
      tags: [resource.kind, resource.category, resource.host, project.title, ...project.tags],
      projectId: project.id
    });
  }

  return (
    <section className="mt-5 rounded-[24px] border border-white/80 bg-white/72 p-4 shadow-sm">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h4 className="text-sm font-black text-slate-950">Project Links</h4>
          <p className="mt-1 text-xs font-bold leading-5 text-slate-500">
            วางลิงก์ Google Workspace, Canva, PDF, รูปภาพ หรือเว็บทั่วไป แล้วระบบจัดประเภทให้อัตโนมัติ
          </p>
        </div>
        <span className="rounded-full bg-kongyot-blue/10 px-3 py-1.5 text-xs font-black text-kongyot-blue">
          {resources.length} ลิงก์
        </span>
      </div>

      <form onSubmit={addResources} className="mt-4 grid gap-3">
        <label className="block">
          <span className="text-xs font-black text-slate-600">ชื่อรายการแรก (ไม่ใส่ก็ได้)</span>
          <input
            value={customName}
            onChange={(event) => setCustomName(event.target.value)}
            placeholder="เช่น รายชื่อนักเรียนหลัก หรือ แบบฟอร์มลงทะเบียน"
            className="mt-2 h-11 w-full rounded-[16px] border border-slate-200 bg-white px-3 text-sm font-bold outline-none transition focus:border-kongyot-pink focus:ring-4 focus:ring-kongyot-pink/10"
          />
        </label>
        <label className="block">
          <span className="text-xs font-black text-slate-600">วางลิงก์</span>
          <textarea
            value={pastedLinks}
            onChange={(event) => setPastedLinks(event.target.value)}
            placeholder="วางได้หลายลิงก์ แยกบรรทัดหรือเว้นวรรค"
            className="mt-2 min-h-24 w-full rounded-[18px] border border-slate-200 bg-white px-3 py-3 text-sm font-bold leading-6 outline-none transition focus:border-kongyot-pink focus:ring-4 focus:ring-kongyot-pink/10"
          />
        </label>

        {previewResources.length > 0 ? (
          <div className="grid gap-2">
            {previewResources.map((resource) => (
              <PreviewCard key={resource.id} resource={resource} compact />
            ))}
          </div>
        ) : null}

        <button
          type="submit"
          className="inline-flex min-h-11 items-center justify-center gap-2 rounded-[16px] bg-slate-950 px-4 py-2 text-xs font-black text-white shadow-sm transition hover:bg-kongyot-purple"
        >
          <Plus size={15} />
          เพิ่มลิงก์เข้าโปรเจกต์
        </button>
      </form>

      {message ? <p className="mt-3 rounded-[16px] bg-kongyot-blue/10 px-3 py-2 text-xs font-bold text-kongyot-blue">{message}</p> : null}

      <div className="mt-4 grid gap-3">
        {resources.length === 0 ? (
          <div className="rounded-[20px] border border-dashed border-slate-200 bg-white/60 p-4 text-sm font-bold text-slate-500">
            ยังไม่มีลิงก์ในโปรเจกต์นี้ วางลิงก์ด้านบนเพื่อสร้างการ์ดทรัพยากรทันที
          </div>
        ) : (
          resources.map((resource) => (
            <article key={resource.id} className="rounded-[20px] bg-white/88 p-3 shadow-sm">
              <PreviewCard resource={resource} />
              <div className="mt-3 flex flex-wrap gap-2">
                <a
                  href={resource.url}
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => trackResourceOpen(resource)}
                  className="inline-flex items-center gap-1.5 rounded-full bg-slate-950 px-3 py-1.5 text-xs font-black text-white"
                >
                  <ExternalLink size={13} />
                  เปิด
                </a>
                <button
                  type="button"
                  onClick={() => copyResourceLink(resource)}
                  className="inline-flex items-center gap-1.5 rounded-full bg-kongyot-blue/10 px-3 py-1.5 text-xs font-black text-kongyot-blue"
                >
                  <Copy size={13} />
                  {copiedId === resource.id ? "คัดลอกแล้ว" : "คัดลอกลิงก์"}
                </button>
                <button
                  type="button"
                  onClick={() => toggleFavorite(resource)}
                  className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-black ${favorites.includes(`resource:${resource.id}`) ? "bg-kongyot-pink/10 text-kongyot-pink" : "bg-slate-100 text-slate-500"}`}
                >
                  <Star size={13} />
                  โปรด
                </button>
                <button
                  type="button"
                  onClick={() => removeResource(resource.id)}
                  className="inline-flex items-center gap-1.5 rounded-full bg-kongyot-pink/10 px-3 py-1.5 text-xs font-black text-kongyot-pink"
                >
                  <Trash2 size={13} />
                  ลบ
                </button>
              </div>
            </article>
          ))
        )}
      </div>
    </section>
  );
}

function PreviewCard({ resource, compact = false }: { resource: ProjectResource; compact?: boolean }) {
  const meta = linkMeta[resource.kind];
  const Icon = meta.icon;

  return (
    <div className={`flex gap-3 ${compact ? "rounded-[18px] border border-slate-200 bg-white p-3" : ""}`}>
      <span className={`grid h-14 w-14 shrink-0 place-items-center rounded-[18px] text-white shadow-sm ${meta.color}`}>
        <Icon size={23} />
      </span>
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="rounded-full bg-slate-100 px-2.5 py-1 text-[11px] font-black text-slate-600">{resource.label}</span>
          <span className="rounded-full bg-kongyot-purple/10 px-2.5 py-1 text-[11px] font-black text-kongyot-purple">
            {resource.category}
          </span>
        </div>
        <p className="mt-1 truncate text-sm font-black text-slate-950">{resource.name}</p>
        <p className="mt-1 line-clamp-2 text-xs font-bold leading-5 text-slate-500">{resource.description}</p>
        <p className="mt-1 truncate text-[11px] font-bold text-slate-400">{resource.host}</p>
      </div>
    </div>
  );
}
