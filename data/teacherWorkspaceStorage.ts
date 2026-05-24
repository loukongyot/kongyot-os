import { promptBlocks, schoolArtStyles } from "@/data/cartoonStudioStorage";

export type TeacherActivityStatus = "draft" | "active" | "archived";

export type TeacherActivity = {
  id: string;
  title: string;
  description: string;
  classLevel: string;
  promptPackId: string;
  status: TeacherActivityStatus;
  createdAt: string;
  updatedAt: string;
};

export type PromptPack = {
  id: string;
  title: string;
  description: string;
  category: string;
  prompts: string[];
  tags: string[];
};

export type WorkspaceConnection = {
  id: string;
  title: string;
  status: "Connected" | "Ready" | "Offline";
  href: string;
  description: string;
  tags: string[];
};

export const teacherActivitiesStorageKey = "kongyot-os-teacher-activities";
export const teacherActivitiesUpdatedEvent = "kongyot-os-teacher-activities-updated";

export const workspaceConnections: WorkspaceConnection[] = [
  {
    id: "gmail",
    title: "Gmail",
    status: "Ready",
    href: "https://mail.google.com/",
    description: "เปิดอีเมลสำหรับรับงาน ประกาศ และติดตามข้อความ",
    tags: ["Email", "Google"]
  },
  {
    id: "drive",
    title: "Google Drive",
    status: "Ready",
    href: "https://drive.google.com/",
    description: "คลังไฟล์งานสอน รูปภาพ PDF และผลงานนักเรียน",
    tags: ["Files", "Google"]
  },
  {
    id: "forms",
    title: "Google Forms",
    status: "Ready",
    href: "https://forms.google.com/",
    description: "สร้างฟอร์มส่งงาน แบบทดสอบ และ exit ticket",
    tags: ["Forms", "Submit"]
  },
  {
    id: "sheets",
    title: "Google Sheets",
    status: "Ready",
    href: "https://sheets.google.com/",
    description: "จัดข้อมูลนักเรียน คะแนน และรายงานสรุป",
    tags: ["Data", "Reports"]
  },
  {
    id: "canva",
    title: "Canva",
    status: "Ready",
    href: "https://www.canva.com/",
    description: "ออกแบบใบงาน สไลด์ ภาพประกอบ และโปสเตอร์",
    tags: ["Design", "Creative"]
  },
  {
    id: "chatgpt",
    title: "ChatGPT",
    status: "Ready",
    href: "https://chatgpt.com/",
    description: "ช่วยร่าง prompt, feedback, lesson idea และสื่อการสอน",
    tags: ["AI", "Prompt"]
  },
  {
    id: "notebooklm",
    title: "NotebookLM",
    status: "Ready",
    href: "https://notebooklm.google.com/",
    description: "สรุปเอกสารและเตรียมแนวสอนจากแหล่งข้อมูล",
    tags: ["AI", "Research"]
  },
  {
    id: "ai-studio",
    title: "Google AI Studio",
    status: "Ready",
    href: "https://aistudio.google.com/",
    description: "ทดลอง prompt และไอเดีย AI workflow",
    tags: ["AI", "Google"]
  }
];

export const promptPacks: PromptPack[] = [
  {
    id: "cartoon-story",
    title: "AI Cartoon Story",
    description: "ชุดพร้อมต์สำหรับให้นักเรียนสร้างตัวละครและฉากนิทาน",
    category: "Student Creator",
    prompts: [
      "สร้างภาพการ์ตูนเด็กไทยในฉากโรงเรียน โทนสดใส เหมาะกับนักเรียนประถม",
      "ออกแบบตัวละครที่กำลังทำกิจกรรมสร้างสรรค์ในห้องเรียนอนาคต",
      "สร้างฉากนิทานภาพแนว Korean Storybook พร้อมแสงนุ่มและสีอบอุ่น"
    ],
    tags: ["Cartoon", "Story", "Student"]
  },
  {
    id: "worksheet",
    title: "Worksheet Builder",
    description: "พร้อมต์สำหรับสร้างใบงาน คำถาม และกิจกรรมสั้น",
    category: "Teaching",
    prompts: [
      "ช่วยสร้างใบงาน 1 หน้า พร้อมคำชี้แจง ตัวอย่าง และแบบฝึก 10 ข้อ",
      "ช่วยสร้างกิจกรรมในห้องเรียน 50 นาที มีนำเข้า กิจกรรมกลุ่ม สรุป และประเมิน",
      "ช่วยสร้าง rubric 4 ระดับสำหรับประเมินผลงานนักเรียน"
    ],
    tags: ["Worksheet", "Rubric", "Activity"]
  },
  {
    id: "coding-class",
    title: "Computer Classroom",
    description: "พร้อมต์สำหรับสอน HTML/CSS, Apps Script และ AI tools",
    category: "Computer",
    prompts: [
      "อธิบาย HTML/CSS ให้เด็กประถมเข้าใจแบบมีภารกิจและตัวอย่างภาพ",
      "ออกแบบกิจกรรม Apps Script แบบทีละขั้นสำหรับเชื่อม Forms กับ Sheets",
      "สร้าง challenge การเขียนโค้ดแบบเกม มีระดับง่าย กลาง ยาก"
    ],
    tags: ["Coding", "HTML", "Apps Script"]
  }
];

