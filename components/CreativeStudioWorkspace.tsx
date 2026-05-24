"use client";

import Link from "next/link";
import { Brush, ImagePlus, LayoutTemplate, Palette, Presentation, Sparkles } from "lucide-react";
import { FuturisticCard, NeonButton } from "@/components/FuturisticCard";

const creativeTools = [
  { title: "Canva Launcher", detail: "เปิด Canva เพื่อทำโปสเตอร์ สไลด์ ใบงาน และอินโฟกราฟิก", href: "https://www.canva.com/", icon: Palette },
  { title: "AI Cartoon Studio", detail: "ต่อยอดภาพประกอบจาก prompt blocks ของนักเรียน", href: "/ai-cartoon-studio", icon: ImagePlus },
  { title: "Presentation Ideas", detail: "เริ่มไอเดียสไลด์สำหรับบทเรียนและกิจกรรม", href: "/teaching-center", icon: Presentation },
  { title: "Prompt Library", detail: "ค้นหาและคัดลอก prompt สำหรับงานภาพ", href: "/prompt-library", icon: Sparkles }
];

export function CreativeStudioWorkspace() {
  return (
    <div className="space-y-6 text-white">
      <section className="relative overflow-hidden rounded-[36px] border border-white/12 bg-[#0F1025] p-6 shadow-glow sm:p-8">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(186,88,53,0.28),transparent_28%),radial-gradient(circle_at_86%_18%,rgba(240,81,147,0.22),transparent_26%)]" />
        <div className="relative max-w-4xl">
          <p className="text-xs font-black uppercase tracking-[0.24em] text-kongyot-pink">Creative Studio</p>
          <h1 className="mt-3 text-4xl font-black sm:text-5xl">ห้องสร้างสรรค์สำหรับสื่อ ภาพ และงานออกแบบ</h1>
          <p className="mt-4 text-base font-semibold leading-8 text-white/66">
            จุดเริ่มงานภาพแบบเร็ว เชื่อม Canva, AI Cartoon Studio, Prompt Library และไอเดียสไลด์ให้พร้อมใช้งานในไม่กี่คลิก
          </p>
        </div>
      </section>

      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {creativeTools.map((tool) => {
          const Icon = tool.icon;
          return (
            <FuturisticCard key={tool.title} className="min-h-64">
              <span className="grid h-14 w-14 place-items-center rounded-[22px] bg-white/10 text-kongyot-pink">
                <Icon size={25} />
              </span>
              <h2 className="mt-5 text-xl font-black">{tool.title}</h2>
              <p className="mt-3 min-h-16 text-sm font-semibold leading-6 text-white/58">{tool.detail}</p>
              <Link href={tool.href} target={tool.href.startsWith("http") ? "_blank" : undefined} className="mt-5 inline-block">
                <NeonButton><Brush size={16} /> เปิดเครื่องมือ</NeonButton>
              </Link>
            </FuturisticCard>
          );
        })}
      </section>

      <FuturisticCard>
        <h2 className="text-2xl font-black">Creative Workflow</h2>
        <div className="mt-5 grid gap-3 md:grid-cols-4">
          {["เลือกไอเดีย", "สร้าง prompt", "ออกแบบใน Canva", "บันทึกเข้าคลังโปรเจกต์"].map((step, index) => (
            <div key={step} className="rounded-[22px] bg-white/8 p-5">
              <LayoutTemplate className="text-kongyot-blue" size={22} />
              <p className="mt-4 text-3xl font-black">0{index + 1}</p>
              <p className="mt-1 font-black">{step}</p>
            </div>
          ))}
        </div>
      </FuturisticCard>
    </div>
  );
}
