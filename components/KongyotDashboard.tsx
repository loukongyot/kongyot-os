import Link from "next/link";
import { ArrowUpRight, CheckCircle2, Clock3, Sparkles } from "lucide-react";
import type { ElementType, ReactNode } from "react";
import {
  aiCodingTools,
  brand,
  dashboardStats,
  portfolioHighlights,
  projects,
  quickActions,
  recentNotes,
  teachingResources,
  todayOverview,
  workspaceTiles
} from "@/data/kongyot";
import { ProjectCard } from "@/components/ProjectCard";
import { toneClasses } from "@/components/DashboardCard";
import { DashboardWorkspaceWidgets } from "@/components/DashboardWorkspaceWidgets";
import { QuickAccessDashboard } from "@/components/QuickAccessDashboard";

export function KongyotDashboard() {
  const realWorkingProjects = projects.filter((project) => project.status === "active");
  const completedProjects = projects.filter((project) => project.status === "complete");

  return (
    <div className="space-y-6">
      <section className="grid gap-5 xl:grid-cols-[1.5fr_0.9fr]">
        <div className="relative overflow-hidden rounded-[36px] border border-white/70 bg-slate-950 p-6 text-white shadow-glow sm:p-8">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(240,81,147,0.42),transparent_28%),radial-gradient(circle_at_78%_14%,rgba(0,159,209,0.36),transparent_26%),linear-gradient(135deg,rgba(107,80,149,0.55),rgba(31,39,55,0.1))]" />
          <div className="relative z-10 max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-black backdrop-blur">
              <Sparkles size={15} />
              {brand.subtitle}
            </div>
            <h1 className="mt-5 text-4xl font-black leading-tight sm:text-5xl">{brand.name}</h1>
            <p className="mt-3 text-lg font-extrabold text-white/82">{brand.tagline}</p>
            <p className="mt-5 max-w-2xl text-base font-semibold leading-8 text-white/72">{brand.description}</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link href="/projects" className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-black text-slate-950">
                เปิดโปรเจกต์
                <ArrowUpRight size={17} />
              </Link>
              <Link href="/daily-tools" className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-5 py-3 text-sm font-black text-white backdrop-blur">
                เครื่องมือวันนี้
              </Link>
            </div>
          </div>
        </div>

        <div className="grid gap-3 rounded-[36px] border border-white/70 bg-white/68 p-4 shadow-soft backdrop-blur-2xl sm:grid-cols-2 xl:grid-cols-1">
          {todayOverview.map((item) => {
            const Icon = item.icon;
            const colors = toneClasses[item.tone];
            return (
              <div key={item.label} className="rounded-[26px] bg-white/80 p-4 shadow-sm">
                <div className="flex items-center gap-3">
                  <span className={`grid h-11 w-11 place-items-center rounded-2xl ${colors.soft} ${colors.text}`}>
                    <Icon size={20} />
                  </span>
                  <div>
                    <p className="text-xs font-black text-slate-400">{item.label}</p>
                    <p className="mt-1 text-sm font-black text-slate-900">{item.value}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {dashboardStats.map((stat) => {
          const colors = toneClasses[stat.tone];
          return (
            <div key={stat.label} className="glass-panel rounded-[28px] p-5">
              <div className={`mb-5 h-1.5 w-16 rounded-full bg-gradient-to-r ${colors.gradient}`} />
              <p className="text-3xl font-black text-slate-950">{stat.value}</p>
              <p className="mt-1 text-sm font-black text-slate-800">{stat.label}</p>
              <p className="mt-1 text-xs font-bold text-slate-500">{stat.helper}</p>
            </div>
          );
        })}
      </section>

      <DashboardWorkspaceWidgets />
      <QuickAccessDashboard />

      <section className="grid gap-5 xl:grid-cols-[1.25fr_0.75fr]">
        <Panel title="งานที่ใช้งานได้จริง" href="/projects">
          <div className="grid gap-4 lg:grid-cols-2 2xl:grid-cols-4">
            {realWorkingProjects.map((project) => (
              <ProjectCard key={project.id} project={project} compact />
            ))}
          </div>
        </Panel>

        <Panel title="ทางลัดใช้งานเร็ว" href="/daily-tools">
          <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-1">
            {quickActions.map((action) => {
              const Icon = action.icon;
              const colors = toneClasses[action.tone];
              return (
                <div key={action.title} className="rounded-[24px] bg-white/80 p-4 shadow-sm">
                  <div className="flex gap-3">
                    <span className={`grid h-11 w-11 shrink-0 place-items-center rounded-2xl ${colors.soft} ${colors.text}`}>
                      <Icon size={20} />
                    </span>
                    <div>
                      <h3 className="text-sm font-black text-slate-950">{action.title}</h3>
                      <p className="mt-1 text-xs font-semibold leading-5 text-slate-500">{action.description}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </Panel>
      </section>

      <section className="grid gap-5 lg:grid-cols-3">
        <Panel title="ทรัพยากรการสอน" href="/teaching-center">
          <List items={teachingResources.map((item) => ({ ...item, icon: CheckCircle2 }))} />
        </Panel>
        <Panel title="เครื่องมือ AI/Coding" href="/skills-library">
          <List items={aiCodingTools.map((item) => ({ ...item, meta: item.description }))} />
        </Panel>
        <Panel title="โน้ตล่าสุด" href="/notes">
          <List items={recentNotes.map((item) => ({ title: item.title, meta: `${item.date} • ${item.tag}`, icon: Clock3 }))} />
        </Panel>
      </section>

      <section className="grid gap-5 xl:grid-cols-[0.8fr_1.2fr]">
        <Panel title="งานที่เสร็จแล้ว" href="/portfolio">
          <div className="space-y-3">
            {completedProjects.length > 0 ? (
              completedProjects.map((project) => (
                <div key={project.id} className="rounded-[24px] bg-white/80 p-4 shadow-sm">
                  <p className="text-sm font-black text-slate-950">{project.title}</p>
                  <p className="mt-1 text-xs font-bold text-kongyot-blue">{project.category}</p>
                </div>
              ))
            ) : (
              <p className="rounded-[24px] bg-white/80 p-4 text-sm font-bold text-slate-500 shadow-sm">
                4 งานแรกถูกจัดเป็นงานที่ใช้งานจริงทั้งหมด
              </p>
            )}
          </div>
        </Panel>
        <Panel title="ผลงานเด่น" href="/portfolio">
          <div className="grid gap-3 md:grid-cols-2">
            {portfolioHighlights.map((item) => (
              <div key={item.title} className="rounded-[26px] bg-gradient-to-br from-white to-white/62 p-4 shadow-sm">
                <p className="text-xs font-black uppercase tracking-[0.16em] text-kongyot-pink">{item.score}</p>
                <h3 className="mt-3 text-lg font-black leading-snug text-slate-950">{item.title}</h3>
                <p className="mt-2 text-sm font-bold text-slate-500">{item.type}</p>
              </div>
            ))}
          </div>
        </Panel>
      </section>

      <section className="glass-panel rounded-[32px] p-5">
        <div className="flex flex-wrap gap-3">
          {workspaceTiles.map((tile) => {
            const Icon = tile.icon;
            const colors = toneClasses[tile.tone];
            return (
              <span key={tile.title} className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-black ${colors.soft} ${colors.text}`}>
                <Icon size={16} />
                {tile.title}
              </span>
            );
          })}
        </div>
      </section>
    </div>
  );
}

function Panel({ title, href, children }: { title: string; href: string; children: ReactNode }) {
  return (
    <section className="glass-panel rounded-[32px] p-5">
      <div className="mb-4 flex items-center justify-between gap-4">
        <h2 className="text-xl font-black text-slate-950">{title}</h2>
        <Link href={href} className="grid h-10 w-10 place-items-center rounded-full bg-slate-950 text-white">
          <ArrowUpRight size={17} />
        </Link>
      </div>
      {children}
    </section>
  );
}

function List({ items }: { items: Array<{ title: string; meta?: string; count?: string; icon?: ElementType }> }) {
  return (
    <div className="space-y-3">
      {items.map((item) => {
        const Icon = item.icon;
        return (
          <div key={item.title} className="flex items-start gap-3 rounded-[24px] bg-white/80 p-4 shadow-sm">
            {Icon ? (
              <span className="mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-2xl bg-kongyot-blue/10 text-kongyot-blue">
                <Icon size={17} />
              </span>
            ) : null}
            <div className="min-w-0 flex-1">
              <p className="text-sm font-black text-slate-950">{item.title}</p>
              {item.meta ? <p className="mt-1 text-xs font-semibold leading-5 text-slate-500">{item.meta}</p> : null}
            </div>
            {item.count ? <span className="text-xs font-black text-kongyot-purple">{item.count}</span> : null}
          </div>
        );
      })}
    </div>
  );
}
