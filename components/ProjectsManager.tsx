"use client";

import { ChangeEvent, FormEvent, useEffect, useRef, useState } from "react";
import { Activity, Download, FileInput, Filter, FolderKanban, Link2, Plus, RotateCcw, Save, Search, StickyNote, Trash2 } from "lucide-react";
import type { Project, ProjectStatus } from "@/data/projects";
import { projectCategories } from "@/data/projects";
import {
  deleteProject,
  getRecentActivity,
  getProjects,
  projectActivityUpdatedEvent,
  recordProjectActivity,
  projectsStorageKey,
  projectsUpdatedEvent,
  resetProjectsToDefault,
  saveProjects,
  updateProject
} from "@/data/projectStorage";
import { ProjectCard } from "@/components/ProjectCard";

type EditForm = Pick<Project, "title" | "description" | "category" | "status" | "progress" | "outcome" | "notes" | "instructions">;

const statusOptions = [
  { value: "ทั้งหมด", label: "ทุกสถานะ" },
  { value: "active", label: "ใช้งานจริง" },
  { value: "planning", label: "วางแผน" },
  { value: "complete", label: "เสร็จแล้ว" }
];

export function ProjectsManager() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [editingProjectId, setEditingProjectId] = useState<string | null>(null);
  const [editForm, setEditForm] = useState<EditForm | null>(null);
  const [query, setQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("ทั้งหมด");
  const [statusFilter, setStatusFilter] = useState("ทั้งหมด");
  const [resourceFilter, setResourceFilter] = useState("ทั้งหมด");
  const [message, setMessage] = useState("");
  const fileInputRef = useRef<HTMLInputElement>(null);
  const recentActivities = getRecentActivity(5);
  const resourceCount = projects.reduce((total, project) => total + project.resources.length, 0);
  const noteCount = projects.filter((project) => project.notes.trim() || project.instructions.trim()).length;

  const resourceTypes = Array.from(
    new Set(projects.flatMap((project) => project.resources.map((resource) => resource.kind)))
  );

  const filteredProjects = projects.filter((project) => {
    const normalizedQuery = query.trim().toLowerCase();
    const projectText = [
      project.title,
      project.description,
      project.category,
      project.status,
      project.outcome,
      project.notes,
      project.instructions,
      ...project.tags,
      ...project.resources.flatMap((resource) => [
        resource.name,
        resource.kind,
        resource.category,
        resource.description,
        resource.host,
        resource.url
      ])
    ]
      .join(" ")
      .toLowerCase();

    const matchesQuery = !normalizedQuery || projectText.includes(normalizedQuery);
    const matchesCategory = categoryFilter === "ทั้งหมด" || project.category === categoryFilter;
    const matchesStatus = statusFilter === "ทั้งหมด" || project.status === statusFilter;
    const matchesResource = resourceFilter === "ทั้งหมด" || project.resources.some((resource) => resource.kind === resourceFilter);

    return matchesQuery && matchesCategory && matchesStatus && matchesResource;
  });

  useEffect(() => {
    setProjects(getProjects());

    function syncProjects() {
      setProjects(getProjects());
    }

    window.addEventListener("storage", syncProjects);
    window.addEventListener(projectsUpdatedEvent, syncProjects);
    window.addEventListener(projectActivityUpdatedEvent, syncProjects);

    return () => {
      window.removeEventListener("storage", syncProjects);
      window.removeEventListener(projectsUpdatedEvent, syncProjects);
      window.removeEventListener(projectActivityUpdatedEvent, syncProjects);
    };
  }, []);

  function handleProjectsChange(nextProjects: Project[]) {
    setProjects(nextProjects);
  }

  function exportJson() {
    const blob = new Blob([JSON.stringify(getProjects(), null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "kongyot-os-projects.json";
    link.click();
    URL.revokeObjectURL(url);
    setMessage("ส่งออกไฟล์ JSON แล้ว");
  }

  async function importJson(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) return;

    try {
      const rawValue = await file.text();
      const parsedValue = JSON.parse(rawValue) as Project[] | { projects?: Project[] };
      const importedProjects = Array.isArray(parsedValue) ? parsedValue : parsedValue.projects;

      if (!Array.isArray(importedProjects)) {
        setMessage("ไฟล์ JSON ไม่ใช่รูปแบบโปรเจกต์ของ Kongyot OS");
        return;
      }

      saveProjects(importedProjects);
      const nextProjects = getProjects();
      setProjects(nextProjects);
      recordProjectActivity({
        action: "นำเข้า JSON",
        detail: `นำเข้าโปรเจกต์ ${nextProjects.length} รายการ`
      });
      setMessage(`นำเข้าโปรเจกต์แล้ว ${nextProjects.length} รายการ`);
    } catch {
      setMessage("นำเข้าไม่สำเร็จ ตรวจสอบไฟล์ JSON อีกครั้ง");
    } finally {
      event.target.value = "";
    }
  }

  function resetDefaults() {
    const nextProjects = resetProjectsToDefault();
    setProjects(nextProjects);
    setEditingProjectId(null);
    setEditForm(null);
    setMessage("รีเซ็ตกลับเป็นข้อมูลเริ่มต้นแล้ว");
  }

  function addProject() {
    const now = Date.now();
    const nextProject: Project = {
      id: `project-${now}`,
      title: "โปรเจกต์ใหม่",
      description: "เพิ่มรายละเอียดของโปรเจกต์นี้",
      category: "Teaching",
      status: "planning",
      progress: 0,
      tags: ["Teaching"],
      owner: "ครูก้องยศ",
      href: "/projects",
      outcome: "กำลังจัดเตรียม",
      updatedAt: "อัปเดตล่าสุด: วันนี้",
      links: [],
      resources: [],
      notes: "",
      instructions: ""
    };
    const nextProjects = [...getProjects(), nextProject];

    saveProjects(nextProjects);
    recordProjectActivity({
      projectId: nextProject.id,
      projectTitle: nextProject.title,
      action: "เพิ่มโปรเจกต์",
      detail: "สร้างโปรเจกต์ใหม่ใน workspace"
    });
    setProjects(nextProjects);
    startEditing(nextProject);
    setMessage("เพิ่มโปรเจกต์ใหม่แล้ว");
  }

  function startEditing(project: Project) {
    setEditingProjectId(project.id);
    setEditForm({
      title: project.title,
      description: project.description,
      category: project.category,
      status: project.status,
      progress: project.progress,
      outcome: project.outcome,
      notes: project.notes,
      instructions: project.instructions
    });
  }

  function submitEdit(event: FormEvent<HTMLFormElement>, projectId: string) {
    event.preventDefault();
    if (!editForm) return;

    const nextProjects = updateProject(projectId, {
      ...editForm,
      progress: clampProgress(editForm.progress),
      tags: buildTags(editForm.category, editForm.title),
      updatedAt: "อัปเดตล่าสุด: วันนี้"
    });

    setProjects(nextProjects);
    setEditingProjectId(null);
    setEditForm(null);
    setMessage("บันทึกการแก้ไขโปรเจกต์แล้ว");
  }

  function removeProject(projectId: string) {
    const nextProjects = deleteProject(projectId);
    setProjects(nextProjects);
    setEditingProjectId(null);
    setEditForm(null);
    setMessage("ลบโปรเจกต์แล้ว");
  }

  return (
    <section>
      <div className="mb-6 rounded-[30px] border border-white/72 bg-white/76 p-5 shadow-soft backdrop-blur-2xl">
        <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
          <div>
            <p className="text-xs font-black uppercase tracking-[0.16em] text-kongyot-pink">Local Data</p>
            <h2 className="mt-2 text-xl font-black text-slate-950">จัดการข้อมูลโปรเจกต์ในเครื่องนี้</h2>
            <p className="mt-1 text-sm font-bold leading-6 text-slate-500">
              บันทึกลง localStorage key: {projectsStorageKey}
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={addProject}
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-[16px] bg-kongyot-purple/10 px-4 py-2 text-xs font-black text-kongyot-purple"
            >
              <Plus size={15} />
              เพิ่มโปรเจกต์
            </button>
            <button
              type="button"
              onClick={exportJson}
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-[16px] bg-slate-950 px-4 py-2 text-xs font-black text-white shadow-sm"
            >
              <Download size={15} />
              Export JSON
            </button>
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-[16px] bg-kongyot-blue/10 px-4 py-2 text-xs font-black text-kongyot-blue"
            >
              <FileInput size={15} />
              Import JSON
            </button>
            <button
              type="button"
              onClick={resetDefaults}
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-[16px] bg-kongyot-pink/10 px-4 py-2 text-xs font-black text-kongyot-pink"
            >
              <RotateCcw size={15} />
              Reset ค่าเริ่มต้น
            </button>
            <input ref={fileInputRef} type="file" accept="application/json" className="hidden" onChange={importJson} />
          </div>
        </div>

        {message ? <p className="mt-4 rounded-[18px] bg-kongyot-purple/10 px-4 py-3 text-sm font-bold text-kongyot-purple">{message}</p> : null}

        <div className="mt-5 flex flex-wrap gap-2">
          {projectCategories.map((category) => (
            <span key={category} className="rounded-full bg-white/82 px-3 py-1.5 text-xs font-black text-slate-500 shadow-sm">
              {category}
            </span>
          ))}
        </div>
      </div>

      <div className="mb-6 grid gap-4 md:grid-cols-2 xl:grid-cols-[0.8fr_0.8fr_0.8fr_1.2fr]">
        <WorkspaceStat title="โปรเจกต์" value={projects.length} icon={FolderKanban} tone="purple" />
        <WorkspaceStat title="ทรัพยากร" value={resourceCount} icon={Link2} tone="blue" />
        <WorkspaceStat title="มีโน้ต/วิธีใช้" value={noteCount} icon={StickyNote} tone="pink" />
        <div className="rounded-[28px] border border-white/72 bg-white/76 p-4 shadow-sm">
          <div className="mb-3 flex items-center gap-2">
            <Activity size={17} className="text-kongyot-purple" />
            <h3 className="text-sm font-black text-slate-950">กิจกรรมล่าสุด</h3>
          </div>
          <div className="grid gap-2">
            {recentActivities.length > 0 ? (
              recentActivities.slice(0, 3).map((activity) => (
                <div key={activity.id} className="rounded-[18px] bg-white/82 px-3 py-2 shadow-sm">
                  <p className="truncate text-xs font-black text-slate-900">{activity.action}</p>
                  <p className="truncate text-[11px] font-bold text-slate-500">{activity.projectTitle ?? activity.detail}</p>
                </div>
              ))
            ) : (
              <p className="rounded-[18px] border border-dashed border-slate-200 bg-white/70 px-3 py-3 text-xs font-bold text-slate-500">
                ยังไม่มีกิจกรรม
              </p>
            )}
          </div>
        </div>
      </div>

      <div className="mb-6 rounded-[28px] border border-white/72 bg-white/76 p-4 shadow-sm backdrop-blur-2xl">
        <div className="grid gap-3 xl:grid-cols-[1fr_220px_180px_220px]">
          <label className="relative block">
            <Search className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="ค้นหาโปรเจกต์ ทรัพยากร ลิงก์ โน้ต หรือคำสั่งใช้งาน"
              className="h-12 w-full rounded-[18px] border border-slate-200 bg-white pl-11 pr-4 text-sm font-bold outline-none focus:border-kongyot-pink focus:ring-4 focus:ring-kongyot-pink/10"
            />
          </label>
          <FilterSelect label="หมวด" value={categoryFilter} onChange={setCategoryFilter} options={["ทั้งหมด", ...projectCategories]} />
          <FilterSelect
            label="สถานะ"
            value={statusFilter}
            onChange={setStatusFilter}
            options={statusOptions.map((option) => option.value)}
            labels={Object.fromEntries(statusOptions.map((option) => [option.value, option.label]))}
          />
          <FilterSelect label="ชนิดลิงก์" value={resourceFilter} onChange={setResourceFilter} options={["ทั้งหมด", ...resourceTypes]} />
        </div>
        <p className="mt-3 inline-flex items-center gap-2 rounded-full bg-kongyot-blue/10 px-3 py-1.5 text-xs font-black text-kongyot-blue">
          <Filter size={14} />
          แสดง {filteredProjects.length} จาก {projects.length} โปรเจกต์
        </p>
      </div>

      <div className="grid gap-5 xl:grid-cols-2">
        {filteredProjects.map((project) => (
          <div key={project.id} className="space-y-3">
            <ProjectCard project={project} onProjectsChange={handleProjectsChange} />

            <div className="flex flex-wrap gap-2 rounded-[24px] border border-white/72 bg-white/72 p-3 shadow-sm">
              <button
                type="button"
                onClick={() => startEditing(project)}
                className="inline-flex min-h-10 items-center justify-center gap-2 rounded-[14px] bg-slate-950 px-3 py-2 text-xs font-black text-white"
              >
                <Save size={14} />
                แก้ไขโปรเจกต์
              </button>
              <button
                type="button"
                onClick={() => removeProject(project.id)}
                className="inline-flex min-h-10 items-center justify-center gap-2 rounded-[14px] bg-kongyot-pink/10 px-3 py-2 text-xs font-black text-kongyot-pink"
              >
                <Trash2 size={14} />
                ลบโปรเจกต์
              </button>
            </div>

            {editingProjectId === project.id && editForm ? (
              <form onSubmit={(event) => submitEdit(event, project.id)} className="grid gap-3 rounded-[24px] border border-white/72 bg-white/84 p-4 shadow-sm">
                <label className="block">
                  <span className="text-xs font-black text-slate-600">ชื่อโปรเจกต์</span>
                  <input
                    value={editForm.title}
                    onChange={(event) => setEditForm({ ...editForm, title: event.target.value })}
                    className="mt-2 h-11 w-full rounded-[16px] border border-slate-200 bg-white px-3 text-sm font-bold outline-none focus:border-kongyot-pink focus:ring-4 focus:ring-kongyot-pink/10"
                  />
                </label>
                <div className="grid gap-3 lg:grid-cols-2">
                  <label className="block">
                    <span className="text-xs font-black text-slate-600">โน้ต</span>
                    <textarea
                      value={editForm.notes}
                      onChange={(event) => setEditForm({ ...editForm, notes: event.target.value })}
                      placeholder="จดสิ่งที่ต้องจำเกี่ยวกับโปรเจกต์นี้"
                      className="mt-2 min-h-24 w-full rounded-[16px] border border-slate-200 bg-white px-3 py-3 text-sm font-bold leading-6 outline-none focus:border-kongyot-pink focus:ring-4 focus:ring-kongyot-pink/10"
                    />
                  </label>
                  <label className="block">
                    <span className="text-xs font-black text-slate-600">วิธีใช้ / คำสั่งงาน</span>
                    <textarea
                      value={editForm.instructions}
                      onChange={(event) => setEditForm({ ...editForm, instructions: event.target.value })}
                      placeholder="ขั้นตอนเปิดใช้งาน หรือสิ่งที่ต้องทำก่อนใช้ลิงก์"
                      className="mt-2 min-h-24 w-full rounded-[16px] border border-slate-200 bg-white px-3 py-3 text-sm font-bold leading-6 outline-none focus:border-kongyot-pink focus:ring-4 focus:ring-kongyot-pink/10"
                    />
                  </label>
                </div>
                <label className="block">
                  <span className="text-xs font-black text-slate-600">รายละเอียด</span>
                  <textarea
                    value={editForm.description}
                    onChange={(event) => setEditForm({ ...editForm, description: event.target.value })}
                    className="mt-2 min-h-20 w-full rounded-[16px] border border-slate-200 bg-white px-3 py-3 text-sm font-bold leading-6 outline-none focus:border-kongyot-pink focus:ring-4 focus:ring-kongyot-pink/10"
                  />
                </label>
                <div className="grid gap-3 sm:grid-cols-3">
                  <label className="block">
                    <span className="text-xs font-black text-slate-600">หมวด</span>
                    <select
                      value={editForm.category}
                      onChange={(event) => setEditForm({ ...editForm, category: event.target.value })}
                      className="mt-2 h-11 w-full rounded-[16px] border border-slate-200 bg-white px-3 text-sm font-bold outline-none focus:border-kongyot-pink focus:ring-4 focus:ring-kongyot-pink/10"
                    >
                      {projectCategories.map((category) => (
                        <option key={category} value={category}>
                          {category}
                        </option>
                      ))}
                    </select>
                  </label>
                  <label className="block">
                    <span className="text-xs font-black text-slate-600">สถานะ</span>
                    <select
                      value={editForm.status}
                      onChange={(event) => setEditForm({ ...editForm, status: event.target.value as ProjectStatus })}
                      className="mt-2 h-11 w-full rounded-[16px] border border-slate-200 bg-white px-3 text-sm font-bold outline-none focus:border-kongyot-pink focus:ring-4 focus:ring-kongyot-pink/10"
                    >
                      <option value="active">ใช้งานจริง</option>
                      <option value="planning">วางแผน</option>
                      <option value="complete">เสร็จแล้ว</option>
                    </select>
                  </label>
                  <label className="block">
                    <span className="text-xs font-black text-slate-600">ความคืบหน้า</span>
                    <input
                      type="number"
                      min="0"
                      max="100"
                      value={editForm.progress}
                      onChange={(event) => setEditForm({ ...editForm, progress: Number(event.target.value) })}
                      className="mt-2 h-11 w-full rounded-[16px] border border-slate-200 bg-white px-3 text-sm font-bold outline-none focus:border-kongyot-pink focus:ring-4 focus:ring-kongyot-pink/10"
                    />
                  </label>
                </div>
                <label className="block">
                  <span className="text-xs font-black text-slate-600">ผลลัพธ์</span>
                  <input
                    value={editForm.outcome}
                    onChange={(event) => setEditForm({ ...editForm, outcome: event.target.value })}
                    className="mt-2 h-11 w-full rounded-[16px] border border-slate-200 bg-white px-3 text-sm font-bold outline-none focus:border-kongyot-pink focus:ring-4 focus:ring-kongyot-pink/10"
                  />
                </label>
                <div className="flex flex-wrap gap-2">
                  <button type="submit" className="inline-flex min-h-10 items-center justify-center gap-2 rounded-[14px] bg-slate-950 px-3 py-2 text-xs font-black text-white">
                    <Save size={14} />
                    บันทึก
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setEditingProjectId(null);
                      setEditForm(null);
                    }}
                    className="inline-flex min-h-10 items-center justify-center rounded-[14px] bg-slate-100 px-3 py-2 text-xs font-black text-slate-600"
                  >
                    ยกเลิก
                  </button>
                </div>
              </form>
            ) : null}
          </div>
        ))}
      </div>

      {filteredProjects.length === 0 ? (
        <div className="rounded-[28px] border border-white/72 bg-white/76 p-8 text-center text-sm font-bold text-slate-500 shadow-sm">
          ไม่พบโปรเจกต์หรือทรัพยากรที่ตรงกับตัวกรอง
        </div>
      ) : null}
    </section>
  );
}

