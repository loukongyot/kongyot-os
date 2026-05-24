"use client";

import Link from "next/link";
import {
  ArrowUpRight,
  Bot,
  CalendarCheck,
  Check,
  Copy,
  ExternalLink,
  FileText,
  FolderOpen,
  GraduationCap,
  LayoutTemplate,
  Link2,
  Plus,
  Search,
  Sparkles,
  Star,
  StickyNote,
  Wand2
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import type { Project, ProjectResource } from "@/data/projects";
import {
  getProjects,
  getRecentActivity,
  projectActivityUpdatedEvent,
  projectsUpdatedEvent,
  recordProjectActivity,
  type ProjectActivity
} from "@/data/projectStorage";
import { favoritesUpdatedEvent, getFavorites, recordRecentOpened, toggleFavoriteItem } from "@/data/productivityStorage";
import { PageHeader } from "@/components/PageHeader";

type ToolItem = {
  id: string;
  title: string;
  description: string;
  href?: string;
  action?: () => void;
  icon: LucideIcon;
  tone: "pink" | "blue" | "purple" | "slate";
  meta: string;
};

const dailyToolsStorageKey = "kongyot-os-daily-tools";

const defaultDailyState = {
  notes: "",
  favorites: [] as string[]
};

const promptLaunchers = [
  {
    id: "prompt-lesson-plan",
    title: "แผนสอนเร็ว",
    description: "สร้างโครงแผนการสอนพร้อมกิจกรรมและสื่อ",
    prompt: "ช่วยออกแบบแผนการสอนคอมพิวเตอร์ 1 คาบ สำหรับนักเรียนระดับประถม โดยมีวัตถุประสงค์ กิจกรรม ขั้นตอน สื่อ และการประเมินแบบใช้งานได้จริง"
  },
  {
    id: "prompt-sheet-system",
    title: "ออกแบบระบบ Sheets",
    description: "ช่วยคิดโครงตาราง สูตร และ workflow",
    prompt: "ช่วยออกแบบ Google Sheets สำหรับระบบโรงเรียน โดยระบุ sheet ที่ต้องมี คอลัมน์ สูตรสำคัญ validation และ dashboard ที่ควรสร้าง"
  },
  {
    id: "prompt-parent-message",
    title: "ข้อความถึงผู้ปกครอง",
    description: "ร่างประกาศสุภาพ อ่านง่าย พร้อมส่ง",
    prompt: "ช่วยร่างข้อความภาษาไทยถึงผู้ปกครอง น้ำเสียงสุภาพ กระชับ เข้าใจง่าย สำหรับแจ้งเรื่องกิจกรรมหรือการติดตามนักเรียน"
  },
  {
    id: "prompt-apps-script",
    title: "Apps Script Helper",
    description: "แตก requirement ก่อนเขียนสคริปต์",
    prompt: "ช่วยวางแผน Apps Script สำหรับเชื่อม Google Forms, Sheets, Drive และ PDF โดยแยกขั้นตอน ฟังก์ชันที่ต้องมี และข้อควรระวัง"
  }
];

const canvaLaunchers = [
  { id: "canva-home", title: "Canva Home", href: "https://www.canva.com/", description: "เปิดหน้าแรก Canva" },
  { id: "canva-design", title: "งานออกแบบ", href: "https://www.canva.com/design", description: "ไปยังงานออกแบบล่าสุด" },
  { id: "canva-templates", title: "Templates", href: "https://www.canva.com/templates/", description: "ค้นหาเทมเพลตพร้อมใช้" },
  { id: "canva-edu", title: "Canva Education", href: "https://www.canva.com/education/", description: "เครื่องมือสำหรับการศึกษา" }
];

const teachingTools = [
  { id: "teach-center", title: "Teaching Center", href: "/teaching-center", description: "เปิดคลังสื่อการสอน" },
  { id: "teach-materials", title: "สื่อการสอน", href: "/teaching-materials", description: "เปิดหน้าใบงานและสื่อ" },
  { id: "student-systems", title: "ระบบนักเรียน", href: "/student-systems", description: "เปิดระบบข้อมูลนักเรียน" },
  { id: "daily-stats", title: "สถิติรายวัน", href: "/dashboards", description: "เปิด dashboard รายงาน" }
];

const toneClass = {
  pink: "bg-kongyot-pink/10 text-kongyot-pink",
  blue: "bg-kongyot-blue/10 text-kongyot-blue",
  purple: "bg-kongyot-purple/10 text-kongyot-purple",
  slate: "bg-slate-100 text-slate-700"
};

export function DailyToolsWorkspace() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [activities, setActivities] = useState<ProjectActivity[]>([]);
  const [favorites, setFavorites] = useState<string[]>([]);
  const [notes, setNotes] = useState("");
  const [query, setQuery] = useState("");
  const [copiedPromptId, setCopiedPromptId] = useState<string | null>(null);
  const [message, setMessage] = useState("");

  useEffect(() => {
    syncWorkspace();
    const storedState = readDailyState();
    setFavorites(getFavorites());
    setNotes(storedState.notes);

    window.addEventListener("storage", syncWorkspace);
    window.addEventListener(projectsUpdatedEvent, syncWorkspace);
    window.addEventListener(projectActivityUpdatedEvent, syncWorkspace);
    window.addEventListener(favoritesUpdatedEvent, syncWorkspace);

    return () => {
      window.removeEventListener("storage", syncWorkspace);
      window.removeEventListener(projectsUpdatedEvent, syncWorkspace);
      window.removeEventListener(projectActivityUpdatedEvent, syncWorkspace);
      window.removeEventListener(favoritesUpdatedEvent, syncWorkspace);
    };
  }, []);

  const driveResources = useMemo(() => {
    return projects
      .flatMap((project) => project.resources.map((resource) => ({ ...resource, projectTitle: project.title })))
      .filter((resource) => resource.kind === "Google Drive" || resource.kind === "Google Docs" || resource.kind === "Google Sheets" || resource.kind === "Google Slides")
      .slice(0, 8);
  }, [projects]);

  const quickActions: ToolItem[] = [
    {
      id: "open-projects",
      title: "เปิด Projects",
      description: "เข้า control room ของโปรเจกต์ทั้งหมด",
      href: "/projects",
      icon: FolderOpen,
      tone: "purple",
      meta: `${projects.length} โปรเจกต์`
    },
    {
      id: "open-first-project",
      title: "เปิดโปรเจกต์ล่าสุด",
      description: "เข้า workspace ของโปรเจกต์แรกทันที",
      href: projects[0] ? `/projects/${projects[0].id}` : "/projects",
      icon: ArrowUpRight,
      tone: "blue",
      meta: "Workspace"
    },
    {
      id: "new-note",
      title: "เพิ่ม Daily Note",
      description: "วาง timestamp แล้วจดต่อได้ทันที",
      action: addTimestampNote,
      icon: Plus,
      tone: "pink",
      meta: "Local"
    },
    {
      id: "open-drive",
      title: "Google Drive",
      description: "เปิด Drive หลักแบบเร็ว",
      href: "https://drive.google.com/",
      icon: Link2,
      tone: "slate",
      meta: "External"
    }
  ];

  const searchableText = query.trim().toLowerCase();
  const filteredQuickActions = filterTools(quickActions, searchableText);
  const filteredPrompts = promptLaunchers.filter((prompt) => filterText([prompt.title, prompt.description, prompt.prompt], searchableText));
  const filteredTeachingTools = teachingTools.filter((tool) => filterText([tool.title, tool.description], searchableText));
  const filteredCanvaLaunchers = canvaLaunchers.filter((tool) => filterText([tool.title, tool.description], searchableText));
  const favoriteTools = [...quickActions, ...promptLaunchers.map(promptToTool), ...teachingTools.map(teachingToTool), ...canvaLaunchers.map(canvaToTool)]
    .filter((tool) => favorites.includes(tool.id));

  function syncWorkspace() {
    setProjects(getProjects());
    setActivities(getRecentActivity(8));
    setFavorites(getFavorites());
  }

  function saveDailyState(nextState: typeof defaultDailyState) {
    window.localStorage.setItem(dailyToolsStorageKey, JSON.stringify(nextState));
  }

  function updateNotes(value: string) {
    setNotes(value);
    saveDailyState({ notes: value, favorites });
  }

  function saveNotes() {
    saveDailyState({ notes, favorites });
    recordProjectActivity({
      action: "บันทึก Daily Notes",
      detail: "อัปเดตโน้ตประจำวันใน Daily Tools"
    });
    setMessage("บันทึก Daily Notes แล้ว");
  }

  function addTimestampNote() {
    const stamp = new Date().toLocaleString("th-TH", { dateStyle: "medium", timeStyle: "short" });
    const nextNotes = `${notes}${notes.trim() ? "\n\n" : ""}- ${stamp}: `;
    updateNotes(nextNotes);
    setMessage("เพิ่มบรรทัดโน้ตพร้อมเวลาแล้ว");
  }

  function toggleFavorite(id: string) {
    const nextFavorites = toggleFavoriteItem(id);
    setFavorites(nextFavorites);
    saveDailyState({ notes, favorites: nextFavorites });
  }

  async function copyPrompt(id: string, prompt: string) {
    await navigator.clipboard.writeText(prompt);
    setCopiedPromptId(id);
    recordProjectActivity({
      action: "คัดลอก Prompt",
      detail: promptLaunchers.find((item) => item.id === id)?.title ?? "AI Prompt"
    });
    window.setTimeout(() => setCopiedPromptId(null), 1400);
  }

  return (
    <div>
      <PageHeader
        eyebrow="Daily Tools"
        title="เครื่องมือประจำวัน"
        description="เปิดงานเร็ว คัดลอกพรอมต์ จดโน้ต และเข้าถึง Drive / Canva / สื่อการสอนได้จากที่เดียว"
      />

      <div className="mb-6 rounded-[30px] border border-white/72 bg-white/76 p-4 shadow-soft backdrop-blur-2xl">
        <label className="relative block">
          <Search className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="ค้นหาเครื่องมือ พรอมต์ Canva Drive หรือโปรเจกต์"
            className="h-12 w-full rounded-[18px] border border-slate-200 bg-white pl-11 pr-4 text-sm font-bold outline-none focus:border-kongyot-pink focus:ring-4 focus:ring-kongyot-pink/10"
          />
        </label>
      </div>

      <div className="grid gap-6">
        <ToolSection title="Quick Actions" icon={Sparkles}>
          <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-4">
            {filteredQuickActions.map((tool) => (
              <ToolButton key={tool.id} tool={tool} favorite={favorites.includes(tool.id)} onFavorite={toggleFavorite} />
            ))}
          </div>
        </ToolSection>

        <section className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
          <ToolSection title="AI Prompt Quick Launch" icon={Wand2}>
            <div className="grid gap-3 md:grid-cols-2">
              {filteredPrompts.map((prompt) => (
                <article key={prompt.id} className="rounded-[24px] bg-white/82 p-4 shadow-sm">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h3 className="text-sm font-black text-slate-950">{prompt.title}</h3>
                      <p className="mt-1 text-xs font-bold leading-5 text-slate-500">{prompt.description}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => toggleFavorite(prompt.id)}
                      className={`grid h-9 w-9 shrink-0 place-items-center rounded-full ${favorites.includes(prompt.id) ? "bg-kongyot-pink/10 text-kongyot-pink" : "bg-slate-100 text-slate-400"}`}
                    >
                      <Star size={15} />
                    </button>
                  </div>
                  <button
                    type="button"
                    onClick={() => copyPrompt(prompt.id, prompt.prompt)}
                    className="mt-4 inline-flex min-h-10 w-full items-center justify-center gap-2 rounded-[16px] bg-slate-950 px-3 py-2 text-xs font-black text-white"
                  >
                    {copiedPromptId === prompt.id ? <Check size={15} /> : <Copy size={15} />}
                    {copiedPromptId === prompt.id ? "คัดลอกแล้ว" : "คัดลอก Prompt"}
                  </button>
                </article>
              ))}
            </div>
          </ToolSection>

          <ToolSection title="Daily Notes" icon={StickyNote}>
            <textarea
              value={notes}
              onChange={(event) => updateNotes(event.target.value)}
              placeholder="จดงานวันนี้ สิ่งที่ต้องตาม หรือไอเดียเร็ว ๆ"
              className="min-h-72 w-full rounded-[22px] border border-slate-200 bg-white px-4 py-3 text-sm font-bold leading-7 outline-none focus:border-kongyot-pink focus:ring-4 focus:ring-kongyot-pink/10"
            />
            <div className="mt-3 flex flex-wrap gap-2">
              <button type="button" onClick={saveNotes} className="inline-flex min-h-10 items-center justify-center gap-2 rounded-[16px] bg-slate-950 px-4 py-2 text-xs font-black text-white">
                <StickyNote size={15} />
                บันทึกโน้ต
              </button>
              <button type="button" onClick={addTimestampNote} className="inline-flex min-h-10 items-center justify-center gap-2 rounded-[16px] bg-kongyot-blue/10 px-4 py-2 text-xs font-black text-kongyot-blue">
                <Plus size={15} />
                เพิ่มเวลา
              </button>
            </div>
            {message ? <p className="mt-3 rounded-[16px] bg-kongyot-purple/10 px-3 py-2 text-xs font-black text-kongyot-purple">{message}</p> : null}
          </ToolSection>
        </section>

        <section className="grid gap-6 xl:grid-cols-3">
          <ToolSection title="Teaching Quick Tools" icon={GraduationCap}>
            <div className="grid gap-3">
              {filteredTeachingTools.map((tool) => (
                <LauncherRow key={tool.id} id={tool.id} title={tool.title} description={tool.description} href={tool.href} favorite={favorites.includes(tool.id)} onFavorite={toggleFavorite} />
              ))}
            </div>
          </ToolSection>

          <ToolSection title="Canva Launcher" icon={LayoutTemplate}>
            <div className="grid gap-3">
              {filteredCanvaLaunchers.map((tool) => (
                <LauncherRow key={tool.id} id={tool.id} title={tool.title} description={tool.description} href={tool.href} favorite={favorites.includes(tool.id)} onFavorite={toggleFavorite} external />
              ))}
            </div>
          </ToolSection>

          <ToolSection title="Quick Drive Access" icon={FolderOpen}>
            <div className="grid gap-3">
              <LauncherRow id="drive-main" title="Google Drive หลัก" description="เปิด Drive ทั้งหมด" href="https://drive.google.com/" favorite={favorites.includes("drive-main")} onFavorite={toggleFavorite} external />
              {driveResources.map((resource) => (
                <DriveResourceRow key={resource.id} resource={resource} />
              ))}
              {driveResources.length === 0 ? (
                <p className="rounded-[20px] border border-dashed border-slate-200 bg-white/70 p-4 text-sm font-bold text-slate-500">
                  ยังไม่มีลิงก์ Drive ในโปรเจกต์ เพิ่มได้ที่หน้า Projects
                </p>
              ) : null}
            </div>
          </ToolSection>
        </section>

        <section className="grid gap-6 xl:grid-cols-[0.95fr_1.05fr]">
          <ToolSection title="Favorites" icon={Star}>
            {favoriteTools.length > 0 ? (
              <div className="grid gap-3 md:grid-cols-2">
                {favoriteTools.map((tool) => (
                  <ToolButton key={tool.id} tool={tool} favorite onFavorite={toggleFavorite} />
                ))}
              </div>
            ) : (
              <p className="rounded-[22px] border border-dashed border-slate-200 bg-white/70 p-5 text-sm font-bold text-slate-500">
                กดดาวที่เครื่องมือที่ใช้บ่อย แล้วจะมาอยู่ตรงนี้
              </p>
            )}
          </ToolSection>

          <ToolSection title="Recent Activity" icon={CalendarCheck}>
            <div className="grid gap-3 md:grid-cols-2">
              {activities.length > 0 ? (
                activities.map((activity) => (
                  <article key={activity.id} className="rounded-[22px] bg-white/82 p-4 shadow-sm">
                    <p className="text-sm font-black text-slate-950">{activity.action}</p>
                    <p className="mt-1 text-xs font-bold leading-5 text-slate-500">{activity.detail}</p>
                    {activity.projectTitle ? <p className="mt-2 text-xs font-black text-kongyot-blue">{activity.projectTitle}</p> : null}
                  </article>
                ))
              ) : (
                <p className="rounded-[22px] border border-dashed border-slate-200 bg-white/70 p-5 text-sm font-bold text-slate-500 md:col-span-2">
                  เมื่อเริ่มเพิ่มลิงก์ คัดลอก prompt หรือบันทึกโน้ต กิจกรรมจะแสดงที่นี่
                </p>
              )}
            </div>
          </ToolSection>
        </section>
      </div>
    </div>
  );
}

