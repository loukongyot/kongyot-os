"use client";

import { ArrowUpRight, Link2 } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { resourceStorageKey } from "@/data/resourceCategories";

export type ResourceItem = {
  id?: string;
  title: string;
  description: string;
  label: string;
  href?: string;
  category?: string;
  source?: "default" | "custom";
};

function readStoredResources() {
  if (typeof window === "undefined") {
    return [];
  }

  try {
    const raw = window.localStorage.getItem(resourceStorageKey);
    return raw ? (JSON.parse(raw) as ResourceItem[]) : [];
  } catch {
    return [];
  }
}

export function ResourceList({ items, category }: { items: ResourceItem[]; category?: string }) {
  const [customItems, setCustomItems] = useState<ResourceItem[]>([]);

  useEffect(() => {
    setCustomItems(readStoredResources());

    function syncResources() {
      setCustomItems(readStoredResources());
    }

    window.addEventListener("storage", syncResources);
    window.addEventListener("sukrutai-resources-updated", syncResources);

    return () => {
      window.removeEventListener("storage", syncResources);
      window.removeEventListener("sukrutai-resources-updated", syncResources);
    };
  }, []);

  const visibleItems = useMemo(() => {
    const storedForCategory = category
      ? customItems.filter((item) => item.category === category)
      : [];

    return [
      ...items.map((item) => ({ ...item, source: "default" as const })),
      ...storedForCategory.map((item) => ({ ...item, source: "custom" as const }))
    ];
  }, [category, customItems, items]);

  return (
    <div className="grid gap-4 lg:grid-cols-2">
      {visibleItems.map((item) => {
        const content = (
          <>
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs font-black uppercase tracking-[0.14em] text-sukrutai-pink">{item.label}</span>
                {item.source === "custom" ? (
                  <span className="rounded-full bg-sukrutai-blue/10 px-2.5 py-1 text-xs font-black text-sukrutai-blue">
                    เพิ่มเอง
                  </span>
                ) : null}
              </div>
              <h3 className="mt-2 text-lg font-black text-slate-950">{item.title}</h3>
              <p className="mt-2 text-sm font-semibold leading-6 text-slate-600">{item.description}</p>
            </div>
            <span
              className={`grid h-11 w-11 shrink-0 place-items-center rounded-2xl shadow-sm ${
                item.href ? "bg-sukrutai-blue text-white" : "bg-slate-100 text-slate-400"
              }`}
            >
              {item.href ? <ArrowUpRight size={19} /> : <Link2 size={19} />}
            </span>
          </>
        );

        if (item.href) {
          return (
            <a
              key={`${item.source}-${item.id ?? item.title}`}
              href={item.href}
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-between gap-5 rounded-[24px] border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-soft"
            >
              {content}
            </a>
          );
        }

        return (
          <article
            key={`${item.source}-${item.id ?? item.title}`}
            className="flex items-center justify-between gap-5 rounded-[24px] border border-slate-200 bg-white p-5 shadow-sm"
          >
            {content}
          </article>
        );
      })}
    </div>
  );
}
