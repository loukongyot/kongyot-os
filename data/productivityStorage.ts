import type { Project } from "@/data/projects";

export type ProductivityItemType = "project" | "resource" | "prompt" | "tool" | "note";

export type ProductivityItem = {
  id: string;
  type: ProductivityItemType;
  title: string;
  description: string;
  href?: string;
  external?: boolean;
  meta: string;
  tags: string[];
  projectId?: string;
};

export type RecentOpened = ProductivityItem & {
  openedAt: string;
};

export const favoritesStorageKey = "kongyot-os-favorites";
export const recentOpenedStorageKey = "kongyot-os-recent-opened";
export const favoritesUpdatedEvent = "kongyot-os-favorites-updated";
export const recentOpenedUpdatedEvent = "kongyot-os-recent-opened-updated";

export const productivityPrompts = [
  {
    id: "prompt-lesson-plan",
    title: "แผนสอนเร็ว",
    description: "สร้างโครงแผนการสอนพร้อมกิจกรรมและสื่อ",
    prompt: "ช่วยออกแบบแผนการสอนคอมพิวเตอร์ 1 คาบ สำหรับนักเรียนระดับประถม โดยมีวัตถุประสงค์ กิจกรรม ขั้นตอน สื่อ และการประเมินแบบใช้งานได้จริง",
    tags: ["Prompt", "Teaching", "Lesson"]
  },
  {
    id: "prompt-sheet-system",
    title: "ออกแบบระบบ Sheets",
    description: "ช่วยคิดโครงตาราง สูตร และ workflow",
    prompt: "ช่วยออกแบบ Google Sheets สำหรับระบบโรงเรียน โดยระบุ sheet ที่ต้องมี คอลัมน์ สูตรสำคัญ validation และ dashboard ที่ควรสร้าง",
    tags: ["Prompt", "Sheets", "System"]
  },
  {
    id: "prompt-parent-message",
    title: "ข้อความถึงผู้ปกครอง",
    description: "ร่างประกาศสุภาพ อ่านง่าย พร้อมส่ง",
    prompt: "ช่วยร่างข้อความภาษาไทยถึงผู้ปกครอง น้ำเสียงสุภาพ กระชับ เข้าใจง่าย สำหรับแจ้งเรื่องกิจกรรมหรือการติดตามนักเรียน",
    tags: ["Prompt", "Message", "School"]
  },
  {
    id: "prompt-apps-script",
    title: "Apps Script Helper",
    description: "แตก requirement ก่อนเขียนสคริปต์",
    prompt: "ช่วยวางแผน Apps Script สำหรับเชื่อม Google Forms, Sheets, Drive และ PDF โดยแยกขั้นตอน ฟังก์ชันที่ต้องมี และข้อควรระวัง",
    tags: ["Prompt", "Apps Script", "Automation"]
  }
];

