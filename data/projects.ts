import {
  FileImage,
  FileCode2,
  FileSpreadsheet,
  FileText,
  FolderOpen,
  Globe2,
  Link2,
  LayoutTemplate,
  Presentation,
  Rows3
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

export type ProjectStatus = "active" | "planning" | "complete";

export type WorkspaceLinkType =
  | "Google Forms"
  | "Google Sheets"
  | "Google Drive"
  | "Google Docs"
  | "Google Slides"
  | "Apps Script"
  | "Canva"
  | "PDF"
  | "Image"
  | "External URL";

export type WorkspaceLink = {
  type: WorkspaceLinkType;
  label: string;
  url: string;
};

export type ProjectResource = {
  id: string;
  projectId: string;
  name: string;
  url: string;
  kind: WorkspaceLinkType;
  label: string;
  category: string;
  description: string;
  host: string;
  createdAt: string;
  source: "pasted-link";
};

export type Project = {
  id: string;
  title: string;
  description: string;
  category: string;
  status: ProjectStatus;
  progress: number;
  tags: string[];
  owner: string;
  href: string;
  outcome: string;
  updatedAt: string;
  links: WorkspaceLink[];
  resources: ProjectResource[];
  notes: string;
  instructions: string;
};

export const workspaceLinkIcons: Record<WorkspaceLinkType, LucideIcon> = {
  "Google Forms": Rows3,
  "Google Sheets": FileSpreadsheet,
  "Google Drive": FolderOpen,
  "Google Docs": FileText,
  "Google Slides": Presentation,
  "Apps Script": FileCode2,
  Canva: LayoutTemplate,
  PDF: FileText,
  Image: FileImage,
  "External URL": Globe2
};

export const workspaceLinkFallbackIcon = Link2;

export const projectCategories = [
  "Teaching",
  "Coding",
  "AI",
  "Design",
  "Automation",
  "School Systems",
  "Media",
  "E-Book",
  "Google Sheets",
  "Apps Script",
  "LINE OA"
];

const placeholderLinks: WorkspaceLink[] = [
  { type: "Google Forms", label: "Google Forms", url: "#" },
  { type: "Google Sheets", label: "Sheets", url: "#" },
  { type: "Google Drive", label: "Drive", url: "#" },
  { type: "Google Docs", label: "Docs", url: "#" },
  { type: "Google Slides", label: "Slides", url: "#" },
  { type: "Apps Script", label: "Apps Script", url: "#" },
  { type: "Canva", label: "Canva", url: "#" },
  { type: "PDF", label: "PDF", url: "#" },
  { type: "Image", label: "Image", url: "#" },
  { type: "External URL", label: "URL", url: "#" }
];

export const projects: Project[] = [
  {
    id: "student-list-2569-term-1",
    title: "รายชื่อเด็กนักเรียน เทอม 1 ปีการศึกษา 2569",
    description:
      "ฐานข้อมูลรายชื่อนักเรียนสำหรับเปิดเทอม 1 ปีการศึกษา 2569 ใช้ตรวจสอบห้องเรียน รายชื่อ และข้อมูลพื้นฐานก่อนนำไปต่อยอดกับระบบอื่น",
    category: "Google Sheets",
    status: "active",
    progress: 100,
    tags: ["รายชื่อนักเรียน", "ปีการศึกษา 2569", "Google Sheets"],
    owner: "ครูก้องยศ",
    href: "/projects",
    outcome: "พร้อมใช้เป็นฐานข้อมูลกลาง",
    updatedAt: "อัปเดตล่าสุด: พ.ค. 2569",
    links: placeholderLinks,
    resources: [],
    notes: "ใช้เป็นฐานข้อมูลกลางก่อนเชื่อมกับระบบอื่น",
    instructions: "ตรวจสอบรายชื่อ ห้องเรียน และข้อมูลพื้นฐานก่อนนำไปใช้งานจริง"
  },
  {
    id: "student-story-ebook",
    title: "EBOOK นิทานเด็กนักเรียน",
    description:
      "คลัง EBOOK นิทานสำหรับเด็กนักเรียน ใช้รวบรวมไฟล์อ่านเสริม ผลงานเล่าเรื่อง และสื่อประกอบกิจกรรมการอ่านในห้องเรียน",
    category: "E-Book",
    status: "active",
    progress: 100,
    tags: ["EBOOK", "นิทาน", "สื่อการอ่าน"],
    owner: "ครูก้องยศ",
    href: "/projects",
    outcome: "พร้อมเปิดอ่านและแชร์ให้ผู้เรียน",
    updatedAt: "อัปเดตล่าสุด: พ.ค. 2569",
    links: placeholderLinks,
    resources: [],
    notes: "เก็บลิงก์ EBOOK และสื่ออ่านเสริมไว้รวมกัน",
    instructions: "จัดกลุ่มไฟล์ตามชั้นเรียนหรือกิจกรรมเพื่อค้นหาได้เร็ว"
  },
  {
    id: "student-pickup-card-system",
    title: "ระบบทำบัตรรับนักเรียน",
    description:
      "ระบบจัดทำบัตรรับนักเรียนสำหรับใช้งานจริง ช่วยเตรียมข้อมูล สร้างไฟล์บัตร และจัดการเอกสารที่เกี่ยวข้องให้เป็นขั้นตอนเดียว",
    category: "Automation",
    status: "active",
    progress: 100,
    tags: ["บัตรรับนักเรียน", "Apps Script", "PDF"],
    owner: "ครูก้องยศ",
    href: "/projects",
    outcome: "พร้อมใช้งานกับงานรับนักเรียน",
    updatedAt: "อัปเดตล่าสุด: พ.ค. 2569",
    links: placeholderLinks,
    resources: [],
    notes: "รวมข้อมูลต้นทาง สคริปต์ และ PDF ที่ใช้ทำบัตร",
    instructions: "เริ่มจากตรวจข้อมูลใน Sheet แล้วค่อยเปิด Apps Script เพื่อสร้างไฟล์"
  },
  {
    id: "daily-student-statistics",
    title: "ระบบสถิตินักเรียนรายวัน",
    description:
      "ระบบติดตามสถิตินักเรียนรายวันสำหรับดูภาพรวมการมาเรียน ข้อมูลประจำวัน และรายงานที่ต้องใช้ติดตามงานโรงเรียน",
    category: "School Systems",
    status: "active",
    progress: 100,
    tags: ["สถิติรายวัน", "Dashboard", "Sheets"],
    owner: "ครูก้องยศ",
    href: "/projects",
    outcome: "พร้อมใช้ดูข้อมูลรายวัน",
    updatedAt: "อัปเดตล่าสุด: พ.ค. 2569",
    links: placeholderLinks,
    resources: [],
    notes: "ใช้ติดตามภาพรวมรายวันและเปิดรายงานอย่างรวดเร็ว",
    instructions: "อัปเดตข้อมูลประจำวันก่อนเปิดดู Dashboard หรือส่งรายงาน"
  }
];
