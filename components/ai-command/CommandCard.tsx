import Link from "next/link";
import type { LucideIcon } from "lucide-react";
import { ArrowRight } from "lucide-react";

type CommandCardProps = {
  title: string;
  description: string;
  href: string;
  icon: LucideIcon;
  tone?: "pink" | "blue" | "purple" | "brown";
};

const toneStyles = {
  pink: "from-[#f05193]/22 to-[#6b5095]/14 border-[#f05193]/35 text-[#f7b3d0]",
  blue: "from-[#009FD1]/22 to-[#6b5095]/14 border-[#009FD1]/35 text-[#8be5ff]",
  purple: "from-[#6b5095]/26 to-[#f05193]/12 border-[#8b6dca]/35 text-[#d7c7ff]",
  brown: "from-[#ba5835]/24 to-[#f05193]/12 border-[#ba5835]/35 text-[#ffc2a8]"
};

export function CommandCard({
  title,
  description,
  href,
  icon: Icon,
  tone = "pink"
}: CommandCardProps) {
  return (
    <Link
      href={href}
      className={`group relative overflow-hidden rounded-2xl border bg-gradient-to-br p-5 shadow-[0_18px_60px_rgba(0,0,0,0.28)] backdrop-blur-2xl transition hover:-translate-y-1 hover:shadow-[0_0_40px_rgba(0,159,209,0.18)] ${toneStyles[tone]}`}
    >
      <div className="absolute -right-10 -top-10 h-28 w-28 rounded-full bg-white/10 blur-3xl" />
      <div className="relative flex h-full min-h-44 flex-col justify-between gap-6">
        <div>
          <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl border border-white/15 bg-white/10 text-white">
            <Icon className="h-6 w-6" />
          </div>
          <h3 className="text-xl font-black text-white">{title}</h3>
          <p className="mt-2 text-sm leading-6 text-white/72">{description}</p>
        </div>
        <div className="inline-flex items-center gap-2 text-sm font-black text-white">
          เปิดใช้งาน
          <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
        </div>
      </div>
    </Link>
  );
}