function WorkspaceStat({
  title,
  value,
  icon: Icon,
  tone
}: {
  title: string;
  value: number;
  icon: typeof FolderKanban;
  tone: "pink" | "blue" | "purple";
}) {
  const colorClass = {
    pink: "bg-kongyot-pink/10 text-kongyot-pink",
    blue: "bg-kongyot-blue/10 text-kongyot-blue",
    purple: "bg-kongyot-purple/10 text-kongyot-purple"
  }[tone];

  return (
    <div className="rounded-[28px] border border-white/72 bg-white/76 p-4 shadow-sm">
      <div className="flex items-center justify-between gap-3">
        <span className={`grid h-11 w-11 place-items-center rounded-2xl ${colorClass}`}>
          <Icon size={19} />
        </span>
        <span className="text-3xl font-black text-slate-950">{value}</span>
      </div>
      <p className="mt-3 text-sm font-black text-slate-700">{title}</p>
    </div>
  );
}

function FilterSelect({
  label,
  value,
  onChange,
  options,
  labels = {}
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: string[];
  labels?: Record<string, string>;
}) {
  return (
    <label className="block">
      <span className="sr-only">{label}</span>
      <select
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="h-12 w-full rounded-[18px] border border-slate-200 bg-white px-4 text-sm font-black text-slate-600 outline-none focus:border-kongyot-pink focus:ring-4 focus:ring-kongyot-pink/10"
      >
        {options.map((option) => (
          <option key={option} value={option}>
            {labels[option] ?? option}
          </option>
        ))}
      </select>
    </label>
  );
}

function clampProgress(value: number) {
  if (Number.isNaN(value)) return 0;
  return Math.min(100, Math.max(0, value));
}

function buildTags(category: string, title: string) {
  return Array.from(new Set([category, ...title.split(/\s+/).filter((word) => word.length > 3)].slice(0, 4)));
}
