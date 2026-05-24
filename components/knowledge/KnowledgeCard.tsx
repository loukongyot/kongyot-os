import { Bookmark, BookmarkCheck, ExternalLink } from "lucide-react";
import type { KnowledgeFeedItem } from "@/data/knowledgeFeedStorage";

type KnowledgeCardProps = {
  item: KnowledgeFeedItem;
  saved?: boolean;
  onToggleSave?: (item: KnowledgeFeedItem) => void;
};

export function KnowledgeCard({ item, saved = item.saved, onToggleSave }: KnowledgeCardProps) {
  return (
    <article className="flex min-h-64 flex-col rounded-2xl border border-white/10 bg-[#0F1025]/56 p-4 shadow-[0_16px_54px_rgba(0,0,0,0.22)] transition hover:-translate-y-1 hover:border-[#009FD1]/30">
      <div className="flex items-start justify-between gap-3">
        <span className="rounded-full border border-[#6b5095]/35 bg-[#6b5095]/16 px-3 py-1 text-xs font-black text-[#d7c7ff]">
          {item.category}
        </span>
        <button
          type="button"
          onClick={() => onToggleSave?.(item)}
          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border transition ${
            saved
              ? "border-[#f05193]/40 bg-[#f05193]/18 text-[#f7b3d0]"
              : "border-white/10 bg-white/5 text-white/50 hover:text-white"
          }`}
          aria-label="save feed item"
        >
          {saved ? <BookmarkCheck className="h-4 w-4" /> : <Bookmark className="h-4 w-4" />}
        </button>
      </div>
      <h3 className="mt-4 text-lg font-black leading-7 text-white">{item.title}</h3>
      <p className="mt-3 line-clamp-4 flex-1 text-sm leading-6 text-white/65">{item.summary}</p>
      <div className="mt-4 flex items-center justify-between gap-3 border-t border-white/10 pt-4">
        <div>
          <p className="text-xs font-black text-white/65">{item.source}</p>
          <p className="text-xs text-white/38">{item.date}</p>
        </div>
        <a
          href={item.sourceUrl}
          target="_blank"
          rel="noreferrer"
          className="inline-flex min-h-10 items-center justify-center gap-2 rounded-xl bg-white/8 px-3 text-xs font-black text-white transition hover:bg-white/12"
        >
          <ExternalLink className="h-4 w-4" />
          เปิด
        </a>
      </div>
    </article>
  );
}