function ToolSection({ title, icon: Icon, children }: { title: string; icon: LucideIcon; children: React.ReactNode }) {
  return (
    <section className="rounded-[30px] border border-white/72 bg-white/76 p-5 shadow-soft backdrop-blur-2xl">
      <div className="mb-4 flex items-center gap-2">
        <span className="grid h-10 w-10 place-items-center rounded-2xl bg-kongyot-purple/10 text-kongyot-purple">
          <Icon size={18} />
        </span>
        <h2 className="text-xl font-black text-slate-950">{title}</h2>
      </div>
      {children}
    </section>
  );
}

function ToolButton({ tool, favorite, onFavorite }: { tool: ToolItem; favorite: boolean; onFavorite: (id: string) => void }) {
  const content = (
    <>
      <div className="flex items-start justify-between gap-3">
        <span className={`grid h-11 w-11 shrink-0 place-items-center rounded-2xl ${toneClass[tool.tone]}`}>
          <tool.icon size={19} />
        </span>
        <button
          type="button"
          onClick={(event) => {
            event.preventDefault();
            event.stopPropagation();
            onFavorite(tool.id);
          }}
          className={`grid h-9 w-9 shrink-0 place-items-center rounded-full ${favorite ? "bg-kongyot-pink/10 text-kongyot-pink" : "bg-white text-slate-400"}`}
        >
          <Star size={15} />
        </button>
      </div>
      <p className="mt-4 text-xs font-black uppercase tracking-[0.14em] text-kongyot-blue">{tool.meta}</p>
      <h3 className="mt-1 text-base font-black text-slate-950">{tool.title}</h3>
      <p className="mt-1 text-sm font-semibold leading-6 text-slate-500">{tool.description}</p>
    </>
  );

  const className = "block min-h-[178px] rounded-[24px] bg-white/82 p-4 text-left shadow-sm transition hover:-translate-y-0.5 hover:shadow-soft";

  if (tool.href) {
    return tool.href.startsWith("http") ? (
      <a href={tool.href} target="_blank" rel="noreferrer" onClick={() => recordRecentOpened(toolToProductivityItem(tool))} className={className}>
        {content}
      </a>
    ) : (
      <Link href={tool.href} onClick={() => recordRecentOpened(toolToProductivityItem(tool))} className={className}>
        {content}
      </Link>
    );
  }

  return (
    <button
      type="button"
      onClick={() => {
        recordRecentOpened(toolToProductivityItem(tool));
        tool.action?.();
      }}
      className={className}
    >
      {content}
    </button>
  );
}