export const productivityTools: ProductivityItem[] = [
  {
    id: "tool-ai-command",
    type: "tool",
    title: "AI Command Workspace",
    description: "พื้นที่สั่งงาน AI ส่วนตัวสำหรับจดไอเดีย prompt และเปิด workflow เร็ว",
    href: "/ai-command",
    meta: "AI Command",
    tags: ["AI", "Command", "Prompt", "Workspace", "Productivity"]
  },
  {
    id: "tool-prompt-lab",
    type: "tool",
    title: "Prompt Lab",
    description: "คลัง prompt pack ค้นหา favorite และคัดลอกไปใช้งานต่อได้ทันที",
    href: "/prompt-lab",
    meta: "Prompt",
    tags: ["Prompt", "AI Art", "Canva", "Coding", "Google Workspace"]
  },
  {
    id: "tool-knowledge-feed",
    type: "tool",
    title: "Knowledge Feed",
    description: "ฟีดความรู้ AI tools และ media design ที่บันทึกเก็บไว้ใช้ต่อได้",
    href: "/knowledge-feed",
    meta: "Knowledge",
    tags: ["AI", "Knowledge", "Feed", "Media Design", "Tools"]
  },
  {
    id: "tool-workspace-center",
    type: "tool",
    title: "Workspace Center",
    description: "ศูนย์เปิด Gmail, Drive, Sheets, Forms, Canva และ ChatGPT แบบเร็ว",
    href: "/workspace-center",
    meta: "Workspace",
    tags: ["Gmail", "Drive", "Sheets", "Forms", "Canva", "ChatGPT"]
  },
  {
    id: "tool-teacher-workspace",
    type: "tool",
    title: "Teacher Workspace",
    description: "เปิดห้องทำงานครูสำหรับกิจกรรม AI, submissions, prompt packs และ workspace links",
    href: "/teacher/dashboard",
    meta: "Teacher",
    tags: ["Teacher", "Workspace", "Submissions", "Activities", "Prompt"]
  },
  {
    id: "tool-student-creator",
    type: "tool",
    title: "Student Creator",
    description: "เปิดประสบการณ์สร้างการ์ตูน AI แบบทีละขั้นสำหรับนักเรียน",
    href: "/student/home",
    meta: "Student",
    tags: ["Student", "Creator", "Cartoon", "Prompt", "Draft", "Submit"]
  },
  {
    id: "tool-ai-cartoon",
    type: "tool",
    title: "AI Cartoon Studio",
    description: "เปิดสตูดิโอสร้างการ์ตูน AI สำหรับเด็กและครู",
    href: "/ai-cartoon-studio",
    meta: "AI Studio",
    tags: ["AI", "Cartoon", "Student", "Teacher", "Prompt"]
  },
  {
    id: "tool-projects",
    type: "tool",
    title: "Projects",
    description: "เปิด control room ของโปรเจกต์ทั้งหมด",
    href: "/projects",
    meta: "System",
    tags: ["Projects", "Workspace"]
  },
  {
    id: "tool-daily",
    type: "tool",
    title: "Daily Tools",
    description: "เปิดเครื่องมือประจำวัน พรอมต์ และโน้ต",
    href: "/daily-tools",
    meta: "System",
    tags: ["Daily", "Tools", "Notes"]
  },
  {
    id: "tool-drive",
    type: "tool",
    title: "Google Drive",
    description: "เปิด Google Drive หลัก",
    href: "https://drive.google.com/",
    external: true,
    meta: "Google",
    tags: ["Drive", "Google Workspace"]
  },
  {
    id: "tool-canva",
    type: "tool",
    title: "Canva",
    description: "เปิด Canva สำหรับงานออกแบบ",
    href: "https://www.canva.com/",
    external: true,
    meta: "Design",
    tags: ["Canva", "Design"]
  },
  {
    id: "tool-google-workspace",
    type: "tool",
    title: "Google Workspace",
    description: "เปิดศูนย์ลิงก์ Gmail, Drive, Forms, Sheets และ Canva",
    href: "/google-workspace",
    meta: "Workspace",
    tags: ["Google", "Drive", "Forms", "Sheets", "Gmail", "Canva"]
  },
  {
    id: "tool-creative-studio",
    type: "tool",
    title: "Creative Studio",
    description: "เปิดพื้นที่งานออกแบบ ภาพประกอบ และ Canva launcher",
    href: "/creative-studio",
    meta: "Creative",
    tags: ["Creative", "Canva", "Design", "Media"]
  },
  {
    id: "tool-teaching",
    type: "tool",
    title: "Teaching Center",
    description: "เปิดศูนย์สื่อและบทเรียน",
    href: "/teaching-center",
    meta: "Teaching",
    tags: ["Teaching", "Materials"]
  }
];

export function getFavorites() {
  if (typeof window === "undefined") return [];

  try {
    const rawValue = window.localStorage.getItem(favoritesStorageKey);
    return rawValue ? (JSON.parse(rawValue) as string[]) : [];
  } catch {
    return [];
  }
}

