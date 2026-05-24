import type { ReactNode } from "react";

export function FuturisticCard({
  children,
  className = "",
  glow = "from-kongyot-pink/20 via-kongyot-blue/10 to-kongyot-purple/20"
}: {
  children: ReactNode;
  className?: string;
  glow?: string;
}) {
  return (
    <section className={`relative overflow-hidden rounded-[28px] border border-white/12 bg-white/[0.06] p-5 shadow-[0_22px_80px_rgba(0,0,0,0.28)] backdrop-blur-2xl ${className}`}>
      <div className={`pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r ${glow}`} />
      <div className="pointer-events-none absolute -right-14 -top-14 h-40 w-40 rounded-full bg-kongyot-blue/10 blur-3xl" />
      <div className="relative">{children}</div>
    </section>
  );
}

export function NeonButton({
  children,
  className = ""
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <span className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-[16px] bg-gradient-to-r from-kongyot-pink to-kongyot-purple px-4 py-2 text-sm font-black text-white shadow-[0_0_28px_rgba(240,81,147,0.24)] transition hover:scale-[1.02] ${className}`}>
      {children}
    </span>
  );
}
