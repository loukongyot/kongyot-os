"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Activity,
  BrainCircuit,
  BriefcaseBusiness,
  Database,
  FolderKanban,
  Home,
  Menu,
  Palette,
  Settings,
  Sparkles,
  Wand2,
  X
} from "lucide-react";
import { useState, type ReactNode } from "react";

const primaryNav = [
  { title: "แดชบอร์ด", shortTitle: "หน้าแรก", href: "/", icon: Home },
  { title: "ห้องพรอมต์", shortTitle: "พรอมต์", href: "/prompt-lab", icon: Wand2 },
  { title: "ฟีด AI", shortTitle: "ฟีด", href: "/ai-feed", icon: BrainCircuit },
  { title: "สตูดิโอ", shortTitle: "สตูดิโอ", href: "/creative-studio", icon: Palette },
  { title: "เวิร์กสเปซ", shortTitle: "งาน", href: "/workspace-center", icon: Database },
  { title: "โปรเจกต์", shortTitle: "โปรเจกต์", href: "/projects", icon: FolderKanban }
];

const utilityNav = [
  { title: "ตั้งค่า", shortTitle: "ตั้งค่า", href: "/settings", icon: Settings },
  { title: "สถานะระบบ", shortTitle: "สถานะ", href: "/system-status", icon: Activity }
];

export function AppShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  if (pathname.startsWith("/teacher") || pathname.startsWith("/student")) {
    return <>{children}</>;
  }

  return (
    <div className="min-h-screen bg-[#0F1025] text-[#EAF2FF]">
      <header className="fixed inset-x-0 top-0 z-40 border-b border-white/10 bg-[#0F1025]/88 px-4 py-3 backdrop-blur-2xl lg:hidden">
        <div className="flex items-center justify-between">
          <Link href="/" onClick={() => setOpen(false)} className="flex items-center gap-3">
            <BrandMark compact />
          </Link>
          <button
            type="button"
            aria-label="เปิดหรือปิดเมนู"
            onClick={() => setOpen((value) => !value)}
            className="grid h-11 w-11 place-items-center rounded-2xl border border-white/12 bg-white/10 text-white transition hover:bg-white/15"
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </header>

      <aside
        className={`fixed bottom-0 left-0 top-[69px] z-30 flex w-80 max-w-[88vw] flex-col border-r border-white/10 bg-[#0b0c20]/92 p-4 shadow-2xl shadow-black/35 backdrop-blur-2xl transition-transform lg:top-0 lg:translate-x-0 ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <Link href="/" className="mb-6 hidden rounded-[28px] border border-white/10 bg-white/[0.06] p-4 lg:block">
          <BrandMark />
        </Link>

        <div className="mb-4 rounded-3xl border border-white/10 bg-[#16182D]/74 p-4">
          <div className="flex items-center gap-2 text-xs font-black uppercase tracking-[0.22em] text-[#009FD1]">
            <BriefcaseBusiness size={15} />
            โหมดบัญชาการ
          </div>
          <p className="mt-2 text-sm font-semibold leading-6 text-white/58">
            พื้นที่ทำงาน AI ส่วนตัวสำหรับพรอมต์ สื่อ งานวิจัย และเครื่องมือที่เชื่อมต่อกัน
          </p>
        </div>

        <nav className="space-y-1.5">
          {primaryNav.map((item) => (
            <NavItem key={item.href} item={item} pathname={pathname} onClick={() => setOpen(false)} />
          ))}
        </nav>

        <div className="mt-auto space-y-1.5 border-t border-white/10 pt-4">
          {utilityNav.map((item) => (
            <NavItem key={item.href} item={item} pathname={pathname} onClick={() => setOpen(false)} compact />
          ))}
        </div>
      </aside>

      {open ? (
        <button
          type="button"
          aria-label="ปิดเมนู"
          className="fixed inset-0 z-20 bg-black/55 lg:hidden"
          onClick={() => setOpen(false)}
        />
      ) : null}

      <main className="px-4 pb-28 pt-24 sm:px-6 lg:ml-80 lg:px-8 lg:pb-10 lg:pt-7">
        <div className="mx-auto max-w-[1440px]">{children}</div>
      </main>

      <nav className="fixed inset-x-3 bottom-3 z-40 grid grid-cols-6 gap-1 rounded-[28px] border border-white/10 bg-[#08091c]/92 p-2 shadow-glow backdrop-blur-2xl lg:hidden">
        {primaryNav.map((item) => {
          const active = isActive(pathname, item.href);
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`grid min-h-14 place-items-center rounded-[20px] text-[10px] font-black transition ${
                active ? "bg-white/14 text-white" : "text-white/52 hover:text-white"
              }`}
            >
              <Icon size={18} />
              <span className="mt-1 max-w-full truncate px-1">{item.shortTitle}</span>
            </Link>
          );
        })}
      </nav>
    </div>
  );
}

function NavItem({
  item,
  pathname,
  onClick,
  compact = false
}: {
  item: (typeof primaryNav)[number];
  pathname: string;
  onClick: () => void;
  compact?: boolean;
}) {
  const active = isActive(pathname, item.href);
  const Icon = item.icon;

  return (
    <Link
      href={item.href}
      onClick={onClick}
      className={`flex items-center gap-3 rounded-2xl border px-3.5 py-3 text-sm font-extrabold transition ${
        active
          ? "border-white/16 bg-white/12 text-white shadow-[0_16px_50px_rgba(240,81,147,0.16)]"
          : "border-transparent text-white/64 hover:border-white/10 hover:bg-white/[0.07] hover:text-white"
      } ${compact ? "py-2.5" : ""}`}
    >
      <Icon size={18} />
      <span className="truncate">{item.title}</span>
    </Link>
  );
}

function BrandMark({ compact = false }: { compact?: boolean }) {
  return (
    <div className="flex min-w-0 items-center gap-3">
      <span className="grid h-12 w-12 shrink-0 place-items-center rounded-[22px] bg-gradient-to-br from-[#f05193] via-[#009FD1] to-[#6b5095] text-white shadow-glow">
        <Sparkles size={22} />
      </span>
      <span className="min-w-0">
        <span className="block truncate text-xl font-black leading-tight text-white">KONGYOT OS</span>
        <span className="block truncate text-xs font-extrabold text-white/52">
          {compact ? "เวิร์กสเปซบัญชาการ AI" : "พื้นที่บัญชาการ AI สร้างสรรค์"}
        </span>
      </span>
    </div>
  );
}

function isActive(pathname: string, href: string) {
  return pathname === href || (href !== "/" && pathname.startsWith(href));
}
