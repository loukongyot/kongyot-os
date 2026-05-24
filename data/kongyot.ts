import {
  Archive,
  Bot,
  Boxes,
  BrainCircuit,
  Brush,
  CalendarCheck,
  CheckCircle2,
  Code2,
  Database,
  Images,
  FileText,
  FolderKanban,
  Gauge,
  GraduationCap,
  Home,
  Layers3,
  Link2,
  MonitorCog,
  Palette,
  PenLine,
  Settings,
  Sparkles,
  TerminalSquare,
  Wand2
} from "lucide-react";
import { projectCategories, projects } from "@/data/projects";

export { projectCategories, projects };

export const brand = {
  name: "Kongyot OS",
  subtitle: "Creative Teacher Workspace",
  tagline: "AI • Coding • Design • Education",
  description:
    "ระบบส่วนตัวสำหรับจัดระเบียบงาน สื่อการสอน โปรเจกต์ ผลงาน พรอมต์ ทักษะ ไฟล์ ลิงก์ โน้ต และเครื่องมือประจำวันของครูคอมพิวเตอร์"
};

export const navigationItems = [
  { title: "แดชบอร์ด", href: "/", icon: Home },
  { title: "AI Command", href: "/ai-command", icon: TerminalSquare },
  { title: "Prompt Lab", href: "/prompt-lab", icon: Wand2 },
  { title: "Knowledge Feed", href: "/knowledge-feed", icon: BrainCircuit },
  { title: "Workspace Center", href: "/workspace-center", icon: Database },
  { title: "Teacher Workspace", href: "/teacher/dashboard", icon: GraduationCap },
  { title: "Student Creator", href: "/student/home", icon: Sparkles },
  { title: "AI Cartoon Studio", href: "/ai-cartoon-studio", icon: Bot },
  { title: "Teaching Center", href: "/teaching-center", icon: GraduationCap },
  { title: "Prompt Library", href: "/prompt-library", icon: Wand2 },
  { title: "Google Workspace", href: "/google-workspace", icon: Database },
  { title: "Creative Studio", href: "/creative-studio", icon: Palette },
  { title: "Project Manager", href: "/projects", icon: FolderKanban },
  { title: "Computer Lab", href: "/computer-lab", icon: MonitorCog },
  { title: "Portfolio", href: "/portfolio", icon: Sparkles },
  { title: "Skills Library", href: "/skills-library", icon: BrainCircuit },
  { title: "Daily Tools", href: "/daily-tools", icon: CalendarCheck },
  { title: "Archive", href: "/files-links", icon: Archive },
  { title: "Gallery", href: "/portfolio", icon: Images },
  { title: "Notes", href: "/notes", icon: PenLine },
  { title: "Settings", href: "/settings", icon: Settings }
];

export type Tone = "pink" | "blue" | "purple" | "brown";

export const dashboardStats = [
  { label: "งานที่ใช้งานได้จริง", value: "4", helper: "โปรเจกต์พร้อมใช้", tone: "pink" as Tone },
  { label: "ระบบข้อมูล", value: "2", helper: "รายชื่อและสถิติ", tone: "blue" as Tone },
  { label: "สื่อการเรียนรู้", value: "1", helper: "EBOOK นิทาน", tone: "purple" as Tone },
  { label: "งานอัตโนมัติ", value: "1", helper: "ระบบทำบัตร", tone: "brown" as Tone }
];

export const todayOverview = [
  { label: "โฟกัสวันนี้", value: "จัดลิงก์จริงให้ 4 โปรเจกต์แรก", icon: Gauge, tone: "pink" as Tone },
  { label: "งานข้อมูล", value: "รายชื่อนักเรียน + สถิติรายวัน", icon: Database, tone: "blue" as Tone },
  { label: "งานพร้อมใช้", value: "Forms, Sheets, Drive, Apps Script", icon: CheckCircle2, tone: "purple" as Tone }
];

export const quickActions = [
  { title: "เปิดโปรเจกต์จริง", description: "ดู 4 งานแรกที่พร้อมใช้งานใน Kongyot OS", icon: FolderKanban, tone: "pink" as Tone },
  { title: "วางลิงก์จริง", description: "วางลิงก์ในหน้า Projects แล้วระบบบันทึกไว้ในเครื่อง", icon: Link2, tone: "blue" as Tone },
  { title: "เตรียม Apps Script", description: "เก็บสคริปต์และ workflow ของระบบโรงเรียน", icon: Bot, tone: "purple" as Tone },
  { title: "เก็บ PDF / QR", description: "รวมไฟล์ส่งต่อและ QR Code สำหรับใช้งานหน้าโรงเรียน", icon: FileText, tone: "brown" as Tone }
];

export const teachingResources = [
  { title: "EBOOK นิทานเด็กนักเรียน", meta: "สื่ออ่านเสริมและผลงานเล่าเรื่อง", count: "1 งาน" },
  { title: "ฐานข้อมูลรายชื่อนักเรียน", meta: "ใช้ต่อกับงานสอนและระบบโรงเรียน", count: "1 ชุด" },
  { title: "รายงานสถิติรายวัน", meta: "ข้อมูลติดตามนักเรียนแบบเปิดใช้เร็ว", count: "1 ระบบ" }
];