function LauncherRow({
  id,
  title,
  description,
  href,
  favorite,
  onFavorite,
  external = false
}: {
  id: string;
  title: string;
  description: string;
  href: string;
  favorite: boolean;
  onFavorite: (id: string) => void;
  external?: boolean;
}) {
  const content = (
    <>
      <span className="min-w-0 flex-1">
        <span className="block truncate text-sm font-black text-slate-950">{title}</span>
        <span className="mt-1 block text-xs font-bold text-slate-500">{description}</span>
      </span>
      {external ? <ExternalLink className="shrink-0 text-kongyot-purple" size={16} /> : <ArrowUpRight className="shrink-0 text-kongyot-purple" size={16} />}
    </>
  );

  return (
    <div className="flex items-center gap-2">
      {external ? (
        <a href={href} target="_blank" rel="noreferrer" onClick={() => recordRecentOpened(launcherToProductivityItem(id, title, description, href, external))} className="flex min-h-16 min-w-0 flex-1 items-center justify-between gap-3 rounded-[20px] bg-white/82 p-4 shadow-sm">
          {content}
        </a>
      ) : (
        <Link href={href} onClick={() => recordRecentOpened(launcherToProductivityItem(id, title, description, href, external))} className="flex min-h-16 min-w-0 flex-1 items-center justify-between gap-3 rounded-[20px] bg-white/82 p-4 shadow-sm">
          {content}
        </Link>
      )}
      <button
        type="button"
        onClick={() => onFavorite(id)}
        className={`grid h-11 w-11 shrink-0 place-items-center rounded-[16px] ${favorite ? "bg-kongyot-pink/10 text-kongyot-pink" : "bg-white/82 text-slate-400"}`}
      >
        <Star size={15} />
      </button>
    </div>
  );
}