export function getTeacherActivities(): TeacherActivity[] {
  if (typeof window === "undefined") return defaultTeacherActivities();

  try {
    const rawValue = window.localStorage.getItem(teacherActivitiesStorageKey);
    if (!rawValue) {
      const defaults = defaultTeacherActivities();
      saveTeacherActivities(defaults);
      return defaults;
    }

    return normalizeActivities(JSON.parse(rawValue));
  } catch {
    return defaultTeacherActivities();
  }
}

export function saveTeacherActivities(activities: TeacherActivity[]) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(teacherActivitiesStorageKey, JSON.stringify(normalizeActivities(activities)));
  window.dispatchEvent(new Event(teacherActivitiesUpdatedEvent));
}

export function addTeacherActivity(activity: Omit<TeacherActivity, "id" | "createdAt" | "updatedAt">) {
  const now = new Date().toISOString();
  const nextActivity: TeacherActivity = {
    id: `activity-${Date.now()}`,
    createdAt: now,
    updatedAt: now,
    ...activity
  };
  const nextActivities = [nextActivity, ...getTeacherActivities()];
  saveTeacherActivities(nextActivities);
  return nextActivities;
}

export function updateTeacherActivity(activityId: string, updates: Partial<TeacherActivity>) {
  const nextActivities = getTeacherActivities().map((activity) =>
    activity.id === activityId ? { ...activity, ...updates, id: activity.id, updatedAt: new Date().toISOString() } : activity
  );
  saveTeacherActivities(nextActivities);
  return nextActivities;
}

export function getPromptBlocksSummary() {
  return {
    characters: promptBlocks.characters.length,
    activities: promptBlocks.activities.length,
    places: promptBlocks.places.length,
    styles: schoolArtStyles.length
  };
}

function normalizeActivities(value: unknown): TeacherActivity[] {
  if (!Array.isArray(value)) return defaultTeacherActivities();
  return value.map((item) => {
    const activity = item as Partial<TeacherActivity>;
    const now = new Date().toISOString();
    return {
      id: String(activity.id || `activity-${Date.now()}`),
      title: String(activity.title || "กิจกรรมใหม่"),
      description: String(activity.description || ""),
      classLevel: String(activity.classLevel || "ป.3"),
      promptPackId: String(activity.promptPackId || promptPacks[0].id),
      status: activity.status === "draft" || activity.status === "archived" ? activity.status : "active",
      createdAt: String(activity.createdAt || now),
      updatedAt: String(activity.updatedAt || now)
    };
  });
}

function defaultTeacherActivities(): TeacherActivity[] {
  const now = new Date().toISOString();
  return [
    {
      id: "activity-cartoon-dream",
      title: "การ์ตูนความฝันของฉัน",
      description: "ให้นักเรียนเลือกตัวละคร กิจกรรม และฉาก แล้วสร้าง prompt สำหรับภาพนิทาน",
      classLevel: "ป.3",
      promptPackId: "cartoon-story",
      status: "active",
      createdAt: now,
      updatedAt: now
    },
    {
      id: "activity-ai-classroom",
      title: "ห้องเรียน AI ในอนาคต",
      description: "สร้างภาพห้องเรียนอนาคตพร้อมตัวละครที่กำลังเรียนรู้เทคโนโลยี",
      classLevel: "ป.4",
      promptPackId: "coding-class",
      status: "draft",
      createdAt: now,
      updatedAt: now
    }
  ];
}
