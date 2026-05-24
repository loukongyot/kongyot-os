"use client";

import Link from "next/link";
import { ArrowUpRight, ExternalLink, Pin, Star } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { getProjects, projectsUpdatedEvent } from "@/data/projectStorage";
import {
  buildProductivityItems,
  favoritesUpdatedEvent,
  getFavorites,
  getRecentOpened,
  productivityTools,
  recentOpenedUpdatedEvent,
  recordRecentOpened,
  type ProductivityItem,
  type RecentOpened
} from "@/data/productivityStorage";

export function QuickAccessDashboard() {
  const [favorites, setFavorites] = useState<string[]>([]);
  const [items, setItems] = useState<ProductivityItem[]>([]);
  const [recentOpened, setRecentOpened] = useState<RecentOpened[]>([]);

  useEffect(() => {
    syncQuickAccess();

    window.addEventListener("storage", syncQuickAccess);
    window.addEventListener(projectsUpdatedEvent, syncQuickAccess);
    window.addEventListener(favoritesUpdatedEvent, syncQuickAccess);
    window.addEventListener(recentOpenedUpdatedEvent, syncQuickAccess);

    return () => {
      window.removeEventListener("storage", syncQuickAccess);
      window.removeEventListener(projectsUpdatedEvent, syncQuickAccess);
      window.removeEventListener(favoritesUpdatedEvent, syncQuickAccess);
      window.removeEventListener(recentOpenedUpdatedEvent, syncQuickAccess);
    };
  }, []);

  const favoriteItems = useMemo(() => items.filter((item) => favorites.includes(item.id)).slice(0, 8), [favorites, items]);
  const favoriteWorkspaceLinks = favoriteItems.filter((item) => item.type === "resource").slice(0, 6);

  function syncQuickAccess() {
    const projects = getProjects();
    setFavorites(getFavorites());
    setRecentOpened(getRecentOpened(6));
    setItems(buildProductivityItems(projects, readDailyNotes()));
  }

  return (
    <section className="glass-panel rounded-[32px] p-5">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-xs font-black uppercase tracking-[0.16em] text-kongyot-pink">Quick Access</p>
          <h2 className="mt-1 text-xl font-black text-slate-950">เปิดงานสำคัญในคลิกเดียว</h2>
        </div>
        <span className="rounded-full bg-white px-3 py-1.5 text-xs font-black text-slate-500 shadow-sm">กด Ctrl K เพื่อค้นหาเร็ว</span>
      </div>

      <div className="grid gap-5 xl:grid-cols-3">
        <QuickColumn title="Pinned Systems" icon={Pin}>
          {productivityTools.slice(0, 5).map((item) => (
            <QuickAccessRow key={item.id} item={item} />
          ))}
        </QuickColumn>

        <QuickColumn title="Favorite Links" icon={Star}>
          {favoriteWorkspaceLinks.length > 0 ? (
            favoriteWorkspaceLinks.map((item) => <QuickAccessRow key={item.id} item={item} />)
          ) : (
            <EmptyQuickAccess text="กดดาวที่ resource ของโปรเจกต์ แล้วลิงก์ Google Workspace จะมาอยู่ตรงนี้" />
          )}
        </QuickColumn>

        <QuickColumn title="Recent Opened" icon={ArrowUpRight}>
          {recentOpened.length > 0 ? (
            recentOpened.map((item) => <QuickAccessRow key={`${item.id}-${item.openedAt}`} item={item} />)
          ) : (
            <EmptyQuickAccess text="เปิดโปรเจกต์หรือลิงก์สักรายการ แล้วประวัติจะแสดงตรงนี้" />
          )}
        </QuickColumn>
      </div>
    </section>
  );
}

function QuickColumn({ title, icon: Icon, children }: { title: string; icon: typeof Pin; children: React.ReactNode }) {
  return (
    <div className="rounded-[26px] bg-white/72 p-4 shadow-sm">
      <h3 className="mb-3 flex items-center gap-2 text-sm font-black text-slate-950">
        <Icon size={16} className="text-kongyot-purple" />
        {title}
      </h3>
      <div className="grid gap-2">{children}</div>
    </div>
  );
}

function QuickAccessRow({ item }: { item: ProductivityItem }) {
  const content = (
    <>
      <span className="min-w-0 flex-1">
        <span className="block truncate text-sm font-black text-slate-950">{item.title}</span>
        <span className="mt-0.5 block truncate text-xs font-bold text-slate-500">{item.meta}</span>
      </span>
      {item.external ? <ExternalLink className="shrink-0 text-kongyot-blue" size={15} /> : <ArrowUpRight className="shrink-0 text-kongyot-purple" size={15} />}
    </>
  );
  const className = "flex min-h-14 items-center justify-between gap-3 rounded-[18px] bg-white/86 px-3 py-2 shadow-sm transition hover:-translate-y-0.5";

  if (item.href?.startsWith("http")) {
    return (
      <a href={item.href} target="_blank" rel="noreferrer" onClick={() => recordRecentOpened(item)} className={className}>
        {content}
      </a>
    );
  }

  return (
    <Link href={item.href ?? "/"} onClick={() => recordRecentOpened(item)} className={className}>
      {content}
    </Link>
  );
}

function EmptyQuickAccess({ text }: { text: string }) {
  return (
    <p className="rounded-[18px] border border-dashed border-slate-200 bg-white/70 p-4 text-xs font-bold leading-5 text-slate-500">
      {text}
    </p>
  );
}

function readDailyNotes() {
  if (typeof window === "undefined") return "";

  try {
    const rawValue = window.localStorage.getItem("kongyot-os-daily-tools");
    return rawValue ? String(JSON.parse(rawValue).notes ?? "") : "";
  } catch {
    return "";
  }
}
