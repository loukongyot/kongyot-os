"use client";

import Link from "next/link";
import {
  ArrowUpRight,
  Bot,
  BrainCircuit,
  Check,
  Clipboard,
  Code2,
  Copy,
  Database,
  FileText,
  FolderKanban,
  ImagePlus,
  Mail,
  Palette,
  PanelTop,
  PenLine,
  Search,
  Sheet,
  Sparkles,
  Star,
  Tags,
  Wand2
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";
import { useMemo, useState } from "react";

const promptCategories = ["ภาพ AI", "การศึกษา", "สื่อ", "โค้ด", "Canva", "เวิร์กโฟลว์", "วิจัย"];

const promptCards = [
  {
    title: "ตัวสร้างแคมเปญภาพ",
    category: "ภาพ AI",
    tags: ["โปสเตอร์", "แบรนด์", "ภาพ"],
    favorite: true,
    body: "ช่วยออกแบบแนวทางภาพ 3 แบบสำหรับแคมเปญการศึกษาและ AI ระดับพรีเมียม ระบุ mood, composition, prompt และโน้ตสำหรับการผลิตงานจริง"
  },
  {
    title: "แปลงบทเรียนเป็นเวิร์กโฟลว์",
    category: "การศึกษา",
    tags: ["EdTech", "เวิร์กโฟลว์"],
    favorite: true,
    body: "แปลงเป้าหมายการเรียนรู้นี้ให้เป็นกิจกรรมที่ใช้ AI ช่วย พร้อมชิ้นงานประเมิน เช็กลิสต์ครู และขั้นตอนทำงานบน Google Workspace"
  },
  {
    title: "สกัดสัญญาณงานวิจัย",
    category: "วิจัย",
    tags: ["สรุป", "สัญญาณ"],
    favorite: false,
    body: "วิเคราะห์โน้ตนี้ในฐานะฟีดวิจัย AI สกัดประเด็นสำคัญ ความเสี่ยง เครื่องมือที่ควรลอง และการทดลองเล็ก ๆ ที่ทำได้ทันที"
  },
  {
    title: "บรีฟงาน Canva แบบชุด",
    category: "Canva",
    tags: ["Canva", "เทมเพลต"],
    favorite: false,
    body: "เขียนบรีฟดีไซน์สำหรับ Canva โดยมีเลย์เอาต์ ลำดับหัวข้อ รายการ asset และรูปแบบ export สำหรับโซเชียล"
  }
];

const feedItems = [
  {
    title: "เวิร์กโฟลว์ AI หลายรูปแบบกำลังกลายเป็นเครื่องมือหลักของงานสร้างสรรค์",
    category: "ข่าว AI",
    summary: "จากการใช้พรอมต์เดี่ยว สู่ระบบงานที่รวมการค้นคว้า สร้างภาพ เขียนคอนเทนต์ และผลิต asset ไว้ใน flow เดียว",
    source: "โต๊ะข่าวกรอง AI",
    image: "/feed-images/multimodal.svg"
  },
  {
    title: "EdTech ยุคใหม่ขยับไปสู่ชุดเครื่องมือ AI ที่ครูออกแบบเอง",
    category: "เทคโนโลยีการศึกษา",
    summary: "การใช้งานที่คุ้มค่าที่สุดคือเครื่องมือเบา ๆ สำหรับวางแผน ให้ฟีดแบ็ก ปรับเนื้อหา และลดงานเอกสาร",
    source: "สัญญาณ EdTech",
    image: "/feed-images/edtech.svg"
  },
  {
    title: "เทคนิคพรอมต์: ใส่ข้อจำกัดก่อนค่อยกำหนดสไตล์",
    category: "เทคนิคพรอมต์",
    summary: "ผลลัพธ์จะนิ่งขึ้นเมื่อพรอมต์ระบุบทบาท ผู้ใช้ปลายทาง แหล่งข้อมูล เกณฑ์รับงาน และรูปแบบคำตอบก่อนพูดถึงความสวยงาม",
    source: "โน้ตจากห้องพรอมต์",
    image: "/feed-images/prompt.svg"
  }
];

const workspaceTools = [
  { title: "Gmail", status: "ออนไลน์", href: "https://mail.google.com/", icon: Mail },
  { title: "Google Drive", status: "ออนไลน์", href: "https://drive.google.com/", icon: FolderKanban },
  { title: "Google Sheets", status: "พร้อมใช้", href: "https://sheets.google.com/", icon: Sheet },
  { title: "Google Forms", status: "พร้อมใช้", href: "https://forms.google.com/", icon: Clipboard },
  { title: "Canva", status: "พร้อมใช้", href: "https://www.canva.com/", icon: Palette },
  { title: "ChatGPT", status: "ออนไลน์", href: "https://chatgpt.com/", icon: Bot }
];

const projects = [
  { title: "ระบบจัดการพรอมต์ AI", status: "กำลังทำ", tags: ["พรอมต์", "เวิร์กโฟลว์"], updated: "วันนี้" },
  { title: "ชุดเทมเพลตสื่อสร้างสรรค์", status: "ฉบับร่าง", tags: ["Canva", "สื่อ"], updated: "เมื่อวาน" },
  { title: "โน้ตวิจัย AI เพื่อการศึกษา", status: "รอตรวจ", tags: ["วิจัย", "EdTech"], updated: "สัปดาห์นี้" },
  { title: "แผนผังอัตโนมัติ Google Workspace", status: "พร้อมใช้", tags: ["Drive", "Sheets"], updated: "สัปดาห์นี้" }
];

export function CommandDashboard() {
  return (
    <CommandPageShell
      eyebrow="แดชบอร์ด"
      title="พื้นที่ทำงาน AI ส่วนตัว"
      description="ศูนย์บัญชาการที่เรียบ สงบ และพร้อมใช้สำหรับพรอมต์ งานวิจัย AI งานสร้างสรรค์ โปรเจกต์ และเครื่องมือที่เชื่อมต่อกัน"
    >
      <section className="grid gap-5 xl:grid-cols-[1.15fr_0.85fr]">
        <CommandPanel className="min-h-[300px]">
          <div className="flex items-center justify-between gap-4">
            <SectionTitle title="คำสั่งด่วน" subtitle="เริ่มงาน AI และงานสร้างสรรค์ได้ทันที" />
            <Sparkles className="text-[#f05193]" size={24} />
          </div>
          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            {[
              { title: "สร้างพรอมต์ใหม่", href: "/prompt-lab", icon: Wand2 },
              { title: "เปิดฟีด AI", href: "/ai-feed", icon: BrainCircuit },
              { title: "สร้างสื่อ", href: "/creative-studio", icon: ImagePlus },
              { title: "เปิดเวิร์กสเปซ", href: "/workspace-center", icon: Database }
            ].map((action) => (
              <ActionTile key={action.title} {...action} />
            ))}
          </div>
        </CommandPanel>

        <CommandPanel>
          <SectionTitle title="ทางลัดเวิร์กสเปซ" subtitle="ท่าเรือเครื่องมือที่ใช้บ่อย" />
          <div className="mt-5 grid grid-cols-2 gap-3">
            {workspaceTools.slice(1).map((tool) => (
              <ToolDock key={tool.title} {...tool} />
            ))}
          </div>
        </CommandPanel>
      </section>

      <section className="grid gap-5 xl:grid-cols-[0.9fr_1.1fr]">
        <CommandPanel>
          <SectionTitle title="กิจกรรมล่าสุด" subtitle="พรอมต์ ไอเดีย และโปรเจกต์ที่เพิ่งใช้งาน" />
          <div className="mt-5 space-y-3">
            {["บันทึกพรอมต์สื่อสำหรับชุดโปสเตอร์", "แก้ไขพรอมต์สกัดสัญญาณงานวิจัย", "เปิดชุดเทมเพลตสื่อสร้างสรรค์"].map((item, index) => (
              <ActivityRow key={item} title={item} meta={index === 0 ? "พรอมต์" : index === 1 ? "ไอเดียที่บันทึกไว้" : "โปรเจกต์"} />
            ))}
          </div>
        </CommandPanel>

        <CommandPanel>
          <div className="flex items-center justify-between gap-4">
            <SectionTitle title="ตัวอย่างฟีด AI" subtitle="ข่าว AI, AI การศึกษา และ AI สร้างสรรค์ล่าสุด" />
            <Link href="/ai-feed" className="rounded-full border border-white/10 bg-white/[0.06] p-2 text-white/62 transition hover:text-white" title="เปิดฟีด AI">
              <ArrowUpRight size={18} />
            </Link>
          </div>
          <div className="mt-5 grid gap-3">
            {feedItems.map((item) => (
              <FeedMini key={item.title} {...item} />
            ))}
          </div>
        </CommandPanel>
      </section>
    </CommandPageShell>
  );
}

export function PromptLabWorkspace() {
  const [activeCategory, setActiveCategory] = useState("ภาพ AI");
  const [query, setQuery] = useState("");
  const visiblePrompts = useMemo(
    () =>
      promptCards.filter(
        (prompt) =>
          prompt.category === activeCategory &&
          `${prompt.title} ${prompt.tags.join(" ")} ${prompt.body}`.toLowerCase().includes(query.toLowerCase())
      ),
    [activeCategory, query]
  );
  const selected = visiblePrompts[0] ?? promptCards[0];

  return (
    <CommandPageShell
      eyebrow="ห้องพรอมต์"
      title="พื้นที่จัดการพรอมต์แบบมืออาชีพ"
      description="จัดหมวดหมู่ ค้นหา ติดดาว ใส่แท็ก แก้ไข บันทึก และคัดลอกพรอมต์ได้เร็วในหน้าจอแบบแบ่งส่วน"
    >
      <section className="grid gap-5 xl:grid-cols-[360px_minmax(0,1fr)]">
        <CommandPanel>
          <SectionTitle title="หมวดหมู่พรอมต์" subtitle="ค้นหาและกรองชุดพรอมต์ที่ใช้ซ้ำได้" />
          <label className="mt-5 flex items-center gap-2 rounded-2xl border border-white/10 bg-[#0F1025]/80 px-3 py-2.5">
            <Search size={17} className="text-white/42" />
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="ค้นหาพรอมต์"
              className="min-w-0 flex-1 bg-transparent text-sm font-semibold text-white outline-none placeholder:text-white/34"
            />
          </label>
          <div className="mt-4 flex flex-wrap gap-2">
            {promptCategories.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={`rounded-full border px-3 py-2 text-xs font-black transition ${
                  activeCategory === category ? "border-[#f05193]/50 bg-[#f05193]/18 text-white" : "border-white/10 bg-white/[0.04] text-white/58 hover:text-white"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
          <div className="mt-5 space-y-3">
            {(visiblePrompts.length ? visiblePrompts : promptCards.slice(0, 2)).map((prompt) => (
              <PromptCard key={prompt.title} {...prompt} />
            ))}
          </div>
        </CommandPanel>

        <CommandPanel>
          <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
            <SectionTitle title="แผงแก้ไขพรอมต์" subtitle="ปรับคำสั่ง ใส่แท็ก บันทึก และคัดลอกพรอมต์ที่เลือก" />
            <div className="flex gap-2">
              <IconButton title="ติดดาว" icon={Star} />
              <IconButton title="คัดลอกพรอมต์" icon={Copy} />
              <IconButton title="บันทึกพรอมต์" icon={Check} />
            </div>
          </div>
          <div className="mt-5 grid gap-4 lg:grid-cols-[1fr_280px]">
            <textarea
              value={selected.body}
              readOnly
              className="min-h-[360px] resize-none rounded-3xl border border-white/10 bg-[#0F1025]/78 p-5 text-sm font-semibold leading-7 text-white/78 outline-none"
            />
            <div className="space-y-4">
              <MetaBox icon={Tags} title="แท็ก" value={selected.tags.join(", ")} />
              <MetaBox icon={PanelTop} title="หมวดหมู่" value={selected.category} />
              <MetaBox icon={PenLine} title="โหมด" value="พร้อมแก้ไข" />
            </div>
          </div>
        </CommandPanel>
      </section>
    </CommandPageShell>
  );
}

export function AIFeedWorkspace() {
  return (
    <CommandPageShell
      eyebrow="ฟีดข่าวกรอง AI"
      title="สตรีมติดตามสัญญาณ AI"
      description="ฟีดข่าวกรองสำหรับข่าว AI, เทคโนโลยีการศึกษา, เครื่องมือ AI, เทคนิคพรอมต์, AI สร้างสรรค์ และ Google Workspace"
    >
      <section className="grid gap-5 lg:grid-cols-3">
        {feedItems.concat([
          {
            title: "เทมเพลต AI สร้างสรรค์ช่วยลดเวลาหน้าว่างก่อนเริ่มงาน",
            category: "AI สร้างสรรค์",
            summary: "บรีฟสร้างสรรค์ที่ใช้ซ้ำได้ช่วยเปลี่ยนไอเดียเป็นแบนเนอร์ อีบุ๊ก โปสเตอร์ และสื่อโซเชียลได้เร็วขึ้น",
            source: "Creative Ops",
            image: "/feed-images/creative.svg"
          },
          {
            title: "Google Workspace ยังเป็นชั้นอัตโนมัติที่ใช้งานจริงได้เร็ว",
            category: "Google Workspace",
            summary: "Drive, Sheets, Forms และ Gmail เป็นสะพานที่เร็วมากระหว่างไอเดียจาก AI กับงานประจำวันที่ต้องทำจริง",
            source: "รายงานเวิร์กสเปซ",
            image: "/feed-images/workspace.svg"
          }
        ]).map((item) => (
          <FeedCard key={item.title} {...item} />
        ))}
      </section>
    </CommandPageShell>
  );
}

export function CreativeStudioCommand() {
  return (
    <CommandPageShell
      eyebrow="สตูดิโอสร้างสรรค์"
      title="พื้นที่ผลิตสื่อด้วย AI"
      description="สร้างพรอมต์สื่อ ไอเดียโปสเตอร์ แนวทางอีบุ๊ก เวิร์กโฟลว์แบนเนอร์ และเทมเพลตสร้างสรรค์ที่ใช้ซ้ำได้"
    >
      <section className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        {[
          { title: "ตัวสร้างพรอมต์สื่อ", detail: "สร้างพรอมต์ภาพ วิดีโอ และแคมเปญจากบรีฟสร้างสรรค์ที่ชัดเจน", icon: ImagePlus },
          { title: "ไอเดียโปสเตอร์", detail: "สำรวจเลย์เอาต์ หัวข้อ mood และลำดับสายตาสำหรับสื่อพิมพ์หรือโซเชียล", icon: Palette },
          { title: "ไอเดียอีบุ๊ก", detail: "วางธีมบท แนวปก คอนเซปต์หน้า และโน้ตสำหรับส่งออกไฟล์", icon: FileText },
          { title: "เวิร์กโฟลว์แบนเนอร์", detail: "วางแผนเวอร์ชันงานสำหรับ Canva เว็บแบนเนอร์ ประกาศ และ asset แคมเปญ", icon: PanelTop }
        ].map((item) => (
          <CreativeCard key={item.title} {...item} />
        ))}
      </section>
    </CommandPageShell>
  );
}

export function WorkspaceCommand() {
  return (
    <CommandPageShell
      eyebrow="เวิร์กสเปซ"
      title="ศูนย์รวมเครื่องมือที่เชื่อมต่อ"
      description="Dock เครื่องมือสมัยใหม่สำหรับ Gmail, Drive, Sheets, Forms, Canva และ ChatGPT พร้อมสถานะจำลอง"
    >
      <section className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
        {workspaceTools.map((tool) => (
          <WorkspaceCard key={tool.title} {...tool} />
        ))}
      </section>
    </CommandPageShell>
  );
}

export function ProjectsCommand() {
  return (
    <CommandPageShell
      eyebrow="โปรเจกต์"
      title="จัดระเบียบโปรเจกต์แบบเรียบง่าย"
      description="รวมโปรเจกต์ล่าสุด แท็ก สถานะ และปุ่มเปิดเร็ว โดยไม่ทำให้ระบบซับซ้อนเกินจำเป็น"
    >
      <section className="grid gap-4">
        {projects.map((project) => (
          <ProjectRow key={project.title} {...project} />
        ))}
      </section>
    </CommandPageShell>
  );
}

export function SystemStatusCommand() {
  return (
    <CommandPageShell eyebrow="สถานะระบบ" title="ชีพจรของเวิร์กสเปซ" description="สถานะจำลองของพื้นที่บัญชาการ AI สร้างสรรค์ เวอร์ชัน V1">
      <section className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
        {workspaceTools.map((tool) => (
          <WorkspaceCard key={tool.title} {...tool} />
        ))}
      </section>
    </CommandPageShell>
  );
}

export function SettingsCommand() {
  return (
    <CommandPageShell
      eyebrow="ตั้งค่า"
      title="ตั้งค่าพื้นที่ทำงาน"
      description="การตั้งค่าเบื้องต้นของ V1 สำหรับพฤติกรรมเวิร์กสเปซ โหมดภาพ และสถานะเครื่องมือ"
    >
      <section className="grid gap-5 lg:grid-cols-3">
        {[
          { title: "หน้าตา", value: "โหมดบัญชาการสีเข้ม", icon: PanelTop },
          { title: "ค่าเริ่มต้นพรอมต์", value: "เปิดใช้แท็กและรายการโปรด", icon: Wand2 },
          { title: "การเชื่อมต่อ", value: "ใช้สถานะเครื่องมือแบบจำลอง", icon: Database }
        ].map((item) => (
          <MetaBox key={item.title} title={item.title} value={item.value} icon={item.icon} />
        ))}
      </section>
    </CommandPageShell>
  );
}

function CommandPageShell({ eyebrow, title, description, children }: { eyebrow: string; title: string; description: string; children: ReactNode }) {
  return (
    <div className="space-y-6 text-[#EAF2FF]">
      <section className="relative overflow-hidden rounded-[32px] border border-white/12 bg-[#16182D]/78 p-6 shadow-[0_24px_90px_rgba(0,0,0,0.32)] backdrop-blur-2xl sm:p-8">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_12%_16%,rgba(240,81,147,0.18),transparent_30%),radial-gradient(circle_at_88%_12%,rgba(0,159,209,0.16),transparent_28%),radial-gradient(circle_at_60%_110%,rgba(107,80,149,0.18),transparent_35%)]" />
        <div className="relative max-w-4xl">
          <p className="text-xs font-black uppercase tracking-[0.3em] text-[#009FD1]">{eyebrow}</p>
          <h1 className="mt-3 text-4xl font-black leading-tight text-white sm:text-5xl">{title}</h1>
          <p className="mt-4 max-w-3xl text-base font-semibold leading-8 text-white/64">{description}</p>
        </div>
      </section>
      {children}
    </div>
  );
}

function CommandPanel({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <section className={`rounded-[28px] border border-white/10 bg-[#16182D]/68 p-5 shadow-[0_18px_70px_rgba(0,0,0,0.24)] backdrop-blur-2xl ${className}`}>{children}</section>;
}

function SectionTitle({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <div>
      <h2 className="text-xl font-black text-white">{title}</h2>
      <p className="mt-1 text-sm font-semibold text-white/48">{subtitle}</p>
    </div>
  );
}

function ActionTile({ title, href, icon: Icon }: { title: string; href: string; icon: LucideIcon }) {
  return (
    <Link href={href} className="group rounded-3xl border border-white/10 bg-white/[0.055] p-5 transition hover:-translate-y-0.5 hover:border-white/18 hover:bg-white/[0.08]">
      <Icon className="text-[#f05193]" size={24} />
      <p className="mt-4 text-lg font-black text-white">{title}</p>
      <p className="mt-2 text-sm font-semibold text-white/48">เปิดโมดูล</p>
    </Link>
  );
}

function ToolDock({ title, status, href, icon: Icon }: { title: string; status: string; href: string; icon: LucideIcon }) {
  return (
    <Link href={href} target="_blank" className="rounded-2xl border border-white/10 bg-white/[0.05] p-4 transition hover:bg-white/[0.08]">
      <Icon size={19} className="text-[#009FD1]" />
      <p className="mt-3 text-sm font-black text-white">{title}</p>
      <p className="text-xs font-bold text-emerald-200">{status}</p>
    </Link>
  );
}

function ActivityRow({ title, meta }: { title: string; meta: string }) {
  return (
    <div className="rounded-2xl border border-white/8 bg-white/[0.045] p-4">
      <p className="font-black text-white">{title}</p>
      <p className="mt-1 text-xs font-bold text-white/42">{meta}</p>
    </div>
  );
}

function FeedMini({ title, category }: { title: string; category: string }) {
  return (
    <div className="rounded-2xl border border-white/8 bg-white/[0.045] p-4">
      <p className="text-xs font-black uppercase tracking-[0.16em] text-[#f05193]">{category}</p>
      <p className="mt-2 font-black text-white">{title}</p>
    </div>
  );
}

function PromptCard({ title, category, tags, favorite }: (typeof promptCards)[number]) {
  return (
    <button type="button" className="w-full rounded-3xl border border-white/10 bg-white/[0.05] p-4 text-left transition hover:border-white/18 hover:bg-white/[0.08]">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="font-black text-white">{title}</p>
          <p className="mt-1 text-xs font-bold text-[#009FD1]">{category}</p>
        </div>
        {favorite ? <Star size={17} className="shrink-0 fill-[#f05193] text-[#f05193]" /> : null}
      </div>
      <div className="mt-3 flex flex-wrap gap-2">
        {tags.map((tag) => (
          <span key={tag} className="rounded-full bg-white/8 px-2.5 py-1 text-[11px] font-black text-white/52">
            {tag}
          </span>
        ))}
      </div>
    </button>
  );
}

function IconButton({ title, icon: Icon }: { title: string; icon: LucideIcon }) {
  return (
    <button type="button" title={title} className="grid h-11 w-11 place-items-center rounded-2xl border border-white/10 bg-white/[0.06] text-white/62 transition hover:text-white">
      <Icon size={18} />
    </button>
  );
}

function MetaBox({ icon: Icon, title, value }: { icon: LucideIcon; title: string; value: string }) {
  return (
    <div className="rounded-3xl border border-white/10 bg-white/[0.045] p-4">
      <Icon className="text-[#009FD1]" size={20} />
      <p className="mt-4 text-xs font-black uppercase tracking-[0.16em] text-white/42">{title}</p>
      <p className="mt-1 font-black text-white">{value}</p>
    </div>
  );
}

function FeedCard({ title, category, summary, source, image }: (typeof feedItems)[number]) {
  return (
    <CommandPanel className="min-h-[360px]">
      <div className="relative mb-5 aspect-[16/9] overflow-hidden rounded-3xl border border-white/10 bg-[#0F1025]">
        <img src={image} alt="" className="h-full w-full object-cover" />
        <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#16182D]/80 to-transparent" />
      </div>
      <p className="text-xs font-black uppercase tracking-[0.16em] text-[#009FD1]">{category}</p>
      <h2 className="mt-4 text-xl font-black leading-7 text-white">{title}</h2>
      <p className="mt-3 text-sm font-semibold leading-6 text-white/58">{summary}</p>
      <div className="mt-6 flex items-center justify-between gap-3">
        <span className="text-xs font-black text-white/42">{source}</span>
        <div className="flex gap-2">
          <IconButton title="บันทึก" icon={Star} />
          <IconButton title="เปิดอ่าน" icon={ArrowUpRight} />
        </div>
      </div>
    </CommandPanel>
  );
}

function CreativeCard({ title, detail, icon: Icon }: { title: string; detail: string; icon: LucideIcon }) {
  return (
    <CommandPanel className="min-h-[280px] transition hover:-translate-y-0.5 hover:border-white/18">
      <span className="grid h-14 w-14 place-items-center rounded-3xl bg-[#f05193]/16 text-[#f05193]">
        <Icon size={25} />
      </span>
      <h2 className="mt-5 text-xl font-black text-white">{title}</h2>
      <p className="mt-3 text-sm font-semibold leading-6 text-white/58">{detail}</p>
    </CommandPanel>
  );
}

function WorkspaceCard({ title, status, href, icon: Icon }: { title: string; status: string; href: string; icon: LucideIcon }) {
  const online = status === "ออนไลน์";
  return (
    <Link href={href} target="_blank" className="rounded-[28px] border border-white/10 bg-[#16182D]/68 p-5 shadow-[0_18px_70px_rgba(0,0,0,0.24)] transition hover:-translate-y-0.5 hover:border-white/18 hover:bg-[#1b1d36]">
      <div className="flex items-start justify-between gap-4">
        <span className="grid h-14 w-14 place-items-center rounded-3xl bg-white/[0.07] text-[#009FD1]">
          <Icon size={24} />
        </span>
        <span className={`rounded-full px-3 py-1 text-xs font-black ${online ? "bg-emerald-400/12 text-emerald-200" : "bg-white/8 text-white/56"}`}>{status}</span>
      </div>
      <h2 className="mt-5 text-xl font-black text-white">{title}</h2>
      <p className="mt-2 text-sm font-semibold text-white/48">เปิดเครื่องมือที่เชื่อมต่อ</p>
    </Link>
  );
}

function ProjectRow({ title, status, tags, updated }: { title: string; status: string; tags: string[]; updated: string }) {
  return (
    <CommandPanel>
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h2 className="text-xl font-black text-white">{title}</h2>
          <p className="mt-1 text-sm font-semibold text-white/44">อัปเดต {updated}</p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {tags.map((tag) => (
            <span key={tag} className="rounded-full bg-white/8 px-3 py-1.5 text-xs font-black text-white/54">
              {tag}
            </span>
          ))}
          <span className="rounded-full bg-[#f05193]/14 px-3 py-1.5 text-xs font-black text-pink-100">{status}</span>
        </div>
      </div>
    </CommandPanel>
  );
}
