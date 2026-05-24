"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, ImageIcon, Palette, PencilLine, Sparkles } from "lucide-react";
import type { ReactNode } from "react";

const studentNav = [
  { title: "Home", href: "/student/home", icon: Home },
  { title: "Create", href: "/student/create", icon: Palette },
  { title: "Drafts", href: "/student/drafts", icon: PencilLine },
  { title: "Works", href: "/student/my-works", icon: ImageIcon }
];

export function StudentShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();

  return (
    <div className="min-h-screen overflow-hidden bg-[#0F1025] text-white">
      <div className="pointer-events-none fixed inset-0 bg-[radial-gradient(circle_at_18%_15%,rgba(240,81,147,0.26),transparent_30%),radial-gradient(circle_at_82%_8%,rgba(0,159,209,0.22),transparent_28%),radial-gradient(circle_at_50%_100%,rgba(107,80,149,0.22),transparent_34%)]" />
      <header className="relative z-20 flex items-center justify-between px-4 py-4 sm:px-6">
        <Link href="/student/home" className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/10 px-3 py-2 text-sm font-black backdrop-blur-2xl">
          <Sparkles className="text-kongyot-pink" size={18} />
          Student Creator
        </Link>
        <Link href="/teacher/dashboard" className="rounded-full bg-white/10 px-3 py-2 text-xs font-black text-white/62">
          Teacher
        </Link>
      </header>

      <main className="relative z-10 px-4 pb-28 sm:px-6">{children}</main>

      <nav className="fixed inset-x-3 bottom-3 z-30 grid grid-cols-4 gap-1 rounded-[28px] border border-white/12 bg-[#08091c]/86 p-2 shadow-glow backdrop-blur-2xl">
        {studentNav.map((item) => {
          const active = pathname === item.href || pathname.startsWith(item.href);
          const Icon = item.icon;
          return (
            <Link key={item.href} href={item.href} className={`grid min-h-16 place-items-center rounded-[22px] text-xs font-black transition ${active ? "bg-white/16 text-white" : "text-white/52"}`}>
              <Icon size={22} />
              <span className="mt-1">{item.title}</span>
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