export const aiCodingTools = [
  { title: "Apps Script Workspace", icon: Code2, description: "พื้นที่เก็บสคริปต์สำหรับบัตรรับนักเรียนและรายงาน" },
  { title: "Sheets Control Room", icon: Database, description: "รวม Sheet หลักของรายชื่อและสถิตินักเรียน" },
  { title: "Link & QR Launcher", icon: Palette, description: "รวมลิงก์ใช้งานจริง PDF และ QR Code" }
];

export const recentNotes = [
  { title: "รอใส่ลิงก์จริงของ Google Forms", date: "วันนี้", tag: "Projects" },
  { title: "ตรวจชื่อไฟล์ EBOOK และโฟลเดอร์ Drive", date: "วันนี้", tag: "EBOOK" },
  { title: "เตรียม QR Code สำหรับระบบทำบัตรรับนักเรียน", date: "สัปดาห์นี้", tag: "QR Code" }
];

export const portfolioHighlights = projects.map((project) => ({
  title: project.title,
  type: project.category,
  score: project.outcome
}));

export const pageContent = {
  "/teaching-center": {
    eyebrow: "Teaching Center",
    title: "ศูนย์สื่อและการออกแบบบทเรียน",
    description: "เก็บบทเรียน ใบงาน รูบริก กิจกรรม และทรัพยากรการสอนคอมพิวเตอร์ให้เปิดใช้ได้เร็ว",
    icon: GraduationCap,
    items: [
      { title: "EBOOK นิทานเด็กนักเรียน", description: "คลังนิทานและสื่ออ่านเสริมสำหรับนักเรียน", meta: "E-Book", badge: "พร้อมใช้", tags: ["EBOOK", "นิทาน", "อ่านเสริม"] },
      { title: "รายชื่อนักเรียน 2569", description: "ฐานข้อมูลรายชื่อสำหรับใช้เตรียมคาบเรียนและงานระบบ", meta: "Google Sheets", badge: "พร้อมใช้", tags: ["รายชื่อ", "Sheets"] },
      { title: "สถิตินักเรียนรายวัน", description: "ข้อมูลสำหรับติดตามการมาเรียนและภาพรวมประจำวัน", meta: "School Systems", badge: "พร้อมใช้", tags: ["สถิติ", "Dashboard"] }
    ]
  },
  "/computer-lab": {
    eyebrow: "Computer Lab",
    title: "ห้องคอมและเครื่องมือประจำวัน",
    description: "ติดตามงานระบบ ไฟล์ ลิงก์ และเครื่องมือที่เกี่ยวข้องกับงานคอมพิวเตอร์ในโรงเรียน",
    icon: MonitorCog,
    items: [
      { title: "ระบบทำบัตรรับนักเรียน", description: "workflow สำหรับเตรียมข้อมูลและสร้างเอกสารบัตรรับนักเรียน", meta: "Automation", badge: "พร้อมใช้", tags: ["Apps Script", "PDF"] },
      { title: "Google Workspace Links", description: "รวม Forms, Sheets, Drive และ Apps Script ของแต่ละงาน", meta: "Workspace", badge: "7 ลิงก์/งาน", tags: ["Forms", "Drive"] },
      { title: "QR & LINE Access", description: "จุดเตรียม QR Code และ LINE สำหรับส่งต่อให้ผู้ใช้งาน", meta: "Launcher", badge: "พร้อมเติม", tags: ["QR Code", "LINE"] }
    ]
  },
  "/portfolio": {
    eyebrow: "Portfolio",
    title: "ผลงานและระบบที่ใช้งานจริง",
    description: "รวม 4 โปรเจกต์แรกของ Kongyot OS ที่เป็นงานจริง พร้อมนำไปจัดเป็นแฟ้มผลงานต่อได้",
    icon: Sparkles,
    items: projects.map((project) => ({
      title: project.title,
      description: project.description,
      meta: project.category,
      badge: project.outcome,
      tags: project.tags
    }))
  },
  "/skills-library": {
    eyebrow: "Skills Library",
    title: "คลังทักษะและ workflow ส่วนตัว",
    description: "ทักษะที่ใช้สร้างระบบงานจริงของครูคอมพิวเตอร์และงานโรงเรียน",
    icon: BrainCircuit,
    items: [
      { title: "Google Sheets System Design", description: "ออกแบบตารางข้อมูลให้พร้อมต่อยอดเป็นระบบ", meta: "ใช้จริง", badge: "Core", tags: ["Sheets", "Data"] },
      { title: "Apps Script Automation", description: "เชื่อม Google Forms, Sheets, Drive และ PDF", meta: "ใช้จริง", badge: "Pro", tags: ["Apps Script", "PDF"] },
      { title: "School Workflow UI", description: "จัดหน้าโปรเจกต์ให้เปิดใช้งานได้เร็วและดูเป็นมืออาชีพ", meta: "ต่อยอด", badge: "Design", tags: ["UI", "Dashboard"] }
    ]
  },
  "/prompt-library": {
    eyebrow: "Prompt Library",
    title: "พรอมต์สำหรับสอน สร้าง และจัดระบบ",
    description: "พรอมต์ช่วยวางระบบโรงเรียน เตรียมข้อมูล และออกแบบเอกสาร/แดชบอร์ด",
    icon: Wand2,
    items: [
      { title: "School System Planner", description: "แตก requirement ก่อนทำระบบโรงเรียน", meta: "Automation", badge: "Ready", tags: ["System", "Plan"] },
      { title: "Sheets Formula Helper", description: "ช่วยคิดสูตรและโครง Sheet สำหรับรายงาน", meta: "Google Sheets", badge: "Ready", tags: ["Sheets", "Formula"] },
      { title: "Document Generator Prompt", description: "ช่วยเขียนคำอธิบาย PDF, QR และคู่มือใช้งาน", meta: "PDF", badge: "Ready", tags: ["Docs", "Guide"] }
    ]
  },
  "/daily-tools": {
    eyebrow: "Daily Tools",
    title: "เครื่องมือที่เปิดใช้ทุกวัน",
    description: "พื้นที่รวม shortcut สำหรับงานประจำวัน การสอน การเตรียมไฟล์ และการติดตามงาน",
    icon: CalendarCheck,
    items: [
      { title: "Project Launcher", description: "เปิดลิงก์ของ 4 งานจริงจากหน้า Projects", meta: "ทุกวัน", badge: "4 งาน", tags: ["Launcher", "Links"] },
      { title: "Link Checklist", description: "ตรวจว่า Forms, Sheets, Drive, Apps Script, PDF, QR, LINE ใส่ครบหรือยัง", meta: "พร้อมเติม", badge: "7 แบบ", tags: ["Links", "Check"] },
      { title: "Daily Student Stats", description: "เปิดดูสถิตินักเรียนรายวัน", meta: "รายวัน", badge: "Ready", tags: ["Stats", "School"] }
    ]
  },
  "/files-links": {
    eyebrow: "Files & Links",
    title: "ไฟล์ ลิงก์ และคลังอ้างอิง",
    description: "รวม Drive, Sheet, Forms, Apps Script, PDF, QR Code และ LINE ของงานจริง",
    icon: Archive,
    items: projects.map((project) => ({
      title: project.title,
      description: `มีช่องลิงก์พร้อมเติม ${project.links.length} รายการ`,
      meta: project.category,
      badge: "Placeholder",
      tags: project.links.map((link) => link.type).slice(0, 4)
    }))
  },
  "/notes": {
    eyebrow: "Notes",
    title: "โน้ต ไอเดีย และบันทึกการทำงาน",
    description: "พื้นที่จดความคิดเร็ว แยก tag และดึงกลับมาใช้ต่อกับโปรเจกต์ได้ง่าย",
    icon: PenLine,
    items: recentNotes.map((note) => ({
      title: note.title,
      description: "บันทึกสั้นสำหรับต่อยอดเป็นงานจริงหรือย้ายเข้าโปรเจกต์เมื่อพร้อม",
      meta: note.date,
      badge: note.tag,
      tags: ["Note", note.tag]
    }))
  },
  "/settings": {
    eyebrow: "Settings",
    title: "ตั้งค่าพื้นที่ทำงาน",
    description: "แก้ข้อมูลโปรเจกต์และลิงก์จริงจากหน้า Projects พร้อม Export / Import JSON",
    icon: Settings,
    items: [
      { title: "Project Data", description: "แก้ชื่อ รายละเอียด สถานะ และ URL ของงานจริง", meta: "localStorage", badge: "Local JSON", tags: ["Data", "Edit"] },
      { title: "Workspace Links", description: "วางลิงก์ Forms, Sheets, Drive, Apps Script, PDF, Canva และเว็บทั่วไป", meta: "Paste Links", badge: "Ready", tags: ["Links", "URL"] },
      { title: "Kongyot OS Branding", description: "คงโทนสี Thai UI และ dashboard ส่วนตัว", meta: "Brand", badge: "Active", tags: ["Kongyot OS", "UI"] }
    ]
  }
};

export const workspaceTiles = [
  { title: "Google Forms", icon: Bot, tone: "pink" as Tone },
  { title: "Sheets", icon: TerminalSquare, tone: "blue" as Tone },
  { title: "Drive", icon: Brush, tone: "purple" as Tone },
  { title: "Apps Script", icon: Layers3, tone: "brown" as Tone },
  { title: "PDF", icon: Boxes, tone: "blue" as Tone },
  { title: "QR Code", icon: CheckCircle2, tone: "pink" as Tone },
  { title: "LINE", icon: FileText, tone: "purple" as Tone }
];
