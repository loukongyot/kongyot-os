import type { LucideIcon } from "lucide-react";
import type { Tone } from "@/data/kongyot";

type DashboardCardProps = {
  title: string;
  description: string;
  value?: string;
  icon: LucideIcon;
  tone?: Tone;
};

export const toneClasses: Record<Tone, { soft: string; text: string; gradient: string; border: string }> = {
  pink: {
    soft: "bg-kongyot-pink/12",
    text: "text-kongyot-pink",
    gradient: "from-kongyot-pink to-rose-400",
    border: "border-kongyot-pink/20"
  },
  blue: {
    soft: "bg-kongyot-blue/12",
    text: "text-kongyot-blue",
    gradient: "from-kongyot-blue to-cyan-400",
    border: "border-kongyot-blue/20"
  },
  purple: {
    soft: "bg-kongyot-purple/12",
    text: "text-kongyot-purple",
    gradient: "from-kongyot-purple to-violet-400",
    border: "border-kongyot-purple/20"
  },
  brown: {
    soft: "bg-kongyot-brown/12",
    text: "text-kongyot-brown",
    gradient: "from-kongyot-brown to-orange-400",
    border: "border-kongyot-brown/20"
  }
};

export function DashboardCard({
  title,
  description,
  value,
  icon: Icon,
  tone = "pink"
}: DashboardCardProps) {
  const colors = toneClasses[tone];

  return (
    <article className={`glass-panel rounded-[28px] p-5 transition hover:-translate-y-0.5 hover:shadow-glass ${colors.border}`}>
      <div className="flex items-start justify-between gap-4">
        <span className={`grid h-12 w-12 place-items-center rounded-[20px] ${colors.soft} ${colors.text}`}>
          <Icon size={22} />
        </span>
        {value ? <strong className="text-2xl font-black text-slate-950">{value}</strong> : null}
      </div>
      <h3 className="mt-5 text-xl font-black text-slate-950">{title}</h3>
      <p className="mt-2 text-sm font-semibold leading-6 text-slate-600">{description}</p>
    </article>
  );
}
