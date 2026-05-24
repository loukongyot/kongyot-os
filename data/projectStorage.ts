import { projects as defaultProjects } from "@/data/projects";
import type { Project, ProjectResource, WorkspaceLinkType } from "@/data/projects";

export const projectsStorageKey = "kongyot-os-projects";
export const projectsUpdatedEvent = "kongyot-os-projects-updated";
export const projectActivityStorageKey = "kongyot-os-activity";
export const projectActivityUpdatedEvent = "kongyot-os-activity-updated";

export type ProjectActivity = {
  id: string;
  projectId?: string;
  projectTitle?: string;
  action: string;
  detail: string;
  createdAt: string;
};

const legacyResourceStorageKeys = ["kongyot-os:project-resources:v2", "kongyot-os:project-resources:v1"];

const linkDetails: Record<WorkspaceLinkType, { category: string; description: string }> = {
  "Google Sheets": {
    category: "Data",
    description: "ตารางข้อมูลพร้อมใช้กับงานติดตามและรายงาน"
  },
  "Google Forms": {
    category: "Forms",
    description: "แบบฟอร์มสำหรับรับข้อมูล คำตอบ หรือการลงทะเบียน"
  },
  "Google Drive": {
    category: "Files",
    description: "โฟลเดอร์หรือไฟล์กลางสำหรับโปรเจกต์นี้"
  },
  "Google Docs": {
    category: "Documents",
    description: "เอกสารทำงาน แผนงาน หรือบันทึกที่เกี่ยวข้อง"
  },
  "Google Slides": {
    category: "Slides",
    description: "สไลด์นำเสนอหรือสื่อประกอบการสอน"
  },
  "Apps Script": {
    category: "Automation",
    description: "สคริปต์หรือเว็บแอปที่ช่วยให้งานอัตโนมัติ"
  },
  Canva: {
    category: "Design",
    description: "งานออกแบบ โปสเตอร์ พรีเซนต์ หรือเทมเพลต"
  },
  PDF: {
    category: "PDF",
    description: "เอกสาร PDF พร้อมเปิดอ่านหรือส่งต่อ"
  },
  Image: {
    category: "Media",
    description: "รูปภาพหรือสื่อภาพสำหรับใช้งานในโปรเจกต์"
  },
  "External URL": {
    category: "Web",
    description: "ลิงก์ภายนอกที่เกี่ยวข้องกับงานนี้"
  }
};

export function getProjects(): Project[] {
  if (typeof window === "undefined") {
    return cloneDefaultProjects();
  }

  try {
    const rawProjects = window.localStorage.getItem(projectsStorageKey);

    if (rawProjects) {
      return normalizeProjects(JSON.parse(rawProjects));
    }

    const seededProjects = mergeLegacyResources(cloneDefaultProjects());
    saveProjects(seededProjects);
    return seededProjects;
  } catch {
    return cloneDefaultProjects();
  }
}

export function saveProjects(projects: Project[]) {
  if (typeof window === "undefined") {
    return;
  }

  window.localStorage.setItem(projectsStorageKey, JSON.stringify(normalizeProjects(projects)));
  window.dispatchEvent(new Event(projectsUpdatedEvent));
}

export function addResourceToProject(projectId: string, resources: ProjectResource | ProjectResource[]) {
  const incomingResources = Array.isArray(resources) ? resources : [resources];
  const projects = getProjects();
  const nextProjects = projects.map((project) => {
    if (project.id !== projectId) return project;

    return {
      ...project,
      resources: mergeResources(project.resources ?? [], incomingResources)
    };
  });

  saveProjects(nextProjects);
  recordProjectActivity({
    projectId,
    projectTitle: projects.find((project) => project.id === projectId)?.title,
    action: "เพิ่มลิงก์",
    detail: `เพิ่มทรัพยากร ${incomingResources.length} รายการ`
  });
  return nextProjects;
}

export function updateProject(projectId: string, updates: Partial<Project>) {
  const projects = getProjects();
  const nextProjects = projects.map((project) => {
    if (project.id !== projectId) return project;

    return normalizeProject({
      ...project,
      ...updates,
      id: project.id
    });
  });

  saveProjects(nextProjects);
  recordProjectActivity({
    projectId,
    projectTitle: projects.find((project) => project.id === projectId)?.title,
    action: "แก้ไขโปรเจกต์",
    detail: "อัปเดตข้อมูล โปรเจกต์ โน้ต หรือคำสั่งงาน"
  });
  return nextProjects;
}

