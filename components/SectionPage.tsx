import { PageHeader } from "@/components/PageHeader";
import { pageContent } from "@/data/kongyot";

type SectionPath = keyof typeof pageContent;

export function SectionPage({ path }: { path: SectionPath }) {
  const section = pageContent[path];
  const Icon = section.icon;

  return (
    <div>
      <PageHeader eyebrow={section.eyebrow} title={section.title} description={section.description} />

      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {section.items.map((item) => (
          <article key={item.title} className="glass-panel flex min-h-[230px] flex-col rounded-[30px] p-5 transition hover:-translate-y-0.5 hover:shadow-glass">
            <div className="flex items-start justify-between gap-4">
              <span className="grid h-12 w-12 place-items-center rounded-[20px] bg-gradient-to-br from-kongyot-pink/16 via-kongyot-blue/14 to-kongyot-purple/16 text-kongyot-purple">
                <Icon size={22} />
              </span>
              <span className="rounded-full bg-white/86 px-3 py-1.5 text-xs font-black text-kongyot-pink shadow-sm">{item.badge}</span>
            </div>
            <p className="mt-5 text-xs font-black uppercase tracking-[0.16em] text-kongyot-blue">{item.meta}</p>
            <h2 className="mt-2 text-xl font-black leading-snug text-slate-950">{item.title}</h2>
            <p className="mt-2 flex-1 text-sm font-semibold leading-6 text-slate-600">{item.description}</p>
            <div className="mt-5 flex flex-wrap gap-2">
              {item.tags.map((tag) => (
                <span key={tag} className="rounded-full bg-white/80 px-2.5 py-1 text-xs font-bold text-slate-500">
                  {tag}
                </span>
              ))}
            </div>
          </article>
        ))}
      </section>
    </div>
  );
}