function DriveResourceRow({ resource }: { resource: ProjectResource & { projectTitle: string } }) {
  return (
    <a
      href={resource.url}
      target="_blank"
      rel="noreferrer"
      onClick={() =>
        recordRecentOpened({
          id: `resource:${resource.id}`,
          type: "resource",
          title: resource.name,
          description: `${resource.description} • ${resource.projectTitle}`,
          href: resource.url,
          external: true,
          meta: resource.kind,
          tags: [resource.kind, resource.category, resource.host, resource.projectTitle],
          projectId: resource.projectId
        })
      }
      className="flex min-h-16 items-center justify-between gap-3 rounded-[20px] bg-white/82 p-4 shadow-sm"
    >
      <span className="min-w-0">
        <span className="block truncate text-sm font-black text-slate-950">{resource.name}</span>
        <span className="mt-1 block truncate text-xs font-bold text-slate-500">{resource.projectTitle}</span>
      </span>
      <ExternalLink className="shrink-0 text-kongyot-blue" size={16} />
    </a>
  );
}

function toolToProductivityItem(tool: ToolItem) {
  return {
    id: tool.id,
    type: "tool" as const,
    title: tool.title,
    description: tool.description,
    href: tool.href,
    external: tool.href?.startsWith("http"),
    meta: tool.meta,
    tags: [tool.meta, tool.title]
  };
}