export function saveFavorites(favorites: string[]) {
  if (typeof window === "undefined") return;

  window.localStorage.setItem(favoritesStorageKey, JSON.stringify(Array.from(new Set(favorites))));
  window.dispatchEvent(new Event(favoritesUpdatedEvent));
}

export function toggleFavoriteItem(itemId: string) {
  const favorites = getFavorites();
  const nextFavorites = favorites.includes(itemId)
    ? favorites.filter((favoriteId) => favoriteId !== itemId)
    : [...favorites, itemId];

  saveFavorites(nextFavorites);
  return nextFavorites;
}

export function isFavoriteItem(itemId: string) {
  return getFavorites().includes(itemId);
}

export function getRecentOpened(limit = 12): RecentOpened[] {
  if (typeof window === "undefined") return [];

  try {
    const rawValue = window.localStorage.getItem(recentOpenedStorageKey);
    const items = rawValue ? (JSON.parse(rawValue) as RecentOpened[]) : [];
    return items.slice(0, limit);
  } catch {
    return [];
  }
}

export function recordRecentOpened(item: ProductivityItem) {
  if (typeof window === "undefined") return;

  const recentItem: RecentOpened = {
    ...item,
    openedAt: new Date().toISOString()
  };
  const nextItems = [
    recentItem,
    ...getRecentOpened(40).filter((recent) => recent.id !== item.id)
  ].slice(0, 40);

  window.localStorage.setItem(recentOpenedStorageKey, JSON.stringify(nextItems));
  window.dispatchEvent(new Event(recentOpenedUpdatedEvent));
}

export function buildProductivityItems(projects: Project[], dailyNotes = ""): ProductivityItem[] {
  const projectItems = projects.map((project) => ({
    id: `project:${project.id}`,
    type: "project" as const,
    title: project.title,
    description: project.description,
    href: `/projects/${project.id}`,
    meta: project.category,
    tags: [...project.tags, project.status, project.outcome],
    projectId: project.id
  }));

  const resourceItems = projects.flatMap((project) =>
    project.resources.map((resource) => ({
      id: `resource:${resource.id}`,
      type: "resource" as const,
      title: resource.name,
      description: `${resource.description} • ${project.title}`,
      href: resource.url,
      external: true,
      meta: resource.kind,
      tags: [resource.kind, resource.category, resource.host, project.title, ...project.tags],
      projectId: project.id
    }))
  );

  const noteItems = projects
    .filter((project) => project.notes.trim() || project.instructions.trim())
    .map((project) => ({
      id: `note:${project.id}`,
      type: "note" as const,
      title: `โน้ต: ${project.title}`,
      description: [project.notes, project.instructions].filter(Boolean).join(" ").slice(0, 180),
      href: `/projects/${project.id}`,
      meta: "Notes",
      tags: ["Notes", "Instructions", ...project.tags],
      projectId: project.id
    }));

  const promptItems = productivityPrompts.map((prompt) => ({
    id: `prompt:${prompt.id}`,
    type: "prompt" as const,
    title: prompt.title,
    description: prompt.description,
    meta: "Prompt",
    tags: prompt.tags
  }));

  const dailyNoteItem = dailyNotes.trim()
    ? [{
        id: "note:daily-tools",
        type: "note" as const,
        title: "Daily Notes",
        description: dailyNotes.slice(0, 180),
        href: "/daily-tools",
        meta: "Daily Tools",
        tags: ["Daily", "Notes"]
      }]
    : [];

  return [...productivityTools, ...projectItems, ...resourceItems, ...noteItems, ...dailyNoteItem, ...promptItems];
}

export function searchProductivityItems(items: ProductivityItem[], query: string) {
  const normalizedQuery = query.trim().toLowerCase();
  if (!normalizedQuery) return items;

  return items.filter((item) =>
    [item.title, item.description, item.meta, item.type, ...item.tags]
      .join(" ")
      .toLowerCase()
      .includes(normalizedQuery)
  );
}
