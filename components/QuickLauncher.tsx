"use client";

import { useRouter } from "next/navigation";
import { ArrowUpRight, Clock3, Copy, ExternalLink, LinkIcon, Search, Star, X } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import type { MouseEvent } from "react";
import { getProjects, projectsUpdatedEvent, recordProjectActivity } from "@/data/projectStorage";
import {
  buildProductivityItems,
  favoritesUpdatedEvent,
  getFavorites,
  getRecentOpened,
  productivityPrompts,
  recentOpenedUpdatedEvent,
  recordRecentOpened,
  searchProductivityItems,
  toggleFavoriteItem,
  type ProductivityItem
} from "@/data/productivityStorage";

const dailyToolsStorageKey = "kongyot-os-daily-tools";
const searchHistoryStorageKey = "kongyot-os-search-history";

export function QuickLauncher() {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [favorites, setFavorites] = useState<string[]>([]);
  const [items, setItems] = useState<ProductivityItem[]>([]);
  const [history, setHistory] = useState<string[]>([]);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  useEffect(() => {
    syncItems();

    window.addEventListener("storage", syncItems);
    window.addEventListener(projectsUpdatedEvent, syncItems);
    window.addEventListener(favoritesUpdatedEvent, syncItems);
    window.addEventListener(recentOpenedUpdatedEvent, syncItems);

    return () => {
      window.removeEventListener("storage", syncItems);
      window.removeEventListener(projectsUpdatedEvent, syncItems);
      window.removeEventListener(favoritesUpdatedEvent, syncItems);
      window.removeEventListener(recentOpenedUpdatedEvent, syncItems);
    };
  }, []);

  const searchResults = useMemo(() => {
    const results = searchProductivityItems(items, query).sort((a, b) => {
      const favoriteA = favorites.includes(a.id) ? 1 : 0;
      const favoriteB = favorites.includes(b.id) ? 1 : 0;
      return favoriteB - favoriteA;
    });

    if (query.trim()) return results.slice(0, 12);

    const favoriteResults = items.filter((item) => favorites.includes(item.id)).slice(0, 6);
    const recentResults = getRecentOpened(6);
    return [...favoriteResults, ...recentResults].slice(0, 12);
  }, [favorites, items, query]);

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setOpen((value) => !value);
        return;
      }

      if (!open) return;

      if (event.key === "Escape") {
        setOpen(false);
      }

      if (event.key === "Enter" && searchResults[0]) {
        event.preventDefault();
        void openItem(searchResults[0]);
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [open, searchResults]);

  function syncItems() {
    setFavorites(getFavorites());
    setItems(buildProductivityItems(getProjects(), readDailyNotes()));
    setHistory(getSearchHistory());
  }

  function rememberSearch() {
    const trimmed = query.trim();
    if (!trimmed) return;
    const nextHistory = [trimmed, ...getSearchHistory().filter((entry) => entry !== trimmed)].slice(0, 8);
    window.localStorage.setItem(searchHistoryStorageKey, JSON.stringify(nextHistory));
    setHistory(nextHistory);
  }

  async function openItem(item: ProductivityItem) {
    rememberSearch();

    if (item.type === "prompt") {
      const prompt = productivityPrompts.find((entry) => `prompt:${entry.id}` === item.id);
      if (prompt) {
        await navigator.clipboard.writeText(prompt.prompt);
        setCopiedId(item.id);
        recordProjectActivity({ action: "คัดลอก Prompt", detail: prompt.title });
        window.setTimeout(() => setCopiedId(null), 1200);
      }
      return;
    }

    recordRecentOpened(item);

    if (item.href?.startsWith("http")) {
      window.open(item.href, "_blank", "noopener,noreferrer");
    } else if (item.href) {
      router.push(item.href);
    }

    setOpen(false);
    setQuery("");
  }

  async function copyLink(event: MouseEvent<HTMLButtonElement>, item: ProductivityItem) {
    event.stopPropagation();
    if (!item.href) return;
    const value = item.href.startsWith("http") ? item.href : `${window.location.origin}${item.href}`;
    await navigator.clipboard.writeText(value);
    setCopiedId(`link:${item.id}`);
    window.setTimeout(() => setCopiedId(null), 1200);
  }

  function toggleFavorite(event: MouseEvent<HTMLButtonElement>, itemId: string) {
    event.stopPropagation();
    const nextFavorites = toggleFavoriteItem(itemId);
    setFavorites(nextFavorites);
  }

  if (!open) {
    return (
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="fixed bottom-24 right-4 z-50 inline-flex min-h-12 items-center gap-2 rounded-full bg-gradient-to-r from-kongyot-pink to-kongyot-purple px-4 py-3 text-xs font-black text-white shadow-glow lg:bottom-6 lg:right-6"
      >
        <Search size={16} />
        Ctrl K
      </button>
    );
  }

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/58 p-0 backdrop-blur-sm sm:p-6">
      <div className="mx-auto h-full overflow-hidden rounded-none border border-white/10 bg-[#08091c]/96 shadow-glass sm:mt-12 sm:h-auto sm:max-w-3xl sm:rounded-[28px]">
        <div className="flex items-center gap-3 border-b border-white/10 p-4">
          <Search className="shrink-0 text-kongyot-pink" size={20} />
          <input
            autoFocus
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="ค้นหาโปรเจกต์ ลิงก์ Prompt โน้ต เครื่องมือ หรือ Google Workspace"
            className="h-11 min-w-0 flex-1 bg-transparent text-base font-bold text-white outline-none placeholder:text-white/36"
          />
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-white/10 text-white/62"
          >
            <X size={18} />
          </button>
        </div>

        <div className="max-h-[calc(100vh-80px)] overflow-y-auto p-3 sm:max-h-[68vh]">
          {!query.trim() ? (
            <div className="mb-3 space-y-3">
              <div className="flex items-center gap-2 px-2 text-xs font-black uppercase tracking-[0.14em] text-white/42">
                <Clock3 size={14} />
                Favorites / Recent
              </div>
              {history.length ? (
                <div className="flex gap-2 overflow-x-auto px-1 pb-1">
                  {history.map((entry) => (
                    <button key={entry} type="button" onClick={() => setQuery(entry)} className="shrink-0 rounded-full bg-white/10 px-3 py-2 text-xs font-black text-white/64">
                      {entry}
                    </button>
                  ))}
                </div>
              ) : null}
            </div>
          ) : null}

          <div className="grid gap-2">
            {searchResults.map((item) => (
              <div
                key={`${item.id}-${item.title}`}
                role="button"
                tabIndex={0}
                onClick={() => void openItem(item)}
                onKeyDown={(event) => {
                  if (event.key === "Enter") void openItem(item);
                }}
                className="flex min-h-20 cursor-pointer items-center gap-3 rounded-[20px] p-3 text-left transition hover:bg-white/8"
              >
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-white/10 text-kongyot-blue">
                  {item.external ? <ExternalLink size={18} /> : item.type === "prompt" ? <Copy size={18} /> : <ArrowUpRight size={18} />}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="flex flex-wrap items-center gap-2">
                    <span className="truncate text-sm font-black text-white">{item.title}</span>
                    <span className="rounded-full bg-white/10 px-2 py-0.5 text-[11px] font-black text-white/50">{item.meta}</span>
                    {favorites.includes(item.id) ? <span className="rounded-full bg-kongyot-pink/15 px-2 py-0.5 text-[11px] font-black text-pink-100">Favorite</span> : null}
                  </span>
                  <span className="mt-1 line-clamp-1 text-xs font-bold text-white/48">
                    {copiedId === item.id ? "คัดลอก prompt แล้ว" : copiedId === `link:${item.id}` ? "คัดลอกลิงก์แล้ว" : item.description}
                  </span>
                </span>
                {item.href ? (
                  <button
                    type="button"
                    title="Copy link"
                    onClick={(event) => void copyLink(event, item)}
                    className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-white/10 text-white/52 transition hover:text-white"
                  >
                    <LinkIcon size={16} />
                  </button>
                ) : null}
                <button
                  type="button"
                  onClick={(event) => toggleFavorite(event, item.id)}
                  className={`grid h-10 w-10 shrink-0 place-items-center rounded-full ${favorites.includes(item.id) ? "bg-kongyot-pink/15 text-kongyot-pink" : "bg-white/10 text-white/42"}`}
                >
                  <Star size={16} />
                </button>
              </div>
            ))}
          </div>

          {searchResults.length === 0 ? (
            <p className="rounded-[20px] border border-dashed border-white/14 p-5 text-center text-sm font-bold text-white/50">
              ไม่พบรายการที่ตรงกับคำค้นหา
            </p>
          ) : null}
        </div>
      </div>
    </div>
  );
}

function readDailyNotes() {
  if (typeof window === "undefined") return "";

  try {
    const rawValue = window.localStorage.getItem(dailyToolsStorageKey);
    return rawValue ? String(JSON.parse(rawValue).notes ?? "") : "";
  } catch {
    return "";
  }
}

function getSearchHistory() {
  if (typeof window === "undefined") return [];

  try {
    const rawValue = window.localStorage.getItem(searchHistoryStorageKey);
    return rawValue ? (JSON.parse(rawValue) as string[]) : [];
  } catch {
    return [];
  }
}