function launcherToProductivityItem(id: string, title: string, description: string, href: string, external: boolean) {
  return {
    id,
    type: "tool" as const,
    title,
    description,
    href,
    external,
    meta: external ? "External" : "Tool",
    tags: [title, description]
  };
}

function readDailyState() {
  if (typeof window === "undefined") return defaultDailyState;

  try {
    const rawValue = window.localStorage.getItem(dailyToolsStorageKey);
    return rawValue ? { ...defaultDailyState, ...JSON.parse(rawValue) } : defaultDailyState;
  } catch {
    return defaultDailyState;
  }
}

function filterTools(tools: ToolItem[], query: string) {
  return tools.filter((tool) => filterText([tool.title, tool.description, tool.meta], query));
}

function filterText(values: string[], query: string) {
  if (!query) return true;
  return values.join(" ").toLowerCase().includes(query);
}

function promptToTool(prompt: (typeof promptLaunchers)[number]): ToolItem {
  return {
    id: prompt.id,
    title: prompt.title,
    description: prompt.description,
    icon: Bot,
    tone: "pink",
    meta: "Prompt"
  };
}

function teachingToTool(tool: (typeof teachingTools)[number]): ToolItem {
  return {
    ...tool,
    icon: GraduationCap,
    tone: "blue",
    meta: "Teaching"
  };
}

function canvaToTool(tool: (typeof canvaLaunchers)[number]): ToolItem {
  return {
    ...tool,
    icon: LayoutTemplate,
    tone: "purple",
    meta: "Canva"
  };
}
