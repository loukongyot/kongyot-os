import { Bot, FileSpreadsheet, FolderOpen, Mail, Palette, ScrollText } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { WorkspaceLauncherCard, type WorkspaceStatus } from "@/components/workspace/WorkspaceLauncherCard";

const workspaceTools: Array<{
  title: string;
  description: string;
  href: string;
  status: WorkspaceStatus;
  icon: LucideIcon;
}> = [
  {
    title: "Gmail",
    description: "เปิดกล่องอีเมลหลักสำหรับรับงาน ลิงก์ และข้อมูลสำคัญ",
    href: "https://mail.google.com/",
    status: "Online",
    icon: Mail
  },
  {
    title: "Google Drive",
    description: "เปิดคลังไฟล์ โฟลเดอร์งาน และเอกสารที่ใช้บ่อย",
    href: "https://drive.google.com/",
    status: "Online",
    icon: FolderOpen
  },
  {
    title: "Google Sheets",
    description: "เปิดชีตข้อมูล แผนงาน ตาราง และระบบติดตาม",
    href: "https://sheets.google.com/",
    status: "Ready",
    icon: FileSpreadsheet
  },
  {
    title: "Google Forms",
    description: "เปิดฟอร์มสำหรับรับข้อมูล แบบสอบถาม และ workflow เร็ว",
    href: "https://forms.google.com/",
    status: "Ready",
    icon: ScrollText
  },
  {
    title: "Canva",
    description: "เปิดพื้นที่ออกแบบสื่อ โปสเตอร์ อินโฟกราฟิก และภาพประกอบ",
    href: "https://www.canva.com/",
    status: "Ready",
    icon: Palette
  },
  {
    title: "ChatGPT",
    description: "เปิด AI ผู้ช่วยคิด prompt สรุปงาน และสร้างไอเดีย",
    href: "https://chatgpt.com/",
    status: "Ready",
    icon: Bot
  }
];

export function WorkspaceCenter() {
  const onlineCount = workspaceTools.filter((tool) => tool.status !== "Offline").length;

  return (
    <main className="mx-auto w-full max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
      <section className="relative overflow-hidden rounded-[32px] border border-white/12 bg-[#16182D]/70 p-5 shadow-[0_26px_90px_rgba(0,0,0,0.36)] backdrop-blur-2xl sm:p-7">
        <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-[#009FD1]/16 blur-3xl" />
        <div className="absolute -bottom-24 left-1/4 h-64 w-64 rounded-full bg-[#f05193]/12 blur-3xl" />
        <div className="relative">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-xs font-black uppercase tracking-[0.32em] text-[#009FD1]">Workspace Center</p>
              <h1 className="mt-2 text-3xl font-black text-white sm:text-4xl">ศูนย์เปิดเครื่องมือทำงาน</h1>
              <p className="mt-3 max-w-2xl text-base leading-7 text-white/68">
                รวม Google Workspace, Canva และ ChatGPT แบบ mock status ยังไม่เชื่อม API จริง เปิดใช้งานได้ทันทีผ่านปุ่มลัด
              </p>
            </div>
            <div className="grid grid-cols-2 gap-3 sm:min-w-72">
              <div className="rounded-2xl border border-white/12 bg-white/7 p-4">
                <p className="text-xs font-bold text-white/48">พร้อมใช้งาน</p>
                <p className="mt-1 text-3xl font-black text-white">{onlineCount}</p>
              </div>
              <div className="rounded-2xl border border-white/12 bg-white/7 p-4">
                <p className="text-xs font-bold text-white/48">API</p>
                <p className="mt-1 text-xl font-black text-[#f7b3d0]">Mock</p>
              </div>
            </div>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {workspaceTools.map((tool) => (
              <WorkspaceLauncherCard key={tool.title} {...tool} />
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

export { workspaceTools };
