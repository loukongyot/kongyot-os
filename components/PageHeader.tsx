type PageHeaderProps = {
  eyebrow: string;
  title: string;
  description: string;
};

export function PageHeader({ eyebrow, title, description }: PageHeaderProps) {
  return (
    <header className="mb-6 overflow-hidden rounded-[32px] border border-white/70 bg-white/72 p-6 shadow-soft backdrop-blur-2xl sm:p-7">
      <div className="mb-5 h-1.5 w-32 rounded-full bg-gradient-to-r from-kongyot-pink via-kongyot-blue to-kongyot-purple" />
      <p className="text-xs font-black uppercase tracking-[0.18em] text-kongyot-pink">{eyebrow}</p>
      <h1 className="mt-3 max-w-5xl text-3xl font-black leading-tight text-slate-950 sm:text-4xl">{title}</h1>
      <p className="mt-3 max-w-4xl text-base font-semibold leading-7 text-slate-600 sm:text-lg">{description}</p>
    </header>
  );
}
