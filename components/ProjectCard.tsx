"use client";

import Link from "next/link";
import { ArrowUpRight, CheckCircle2, Star } from "lucide-react";
import type { Project } from "@/data/projects";
import { workspaceLinkFallbackIcon, workspaceLinkIcons } from "@/data/projects";
import { ProjectResources } from "@/components/ProjectResources";
import { getFavorites, recordRecentOpened, toggleFavoriteItem, favoritesUpdatedEvent } from "@/data/productivityStorage";
import { useEffect, useState } from "react";

const statusLabel = {
  active: "ใช้งานจริง",
  planning: "วางแผน",
  complete: "เสร็จแล้ว"
};

const statusClass = {
  active: "bg-kongyot-blue/12 text-kongyot-blue",
  planning: "bg-kongyot-purple/12 text-kongyot-purple",
  complete: "bg-kongyot-pink/12 text-kongyot-pink"
};

export function ProjectCard({
  project,
  compact = false,
  onProjectsChange
}: {
  project: Project;
  compact?: boolean;
  onProjectsChange?: (projects: Project[]) => void;
}) {
  const favoriteId = `project:${project.id}`;
  const [favorites, setFavorites] = useState<string[]>([]);

  useEffect(() => {
    setFavorites(getFavorites());

    function syncFavorites() {
      setFavorites(getFavorites());
    }

    window.addEventListener(favoritesUpdatedEvent, syncFavorites);
    window.addEventListener("storage", syncFavorites);

    return () => {
      window.removeEventListener(favoritesUpdatedEvent, syncFavorites);
      window.removeEventListener("storage", syncFavorites);
    };
  }, []);

  function toggleFavorite() {
    setFavorites(toggleFavoriteItem(favoriteId));
  }

  function trackProjectOpen() {
    recordRecentOpened({
      id: favoriteId,
      type: "project",
      title: project.title,
      description: project.description,
      href: `/projects/${project.id}`,
      meta: project.category,
      tags: [...project.tags, project.status],
      projectId: project.id
    });
  }

  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-[30px] border border-white/72 bg-white/74 p-5 shadow-soft backdrop-blur-2xl transition hover:-translate-y-0.5 hover:shadow-glass">
      <div className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-kongyot-pink via-kongyot-blue to-kongyot-purple" />
      <div className="flex flex-wrap items-start justify-between gap-2">
        <span className="rounded-full bg-white px-3 py-1.5 text-xs font-black text-kongyot-purple shadow-sm">
          {project.category}
        </span>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleFavorite}
            className={`grid h-9 w-9 place-items-center rounded-full ${favorites.includes(favoriteId) ? "bg-kongyot-pink/10 text-kongyot-pink" : "bg-white text-slate-400"} shadow-sm`}
            aria-label="บันทึกโปรเจกต์โปรด"
          >
            <Star size={15} />
          </button>
          <span className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-black ${statusClass[project.status]}`}>
            <CheckCircle2 size={14} />
            {statusLabel[project.status]}
          </span>
        </div>
      </div>

      <h3 className="mt-5 text-xl font-black leading-snug text-slate-950">{project.title}</h3>
      <p className="mt-2 flex-1 text-sm font-semibold leading-6 text-slate-600">{project.description}</p>

      <div className="mt-5 rounded-[22px] bg-white/78 p-3 shadow-sm">
        <div className="flex items-center justify-between text-xs font-black text-slate-500">
          <span>{project.outcome}</span>
          <span>{project.progress}%</span>
        </div>
        <div className="mt-2 h-2 rounded-full bg-slate-100">
          <div
            className="h-full rounded-full bg-gradient-to-r from-kongyot-pink via-kongyot-blue to-kongyot-purple"
            style={{ width: `${project.progress}%` }}
          />
        </div>
        <p className="mt-2 text-xs font-bold text-slate-400">{project.updatedAt}</p>
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        {project.tags.map((tag) => (
          <span key={tag} className="rounded-full bg-white/80 px-2.5 py-1 text-xs font-bold text-slate-500">
            {tag}
          </span>
        ))}
      </div>

      {!compact ? (
        <>
          <div className="mt-5 grid grid-cols-2 gap-2 sm:grid-cols-3">
            {project.links.map((link) => {
              const Icon = workspaceLinkIcons[link.type] ?? workspaceLinkFallbackIcon;
              const disabled = link.url === "#";
              const className =
                "inline-flex min-h-10 items-center justify-center gap-2 rounded-2xl border border-white/80 bg-white/82 px-3 py-2 text-xs font-black text-slate-600 shadow-sm transition hover:text-kongyot-purple";

              if (disabled) {
                return (
                  <span key={link.type} className={`${className} opacity-70`}>
                    <Icon size={15} />
                    {link.label}
                  </span>
                );
              }

              return (
                <a key={link.type} href={link.url} target="_blank" rel="noreferrer" className={className}>
                  <Icon size={15} />
                  {link.label}
                </a>
              );
            })}
          </div>
          <ProjectResources project={project} onProjectsChange={onProjectsChange} />
        </>
      ) : null}

      <div className="mt-5 flex items-center justify-between border-t border-white/80 pt-4">
        <span className="text-sm font-bold text-slate-500">{project.owner}</span>
        <Link
          href={`/projects/${project.id}`}
          onClick={trackProjectOpen}
          className="inline-flex items-center gap-2 rounded-full bg-slate-950 px-3.5 py-2 text-xs font-black text-white transition group-hover:bg-kongyot-purple"
        >
          เปิด Workspace
          <ArrowUpRight size={16} />
        </Link>
      </div>
    </article>
  );
}
