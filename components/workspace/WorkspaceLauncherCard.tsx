import type { LucideIcon } from "lucide-react";
import { ExternalLink, Settings } from "lucide-react";

export type WorkspaceStatus = "Online" | "Ready" | "Offline";

type WorkspaceLauncherCardProps = {
  title: string;
  description: string;
  href: string;
  icon: LucideIcon;
  status: WorkspaceStatus;
  actionLabel?: string;
};

const statusStyles = {
  Online: "border-emerald-300/30 bg-emerald-400/12 text-emerald-200",
  Ready: "border-[#009FD1]/35 bg-[#009FD1]/12 text-[#8be5ff]",
  Offline: "border-white/15 bg-white/8 text-white/55"
};

export function WorkspaceLauncherCard({
  title,
  description,
  href,
  icon: Icon,
  status,
  actionLabel
}: WorkspaceLauncherCardProps) {
  const isOffline = status === "Offline";

  return (
    <article className="group rounded-2xl border border-white/12 bg-white/[0.06] p-4 shadow-[0_16px_50px_rgba(0,0,0,0.24)] backdrop-blur-2xl transition hover:-translate-y-1 hover:border-[#009FD1]/35">
      <div className="flex items-start justify-between gap-3">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/12 bg-white/8 text-white">
          <Icon className="h-6 w-6" />
        </div>
        <span className={`rounded-full border px-3 py-1 text-xs font-black ${statusStyles[status]}`}>{status}</span>
      </div>
      <h3 className="mt-4 text-lg font-black text-white">{title}</h3>
      <p className="mt-2 min-h-12 text-sm leading-6 text-white/65">{description}</p>
      <a
        href={isOffline ? "#" : href}
        target={isOffline ? undefined : "_blank"}
        rel="noreferrer"
        className={`mt-4 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-2xl px-4 text-sm font-black transition ${
          isOffline
            ? "border border-white/12 bg-white/5 text-white/55"
            : "bg-gradient-to-r from-[#009FD1] to-[#6b5095] text-white shadow-[0_0_24px_rgba(0,159,209,0.18)] hover:scale-[1.01]"
        }`}
      >
        {isOffline ? <Settings className="h-4 w-4" /> : <ExternalLink className="h-4 w-4" />}
        {actionLabel ?? (isOffline ? "Setup" : "Open")}
      </a>
    </article>
  );
}
