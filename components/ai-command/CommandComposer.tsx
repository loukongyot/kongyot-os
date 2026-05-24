"use client";

import { useEffect, useState } from "react";
import { Check, Lightbulb, ListTodo, MessageSquareText, Trash2 } from "lucide-react";
import {
  type AICommand,
  aiCommandsUpdatedEvent,
  deleteCommand,
  getCommands,
  saveCommand
} from "@/data/aiCommandStorage";

const kindOptions = [
  { value: "idea", label: "ไอเดีย", icon: Lightbulb },
  { value: "task", label: "งาน", icon: ListTodo },
  { value: "prompt", label: "Prompt", icon: MessageSquareText }
] as const;

export function CommandComposer() {
  const [content, setContent] = useState("");
  const [kind, setKind] = useState<AICommand["kind"]>("idea");
  const [commands, setCommands] = useState<AICommand[]>([]);

  function refreshCommands() {
    setCommands(getCommands());
  }

  useEffect(() => {
    refreshCommands();
    window.addEventListener(aiCommandsUpdatedEvent, refreshCommands);
    return () => window.removeEventListener(aiCommandsUpdatedEvent, refreshCommands);
  }, []);

  function handleSave() {
    const nextContent = content.trim();
    if (!nextContent) return;
    saveCommand(nextContent, kind);
    setContent("");
    refreshCommands();
  }

  return (
    <div className="rounded-2xl border border-white/12 bg-white/[0.06] p-4 shadow-[0_22px_70px_rgba(0,0,0,0.25)] backdrop-blur-2xl">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-xs font-black uppercase tracking-[0.28em] text-[#009FD1]">Command Composer</p>
          <h2 className="mt-1 text-2xl font-black text-white">จดคำสั่งเร็ว</h2>
        </div>
        <div className="grid grid-cols-3 gap-2">
          {kindOptions.map((option) => {
            const Icon = option.icon;
            const active = kind === option.value;
            return (
              <button
                key={option.value}
                type="button"
                onClick={() => setKind(option.value)}
                className={`min-h-11 rounded-2xl border px-3 text-sm font-bold transition ${
                  active
                    ? "border-[#f05193]/60 bg-[#f05193]/20 text-white"
                    : "border-white/10 bg-white/5 text-white/68 hover:border-white/25 hover:text-white"
                }`}
              >
                <span className="flex items-center justify-center gap-2">
                  <Icon className="h-4 w-4" />
                  {option.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-4 grid gap-3">
        <textarea
          value={content}
          onChange={(event) => setContent(event.target.value)}
          placeholder="พิมพ์ไอเดีย งานที่ต้องทำ หรือ prompt draft แล้วกดบันทึก..."
          className="min-h-32 resize-none rounded-2xl border border-white/10 bg-[#0F1025]/80 p-4 text-base leading-7 text-white outline-none transition placeholder:text-white/35 focus:border-[#009FD1]/60 focus:ring-4 focus:ring-[#009FD1]/10"
        />
        <button
          type="button"
          onClick={handleSave}
          className="inline-flex min-h-12 items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#f05193] to-[#6b5095] px-5 text-sm font-black text-white shadow-[0_0_28px_rgba(240,81,147,0.28)] transition hover:scale-[1.01]"
        >
          <Check className="h-4 w-4" />
          บันทึกลงเครื่อง
        </button>
      </div>

      <div className="mt-5">
        <div className="mb-3 flex items-center justify-between">
          <h3 className="font-black text-white">รายการล่าสุด</h3>
          <span className="text-xs font-bold text-white/45">{commands.length} รายการ</span>
        </div>
        <div className="grid gap-2">
          {commands.slice(0, 5).map((command) => (
            <article key={command.id} className="rounded-2xl border border-white/10 bg-white/[0.04] p-3">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <span className="rounded-full border border-white/10 bg-white/5 px-2 py-1 text-[11px] font-black uppercase text-white/55">
                    {command.kind}
                  </span>
                  <p className="mt-2 line-clamp-2 text-sm leading-6 text-white/76">{command.content}</p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    deleteCommand(command.id);
                    refreshCommands();
                  }}
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-white/55 transition hover:border-[#f05193]/40 hover:text-white"
                  aria-label="ลบ command"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </article>
          ))}
          {commands.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-white/12 bg-white/[0.03] p-5 text-center text-sm text-white/50">
              ยังไม่มี command ที่บันทึกไว้
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}
