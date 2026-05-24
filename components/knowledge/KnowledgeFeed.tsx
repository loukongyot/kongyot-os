"use client";

import { useEffect, useMemo, useState } from "react";
import { BookmarkCheck, Database, Search } from "lucide-react";
import {
  type KnowledgeFeedItem,
  getMockFeed,
  getSavedFeedItems,
  removeSavedFeedItem,
  saveFeedItem,
  savedFeedItemsUpdatedEvent
} from "@/data/knowledgeFeedStorage";
import { KnowledgeCard } from "@/components/knowledge/KnowledgeCard";

const feedCategories = ["ทั้งหมด", "AI Updates", "Education Technology", "AI Tools", "Media Design", "Classroom Ideas"];

export function KnowledgeFeed() {
  const [feedItems, setFeedItems] = useState<KnowledgeFeedItem[]>([]);
  const [savedItems, setSavedItems] = useState<KnowledgeFeedItem[]>([]);
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("ทั้งหมด");

  function refreshFeed() {
    setFeedItems(getMockFeed());
    setSavedItems(getSavedFeedItems());
  }

  useEffect(() => {
    refreshFeed();
    window.addEventListener(savedFeedItemsUpdatedEvent, refreshFeed);
    return () => window.removeEventListener(savedFeedItemsUpdatedEvent, refreshFeed);
  }, []);

  const filteredItems = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    return feedItems.filter((item) => {
      const matchesCategory = category === "ทั้งหมด" || item.category === category;
      const matchesQuery =
        !normalizedQuery ||
        [item.title, item.category, item.summary, item.source].join(" ").toLowerCase().includes(normalizedQuery);
      return matchesCategory && matchesQuery;
    });
  }, [category, feedItems, query]);

  function toggleSave(item: KnowledgeFeedItem) {
    if (item.saved) {
      removeSavedFeedItem(item.id);
    } else {
      saveFeedItem(item);
    }
    refreshFeed();
  }

  return (
    <main className="mx-auto w-full max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
      <section className="relative overflow-hidden rounded-[32px] border border-white/12 bg-[#16182D]/72 p-5 shadow-[0_26px_90px_rgba(0,0,0,0.36)] backdrop-blur-2xl sm:p-7">
        <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#009FD1]/14 blur-3xl" />
        <div className="absolute -bottom-24 left-1/4 h-72 w-72 rounded-full bg-[#ba5835]/12 blur-3xl" />
        <div className="relative">
          <div className="flex flex-col gap-5 xl:flex-row xl:items-end xl:justify-between">
            <div>
              <p className="text-xs font-black uppercase tracking-[0.32em] text-[#009FD1]">Knowledge Feed</p>
              <h1 className="mt-2 text-3xl font-black text-white sm:text-4xl">ฟีดความรู้ AI และเครื่องมือทำงาน</h1>
              <p className="mt-3 max-w-3xl text-base leading-7 text-white/68">
                รวม placeholder ความรู้และแหล่งอ่านต่อสำหรับ AI, Workspace, Media Design และไอเดียงานสร้างสรรค์ บันทึกเก็บไว้ใช้ต่อได้
              </p>
            </div>
            <div className="grid grid-cols-2 gap-3 sm:min-w-80">
              <div className="rounded-2xl border border-white/12 bg-white/7 p-4">
                <Database className="h-5 w-5 text-[#8be5ff]" />
                <p className="mt-3 text-3xl font-black text-white">{feedItems.length}</p>
                <p className="text-xs font-bold text-white/48">Feed items</p>
              </div>
              <div className="rounded-2xl border border-white/12 bg-white/7 p-4">
                <BookmarkCheck className="h-5 w-5 text-[#f7b3d0]" />
                <p className="mt-3 text-3xl font-black text-white">{savedItems.length}</p>
                <p className="text-xs font-bold text-white/48">Saved</p>
              </div>
            </div>
          </div>

          <div className="mt-6 flex flex-col gap-3 lg:flex-row">
            <label className="relative flex-1">
              <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-white/40" />
              <input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="ค้นหาหัวข้อ แหล่งที่มา หรือสรุป..."
                className="min-h-12 w-full rounded-2xl border border-white/10 bg-[#0F1025]/80 pl-11 pr-4 text-white outline-none placeholder:text-white/35 focus:border-[#009FD1]/55"
              />
            </label>
            <select
              value={category}
              onChange={(event) => setCategory(event.target.value)}
              className="min-h-12 rounded-2xl border border-white/10 bg-[#0F1025]/80 px-4 font-bold text-white outline-none focus:border-[#009FD1]/55"
            >
              {feedCategories.map((feedCategory) => (
                <option key={feedCategory}>{feedCategory}</option>
              ))}
            </select>
          </div>

          {savedItems.length > 0 ? (
            <div className="mt-6">
              <h2 className="mb-3 text-lg font-black text-white">บันทึกไว้แล้ว</h2>
              <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                {savedItems.slice(0, 3).map((item) => (
                  <KnowledgeCard key={item.id} item={item} saved onToggleSave={toggleSave} />
                ))}
              </div>
            </div>
          ) : null}

          <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {filteredItems.map((item) => (
              <KnowledgeCard key={item.id} item={item} onToggleSave={toggleSave} />
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
