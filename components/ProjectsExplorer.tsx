"use client";

import { Search } from "lucide-react";
import { useMemo, useState } from "react";
import { projectCategories, projects } from "@/data/projects";
import { ProjectCard } from "@/components/ProjectCard";

export function ProjectsExplorer() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("ทั้งหมด");

  const filteredProjects = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    return projects.filter((project) => {
      const matchCategory = category === "ทั้งหมด" || project.category === category;
      const searchableText = [
        project.title,
        project.description,
        project.owner,
        project.category,
        ...project.tags
      ]
        .join(" ")
        .toLowerCase();

      return matchCategory && (!normalizedQuery || searchableText.includes(normalizedQuery));
    });
  }, [category, query]);

  return (
    <section>
      <div className="mb-5 rounded-[24px] border border-slate-200 bg-white p-4 shadow-sm">
        <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
          <label className="relative block flex-1">
            <Search className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="ค้นหาโครงการ ระบบ สื่อ หรือผู้รับผิดชอบ"
              className="h-12 w-full rounded-[18px] border border-slate-200 bg-slate-50 pl-12 pr-4 text-base font-semibold outline-none transition placeholder:text-slate-400 focus:border-sukrutai-pink focus:bg-white focus:ring-4 focus:ring-sukrutai-pink/10"
            />
          </label>
          <div className="flex gap-2 overflow-x-auto pb-1">
            {projectCategories.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setCategory(item)}
                className={`h-11 shrink-0 rounded-full px-4 text-sm font-black transition ${
                  category === item
                    ? "bg-slate-950 text-white shadow-sm"
                    : "bg-slate-100 text-slate-500 hover:bg-sukrutai-pink/10 hover:text-sukrutai-pink"
                }`}
              >
                {item}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {filteredProjects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>

      {filteredProjects.length === 0 ? (
        <div className="rounded-[24px] border border-slate-200 bg-white p-10 text-center text-lg font-bold text-slate-500 shadow-sm">
          ยังไม่พบโครงการที่ตรงกับคำค้นหา
        </div>
      ) : null}
    </section>
  );
}
