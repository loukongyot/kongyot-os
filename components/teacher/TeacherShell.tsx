"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Bot, ClipboardList, GalleryHorizontalEnd, GraduationCap, Home, Library, Settings, Sparkles } from "lucide-react";
import type { ReactNode } from "react";

const teacherNav = [
  { title: "Dashboard", href: "/teacher/dashboard", icon: Home },
  { title: "AI Activities", href: "/teacher/ai-activities", icon: Bot },
  { title: "Submissions", href: "/teacher/submissions", icon: ClipboardList },
  { title: "Prompt Library", href: "/teacher/prompt-library", icon: Library },
  { title: "Gallery", href: "/teacher/gallery", icon: GalleryHorizontalEnd },
  { title: "Main OS", href: "/", icon: Settings }
];

export function TeacherShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();

  return (
    <div className="min-h-screen bg-[#0F1025] text-white">
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-72 border-r border-white/10 bg-[#0a0b1f]/88 p-4 backdrop-blur-2xl lg:block">
        <Link href="/teacher/dashboard" className="flex items-center gap-3 rounded-[26px] border border-white/10 bg-white/8 p-3">
          <span className="grid h-12 w-12 place-items-center rounded-[20px] bg-gradient-to-br from-kongyot-pink to-kongyot-blue shadow-glow">
            <GraduationCap size={24} />
          </span>
          <span>
            <span className="block text-lg font-black">Teacher Workspace</span>
            <span className="text-xs font-bold text-white/50">Creative productivity</span>
          </span>
        </Link>

        <nav className="mt-5 space-y-1.5">
          {teacherNav.map((item) => {
            const Icon = item.icon;
            const active = pathname === item.href || (item.href !== "/" && pathname.startsWith(item.href));
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex min-h-12 items-center gap-3 rounded-[18px] border px-3.5 text-sm font-black transition ${
                  active ? "border-white/16 bg-white/12 text-white shadow-glow" : "border-transparent text-white/62 hover:border-white/10 hover:bg-white/8 hover:text-white"
                }`}
              >
                <Icon size={18} />
                {item.title}
              </Link>
            );
          })}
        </nav>

        <div className="absolute bottom-4 left-4 right-4 rounded-[24px] border border-white/10 bg-white/8 p-4">
          <div className="flex items-center gap-2 text-sm font-black text-kongyot-pink">
            <Sparkles size={16} />
            Focus Mode
          </div>
          <p className="mt-2 text-xs font-semibold leading-5 text-white/50">
            จัดกิจกรรม ตรวจงาน และเปิดเครื่องมือครูโดยไม่ปนกับหน้าสร้างงานของนักเรียน
          </p>
        </div>
      </aside>

      <header className="sticky top-0 z-20 border-b border-white/10 bg-[#0F1025]/88 px-4 py-3 backdrop-blur-2xl lg:hidden">
        <div className="flex items-center justify-between">
          <Link href="/teacher/dashboard" className="flex items-center gap-2 font-black">
            <GraduationCap className="text-kongyot-pink" size={22} />
            Teacher Workspace
          </Link>
          <Link href="/" className="rounded-full bg-white/10 px-3 py-2 text-xs font-black text-white/70">
            OS
          </Link>
        </div>
      </header>

      <main className="px-4 py-5 sm:px-6 lg:ml-72 lg:px-8">
        <div className="mx-auto max-w-[1400px]">{children}</div>
      </main>

      <nav className="fixed inset-x-3 bottom-3 z-30 grid grid-cols-5 gap-1 rounded-[26px] border border-white/10 bg-[#08091c]/92 p-2 shadow-glow backdrop-blur-2xl lg:hidden">
        {teacherNav.slice(0, 5).map((item) => {
          const Icon = item.icon;
          const active = pathname === item.href || pathname.startsWith(item.href);
          return (
            <Link key={item.href} href={item.href} className={`grid min-h-14 place-items-center rounded-[18px] text-[10px] font-black ${active ? "bg-white/14 text-white" : "text-white/52"}`}>
              <Icon size={18} />
              <span className="mt-1 max-w-full truncate px-1">{item.title.replace("AI ", "")}</span>
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
