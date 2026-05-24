export type KnowledgeCategory =
  | "AI Updates"
  | "Education Technology"
  | "AI Tools"
  | "Media Design"
  | "Classroom Ideas";

export type KnowledgeFeedItem = {
  id: string;
  title: string;
  category: KnowledgeCategory;
  summary: string;
  source: string;
  sourceUrl: string;
  saved: boolean;
  date: string;
};

export const savedFeedItemsStorageKey = "kongyot-os-saved-feed-items";
export const savedFeedItemsUpdatedEvent = "kongyot-os-saved-feed-items-updated";

const mockFeed: KnowledgeFeedItem[] = [
  {
    id: "feed-openai-education-workflow",
    title: "AI workflow สำหรับงานสร้างสรรค์ส่วนตัว",
    category: "AI Updates",
    summary:
      "แนวคิดการใช้ AI เป็นผู้ช่วยคิด สรุป ออกแบบ prompt และต่อยอดงานสื่ออย่างเป็นระบบ เหมาะสำหรับเก็บเป็น playbook ประจำวัน",
    source: "OpenAI News",
    sourceUrl: "https://openai.com/news/",
    saved: false,
    date: "2026-05-24"
  },
  {
    id: "feed-google-workspace-ai",
    title: "Google Workspace กับการจัดระเบียบงานเร็วขึ้น",
    category: "AI Tools",
    summary:
      "ใช้ Gmail, Drive, Sheets และ Forms เป็นฐานข้อมูลการทำงาน แล้วให้ AI ช่วยแตกงาน สรุปข้อมูล และเตรียมเนื้อหา",
    source: "Google Workspace Blog",
    sourceUrl: "https://workspace.google.com/blog/",
    saved: false,
    date: "2026-05-23"
  },
  {
    id: "feed-canva-media-system",
    title: "Canva เป็นศูนย์ผลิตสื่อภาพแบบเร็ว",
    category: "Media Design",
    summary:
      "วางระบบ prompt สั้น ๆ สำหรับโปสเตอร์ อินโฟกราฟิก และภาพประกอบ แล้วเปิด Canva เพื่อผลิตงานต่อในคลิกเดียว",
    source: "Canva Newsroom",
    sourceUrl: "https://www.canva.com/newsroom/",
    saved: false,
    date: "2026-05-22"
  },
  {
    id: "feed-notebooklm-knowledge",
    title: "คลังความรู้ส่วนตัวแบบค้นกลับได้",
    category: "Education Technology",
    summary:
      "เก็บลิงก์ บทความ โน้ต และ prompt สำคัญไว้เป็น feed เพื่อกลับมาใช้ซ้ำกับงานสอน งานส่วนตัว และงานสร้างสรรค์",
    source: "NotebookLM",
    sourceUrl: "https://notebooklm.google.com/",
    saved: false,
    date: "2026-05-21"
  },
  {
    id: "feed-classroom-idea-cards",
    title: "ไอเดียกิจกรรมสั้นที่แปลงเป็นสื่อได้ทันที",
    category: "Classroom Ideas",
    summary:
      "เปลี่ยนหัวข้อหนึ่งบทเรียนเป็นชุด prompt: ภาพประกอบ คำถามชวนคิด แบบฝึกหัด และสไลด์สรุปใน workflow เดียว",
    source: "Kongyot OS Ideas",
    sourceUrl: "https://www.google.com/search?q=AI+classroom+ideas",
    saved: false,
    date: "2026-05-20"
  }
];

function normalizeSavedItems(items: KnowledgeFeedItem[]) {
  return items.map((item) => ({ ...item, saved: true }));
}

export function getMockFeed() {
  const savedIds = new Set(getSavedFeedItems().map((item) => item.id));
  return mockFeed.map((item) => ({ ...item, saved: savedIds.has(item.id) }));
}

export function getSavedFeedItems() {
  if (typeof window === "undefined") return [];

  try {
    const rawValue = window.localStorage.getItem(savedFeedItemsStorageKey);
    return rawValue ? normalizeSavedItems(JSON.parse(rawValue) as KnowledgeFeedItem[]) : [];
  } catch {
    return [];
  }
}

export function saveFeedItem(item: KnowledgeFeedItem) {
  if (typeof window === "undefined") return item;

  const nextItems = [
    { ...item, saved: true },
    ...getSavedFeedItems().filter((savedItem) => savedItem.id !== item.id)
  ];

  window.localStorage.setItem(savedFeedItemsStorageKey, JSON.stringify(nextItems));
  window.dispatchEvent(new Event(savedFeedItemsUpdatedEvent));
  return { ...item, saved: true };
}

export function removeSavedFeedItem(itemId: string) {
  if (typeof window === "undefined") return;

  const nextItems = getSavedFeedItems().filter((item) => item.id !== itemId);
  window.localStorage.setItem(savedFeedItemsStorageKey, JSON.stringify(nextItems));
  window.dispatchEvent(new Event(savedFeedItemsUpdatedEvent));
}
