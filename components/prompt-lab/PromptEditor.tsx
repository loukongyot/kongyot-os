"use client";

import { useEffect, useState } from "react";
import { Save, Star } from "lucide-react";
import {
  type AIPrompt,
  promptCategories,
  savePrompt,
  updatePrompt
} from "@/data/aiCommandStorage";

type PromptEditorProps = {
  editingPrompt?: AIPrompt | null;
  onSaved?: () => void;
};

const emptyForm = {
  title: "",
  category: "AI Art",
  content: "",
  tags: "",
  favorite: false
};

export function PromptEditor({ editingPrompt, onSaved }: PromptEditorProps) {
  const [form, setForm] = useState(emptyForm);

  useEffect(() => {
    if (!editingPrompt) {
      setForm(emptyForm);
      return;
    }

    setForm({
      title: editingPrompt.title,
      category: editingPrompt.category,
      content: editingPrompt.content,
      tags: editingPrompt.tags.join(", "),
      favorite: editingPrompt.favorite
    });
  }, [editingPrompt]);

  function handleSave() {
    if (!form.title.trim() || !form.content.trim()) return;

    const payload = {
      title: form.title.trim(),
      category: form.category,
      content: form.content.trim(),
      tags: form.tags
        .split(",")
        .map((tag) => tag.trim())
        .filter(Boolean),
      favorite: form.favorite
    };

    if (editingPrompt) {
      updatePrompt(editingPrompt.id, payload);
    } else {
      savePrompt(payload);
    }

    setForm(emptyForm);
    onSaved?.();
  }

  return (
    <section className="rounded-2xl border border-white/12 bg-white/[0.06] p-4 shadow-[0_20px_70px_rgba(0,0,0,0.24)] backdrop-blur-2xl">
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="text-xs font-black uppercase tracking-[0.28em] text-[#f05193]">Prompt Editor</p>
          <h2 className="mt-1 text-2xl font-black text-white">{editingPrompt ? "แก้ไข Prompt" : "เพิ่ม Prompt ใหม่"}</h2>
        </div>
        <button
          type="button"
          onClick={() => setForm((current) => ({ ...current, favorite: !current.favorite }))}
          className={`flex h-11 w-11 items-center justify-center rounded-2xl border transition ${
            form.favorite
              ? "border-[#f05193]/50 bg-[#f05193]/20 text-[#f7b3d0]"
              : "border-white/10 bg-white/5 text-white/45 hover:text-white"
          }`}
          aria-label="ตั้งเป็น favorite"
        >
          <Star className={form.favorite ? "h-5 w-5 fill-current" : "h-5 w-5"} />
        </button>
      </div>

      <div className="mt-4 grid gap-3">
        <input
          value={form.title}
          onChange={(event) => setForm((current) => ({ ...current, title: event.target.value }))}
          placeholder="ชื่อ prompt"
          className="min-h-12 rounded-2xl border border-white/10 bg-[#0F1025]/80 px-4 text-white outline-none placeholder:text-white/35 focus:border-[#009FD1]/55"
        />
        <select
          value={form.category}
          onChange={(event) => setForm((current) => ({ ...current, category: event.target.value }))}
          className="min-h-12 rounded-2xl border border-white/10 bg-[#0F1025]/80 px-4 text-white outline-none focus:border-[#009FD1]/55"
        >
          {promptCategories.map((category) => (
            <option key={category} value={category}>
              {category}
            </option>
          ))}
        </select>
        <textarea
          value={form.content}
          onChange={(event) => setForm((current) => ({ ...current, content: event.target.value }))}
          placeholder="เนื้อหา prompt ที่ต้องการเก็บ..."
          className="min-h-44 resize-none rounded-2xl border border-white/10 bg-[#0F1025]/80 p-4 text-white outline-none placeholder:text-white/35 focus:border-[#009FD1]/55"
        />
        <input
          value={form.tags}
          onChange={(event) => setForm((current) => ({ ...current, tags: event.target.value }))}
          placeholder="tags คั่นด้วย comma เช่น canva, poster, ai"
          className="min-h-12 rounded-2xl border border-white/10 bg-[#0F1025]/80 px-4 text-white outline-none placeholder:text-white/35 focus:border-[#009FD1]/55"
        />
        <button
          type="button"
          onClick={handleSave}
          className="inline-flex min-h-12 items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#f05193] to-[#6b5095] px-5 text-sm font-black text-white shadow-[0_0_28px_rgba(240,81,147,0.24)] transition hover:scale-[1.01]"
        >
          <Save className="h-4 w-4" />
          บันทึก Prompt
        </button>
      </div>
    </section>
  );
}