export function deleteProject(projectId: string) {
  const projects = getProjects();
  const deletedProject = projects.find((project) => project.id === projectId);
  const nextProjects = projects.filter((project) => project.id !== projectId);
  saveProjects(nextProjects);
  recordProjectActivity({
    projectId,
    projectTitle: deletedProject?.title,
    action: "ลบโปรเจกต์",
    detail: "นำโปรเจกต์ออกจาก workspace"
  });
  return nextProjects;
}

export function resetProjectsToDefault() {
  const nextProjects = cloneDefaultProjects();
  saveProjects(nextProjects);
  recordProjectActivity({
    action: "รีเซ็ตข้อมูล",
    detail: "กลับไปใช้ข้อมูลเริ่มต้นจาก data/projects.ts"
  });
  return nextProjects;
}

export function getRecentActivity(limit = 12): ProjectActivity[] {
  if (typeof window === "undefined") return [];

  try {
    const rawValue = window.localStorage.getItem(projectActivityStorageKey);
    const activities = rawValue ? (JSON.parse(rawValue) as ProjectActivity[]) : [];
    return activities.slice(0, limit);
  } catch {
    return [];
  }
}

export function recordProjectActivity(activity: Omit<ProjectActivity, "id" | "createdAt">) {
  if (typeof window === "undefined") return;

  const nextActivity: ProjectActivity = {
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    createdAt: new Date().toISOString(),
    ...activity
  };
  const activities = [nextActivity, ...getRecentActivity(40)].slice(0, 40);

  window.localStorage.setItem(projectActivityStorageKey, JSON.stringify(activities));
  window.dispatchEvent(new Event(projectActivityUpdatedEvent));
}

export function createProjectResource(projectId: string, rawUrl: string, customName = ""): ProjectResource {
  const url = normalizeUrl(rawUrl);
  const kind = detectLinkKind(url);
  const details = linkDetails[kind];
  const host = getHost(url);

  return {
    id: `${projectId}:${stableId(url)}`,
    projectId,
    name: customName.trim() || generateName(kind, url),
    url,
    kind,
    label: kind,
    category: details.category,
    description: details.description,
    host,
    createdAt: new Date().toISOString(),
    source: "pasted-link"
  };
}

