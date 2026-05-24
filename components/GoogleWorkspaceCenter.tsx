"use client";

import Link from "next/link";
import { CheckCircle2, ClipboardCheck, Database, FolderKanban, Mail, Palette, PlugZap, Table2 } from "lucide-react";
import { FuturisticCard, NeonButton } from "@/components/FuturisticCard";

const connections = [
  { title: "Gmail", status: "Connected", icon: Mail, href: "https://mail.google.com/", detail: "เปิดอีเมลและติดตามงานส่งเข้า" },
  { title: "Drive", status: "Connected", icon: FolderKanban, href: "https://drive.google.com/", detail: "เข้าถึงไฟล์และโฟลเดอร์งานสอน" },
  { title: "Forms", status: "Ready", icon: ClipboardCheck, href: "https://forms.google.com/", detail: "สร้างแบบฟอร์ม ใบงาน และระบบส่งงาน" },
  { title: "Sheets", status: "Ready", icon: Table2, href: "https://sheets.google.com/", detail: "จัดข้อมูล นักเรียน คะแนน และรายงาน" },
  { title: "Canva", status: "Ready", icon: Palette, href: "https://www.canva.com/", detail: "ออกแบบสื่อ ภาพประกอบ และงานนำเสนอ" }
];

export function GoogleWorkspaceCenter() {
  return (
    <div className="space-y-6 text-white">
      <section className="relative overflow-hidden rounded-[36px] border border-white/12 bg-[#0F1025] p-6 shadow-glow sm:p-8">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_15%_20%,rgba(0,159,209,0.28),transparent_28%),radial-gradient(circle_at_88%_16%,rgba(240,81,147,0.22),transparent_26%)]" />
        <div className="relative flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-xs font-black uppercase tracking-[0.24em] text-kongyot-blue">Google Workspace Center</p>
            <h1 className="mt-3 text-4xl font-black sm:text-5xl">ศูนย์เชื่อมต่องาน Google แบบไม่ต้องตั้งค่า Cloud</h1>
            <p className="mt-4 max-w-3xl text-base font-semibold leading-8 text-white/66">
              ใช้เป็น launcher สำหรับ Gmail, Drive, Forms, Sheets และ Canva ก่อนเชื่อมต่อ API จริงในอนาคต ทุกอย่างเป็น mock state และเปิดใช้งานได้ทันที
            </p>
          </div>
          <div className="rounded-[26px] border border-emerald-300/20 bg-emerald-300/10 p-5">
            <div className="flex items-center gap-3">
              <CheckCircle2 className="text-emerald-300" size={34} />
              <div>
                <p className="font-black">พร้อมใช้งาน</p>
                <p className="text-sm font-bold text-white/56">No OAuth required</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-5">
        {connections.map((connection) => {
          const Icon = connection.icon;
          return (
            <FuturisticCard key={connection.title} className="min-h-64">
              <span className="grid h-14 w-14 place-items-center rounded-[22px] bg-white/10 text-kongyot-blue">
                <Icon size={25} />
              </span>
              <div className="mt-5 flex items-center justify-between gap-3">
                <h2 className="text-xl font-black">{connection.title}</h2>
                <span className="rounded-full bg-emerald-400/14 px-3 py-1 text-[11px] font-black text-emerald-100">{connection.status}</span>
              </div>
              <p className="mt-3 min-h-16 text-sm font-semibold leading-6 text-white/60">{connection.detail}</p>
              <Link href={connection.href} target="_blank" className="mt-5 inline-block">
                <NeonButton><PlugZap size={16} /> เปิดใช้งาน</NeonButton>
              </Link>
            </FuturisticCard>
          );
        })}
      </section>

      <FuturisticCard>
        <h2 className="text-2xl font-black">Connections Roadmap</h2>
        <div className="mt-5 grid gap-3 md:grid-cols-3">
          {["Paste link workflow", "LocalStorage resources", "Future API/OAuth"].map((item, index) => (
            <div key={item} className="rounded-[22px] bg-white/8 p-5">
              <p className="text-3xl font-black text-kongyot-pink">0{index + 1}</p>
              <p className="mt-2 font-black">{item}</p>
              <p className="mt-1 text-sm font-semibold text-white/54">ค่อยต่อยอดทีละชั้น โดยไม่ทำให้ workflow ปัจจุบันช้าลง</p>
            </div>
          ))}
        </div>
      </FuturisticCard>
    </div>
  );
}