export function extractUrls(value: string) {
  const tokens = value
    .split(/[\s"'<>]+/)
    .map((token) => token.trim().replace(/[),.;]+$/, ""))
    .filter(Boolean);

  return Array.from(
    new Set(
      tokens.filter((token) => {
        if (token.startsWith("http://") || token.startsWith("https://") || token.startsWith("data:image/")) return true;
        return /^[a-z0-9.-]+\.[a-z]{2,}([/:?#].*)?$/i.test(token);
      })
    )
  );
}

function normalizeProjects(value: unknown): Project[] {
  if (!Array.isArray(value)) return cloneDefaultProjects();
  return value.map((project) => normalizeProject(project)).filter(Boolean) as Project[];
}

function normalizeProject(value: unknown): Project {
  const project = value as Partial<Project>;

  return {
    id: String(project.id || stableId(String(project.title || "project"))),
    title: String(project.title || "โปรเจกต์ใหม่"),
    description: String(project.description || "ยังไม่มีรายละเอียด"),
    category: String(project.category || "Teaching"),
    status: project.status === "planning" || project.status === "complete" ? project.status : "active",
    progress: typeof project.progress === "number" ? project.progress : 0,
    tags: Array.isArray(project.tags) ? project.tags.map(String) : [],
    owner: String(project.owner || "ครูก้องยศ"),
    href: String(project.href || "/projects"),
    outcome: String(project.outcome || "พร้อมจัดการ"),
    updatedAt: String(project.updatedAt || "อัปเดตล่าสุด: วันนี้"),
    links: Array.isArray(project.links) ? project.links : [],
    resources: normalizeResources(project.resources, String(project.id || "project")),
    notes: String(project.notes || ""),
    instructions: String(project.instructions || "")
  };
}

function normalizeResources(value: unknown, projectId: string): ProjectResource[] {
  if (!Array.isArray(value)) return [];

  return value
    .map((resource) => {
      const item = resource as Partial<ProjectResource>;
      const url = typeof item.url === "string" ? item.url : "";
      if (!url) return null;

      return {
        ...createProjectResource(projectId, url, typeof item.name === "string" ? item.name : ""),
        id: typeof item.id === "string" ? item.id : `${projectId}:${stableId(url)}`,
        createdAt: typeof item.createdAt === "string" ? item.createdAt : new Date().toISOString()
      };
    })
    .filter(Boolean) as ProjectResource[];
}

function cloneDefaultProjects() {
  return defaultProjects.map((project) => ({
    ...project,
    links: project.links.map((link) => ({ ...link })),
    resources: (project.resources ?? []).map((resource) => ({ ...resource })),
    notes: project.notes,
    instructions: project.instructions
  }));
}

function mergeLegacyResources(projects: Project[]) {
  if (typeof window === "undefined") return projects;

  const legacyResources = legacyResourceStorageKeys
    .map((key) => {
      try {
        const rawValue = window.localStorage.getItem(key);
        return rawValue ? (JSON.parse(rawValue) as Record<string, Array<Record<string, unknown>>>) : {};
      } catch {
        return {};
      }
    })
    .reduce<Record<string, Array<Record<string, unknown>>>>((merged, current) => ({ ...merged, ...current }), {});

  if (Object.keys(legacyResources).length === 0) return projects;

  return projects.map((project) => {
    const resources = legacyResources[project.id] ?? [];

    return {
      ...project,
      resources: mergeResources(project.resources, normalizeResources(resources, project.id))
    };
  });
}

function mergeResources(currentResources: ProjectResource[], selectedResources: ProjectResource[]) {
  const resourceMap = new Map(currentResources.map((resource) => [resource.url, resource]));
  selectedResources.forEach((resource) => resourceMap.set(resource.url, resource));
  return Array.from(resourceMap.values());
}

function detectLinkKind(rawUrl: string): WorkspaceLinkType {
  const url = normalizeUrl(rawUrl).toLowerCase();
  const host = getHost(url).toLowerCase();
  const path = getPath(url).toLowerCase();

  if (host.includes("docs.google.com") && path.includes("/spreadsheets/")) return "Google Sheets";
  if (host.includes("docs.google.com") && path.includes("/forms/")) return "Google Forms";
  if (host.includes("forms.gle")) return "Google Forms";
  if (host.includes("docs.google.com") && path.includes("/document/")) return "Google Docs";
  if (host.includes("docs.google.com") && path.includes("/presentation/")) return "Google Slides";
  if (host.includes("drive.google.com")) return "Google Drive";
  if (host.includes("script.google.com") || host.includes("script.googleusercontent.com")) return "Apps Script";
  if (host.includes("canva.com")) return "Canva";
  if (path.endsWith(".pdf") || url.includes(".pdf?")) return "PDF";
  if (/\.(png|jpe?g|gif|webp|svg|avif)(\?|#|$)/.test(path) || url.startsWith("data:image/")) return "Image";

  return "External URL";
}

function normalizeUrl(value: string) {
  const trimmed = value.trim();
  if (trimmed.startsWith("http://") || trimmed.startsWith("https://") || trimmed.startsWith("data:image/")) {
    return trimmed;
  }
  return `https://${trimmed}`;
}

function getHost(url: string) {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return "external link";
  }
}

function getPath(url: string) {
  try {
    return new URL(url).pathname;
  } catch {
    return url;
  }
}

function generateName(kind: WorkspaceLinkType, url: string) {
  const host = getHost(url);
  const path = getPath(url)
    .split("/")
    .filter(Boolean)
    .slice(-2)
    .join(" / ");

  if (kind !== "External URL") return kind;
  return path ? `${host} - ${path}` : host;
}

function stableId(value: string) {
  let hash = 0;
  for (let index = 0; index < value.length; index += 1) {
    hash = (hash << 5) - hash + value.charCodeAt(index);
    hash |= 0;
  }
  return Math.abs(hash).toString(36);
}
