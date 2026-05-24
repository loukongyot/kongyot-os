"use client";

import { ChangeEvent, FormEvent, useEffect, useMemo, useState } from "react";
import { Link2, Paperclip, Plus, Trash2 } from "lucide-react";
import { resourceCategories, resourceStorageKey } from "@/data/resourceCategories";
import type { ResourceItem } from "@/components/ResourceList";

type ManagedResource = ResourceItem & {
  id: string;
  category: string;
  href: string;
};

const emptyForm = {
  title: "",
  description: "",
  label: "Link",
  href: "",
  category: resourceCategories[0].id
};

function readResources() {
  if (typeof window === "undefined") {
    return [];
  }

  try {
    const raw = window.localStorage.getItem(resourceStorageKey);
    return raw ? (JSON.parse(raw) as ManagedResource[]) : [];
  } catch {
    return [];
  }
}

function saveResources(resources: ManagedResource[]) {
  window.localStorage.setItem(resourceStorageKey, JSON.stringify(resources));
  window.dispatchEvent(new Event("sukrutai-resources-updated"));
}

export function ResourceManager() {
  const [resources, setResources] = useState<ManagedResource[]>([]);
  const [form, setForm] = useState(emptyForm);
  const [message, setMessage] = useState("");

  useEffect(() => {
    setResources(readResources());
  }, []);

  const selectedCategoryName = useMemo(() => {
    return resourceCategories.find((category) => category.id === form.category)?.title ?? "ไม่ระบุหมวด";
  }, [form.category]);

  function updateForm(field: keyof typeof form, value: string) {
    setForm((current) => ({ ...current, [field]: value }));
  }

  function addResource(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage("");

    if (!form.title.trim() || !form.href.trim()) {
      setMessage("กรุณาใส่ชื่อรายการและลิงก์ก่อนบันทึก");
      return;
    }

    const nextResources = [
      {
        id: crypto.randomUUID(),
        title: form.title.trim(),
        description: form.description.trim() || `ลิงก์ที่เพิ่มในหมวด ${selectedCategoryName}`,
        label: form.label.trim() || "Link",
        href: form.href.trim(),
        category: form.category,
        source: "custom" as const
      },
      ...resources
    ];

    setResources(nextResources);
    saveResources(nextResources);
    setForm(emptyForm);
    setMessage("บันทึกรายการเรียบร้อยแล้ว");
  }

  function removeResource(id: string) {
    const nextResources = resources.filter((resource) => resource.id !== id);
    setResources(nextResources);
    saveResources(nextResources);
  }

  function handleFile(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];

    if (!file) {
      return;
    }

    if (file.size > 800 * 1024) {
      setMessage("ไฟล์ใหญ่เกินไปสำหรับการเก็บในเครื่องแบบชั่วคราว แนะนำให้อัปโหลดขึ้น Google Drive แล้ววางลิงก์แทน");
      event.target.value = "";
      return;
    }

    const reader = new FileReader();

    reader.onload = () => {
      updateForm("href", String(reader.result));
      updateForm("title", form.title || file.name);
      updateForm("label", "File");
      setMessage("แนบไฟล์แล้ว กดบันทึกเพื่อเพิ่มลงในหมวดที่เลือก");
    };

    reader.readAsDataURL(file);
  }

  return (
    <section className="mt-8 rounded-[26px] border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
      <div className="mb-6 flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-xs font-black uppercase tracking-[0.18em] text-sukrutai-pink">Content Manager</p>
          <h2 className="mt-2 text-2xl font-black text-slate-950">เพิ่มลิงก์ / ไฟล์แนบในแต่ละหัวข้อ</h2>
          <p className="mt-2 max-w-3xl text-sm font-semibold leading-6 text-slate-600">
            ตอนนี้เก็บข้อมูลใน browser ของเครื่องนี้ก่อน เหมาะสำหรับเริ่มใช้งานเร็ว ๆ ถ้าใช้งานหลายเครื่องควรต่อฐานข้อมูลในขั้นถัดไป
          </p>
        </div>
        <span className="rounded-full bg-sukrutai-blue/10 px-4 py-2 text-sm font-black text-sukrutai-blue">
          {resources.length} รายการที่เพิ่มเอง
        </span>
      </div>

      <form onSubmit={addResource} className="grid gap-4 rounded-[22px] bg-slate-50 p-4 lg:grid-cols-2">
        <label className="block">
          <span className="text-sm font-black text-slate-700">หมวดที่ต้องการแสดง</span>
          <select
            value={form.category}
            onChange={(event) => updateForm("category", event.target.value)}
            className="mt-2 h-12 w-full rounded-2xl border border-slate-200 bg-white px-4 text-sm font-bold outline-none focus:border-sukrutai-pink focus:ring-4 focus:ring-sukrutai-pink/10"
          >
            {resourceCategories.map((category) => (
              <option key={category.id} value={category.id}>
                {category.title}
              </option>
            ))}
          </select>
        </label>

        <label className="block">
          <span className="text-sm font-black text-slate-700">ประเภทป้ายกำกับ</span>
          <input
            value={form.label}
            onChange={(event) => updateForm("label", event.target.value)}
            placeholder="เช่น Google Sheet, Form, Drive, Video"
            className="mt-2 h-12 w-full rounded-2xl border border-slate-200 bg-white px-4 text-sm font-bold outline-none focus:border-sukrutai-pink focus:ring-4 focus:ring-sukrutai-pink/10"
          />
        </label>

        <label className="block">
          <span className="text-sm font-black text-slate-700">ชื่อรายการ</span>
          <input
            value={form.title}
            onChange={(event) => updateForm("title", event.target.value)}
            placeholder="เช่น ตารางรายชื่อนักเรียน ป.1"
            className="mt-2 h-12 w-full rounded-2xl border border-slate-200 bg-white px-4 text-sm font-bold outline-none focus:border-sukrutai-pink focus:ring-4 focus:ring-sukrutai-pink/10"
          />
        </label>

        <label className="block">
          <span className="text-sm font-black text-slate-700">ลิงก์ข้อมูล</span>
          <input
            value={form.href}
            onChange={(event) => updateForm("href", event.target.value)}
            placeholder="วางลิงก์ Google Drive / Forms / Sheets / YouTube"
            className="mt-2 h-12 w-full rounded-2xl border border-slate-200 bg-white px-4 text-sm font-bold outline-none focus:border-sukrutai-pink focus:ring-4 focus:ring-sukrutai-pink/10"
          />
        </label>

        <label className="block lg:col-span-2">
          <span className="text-sm font-black text-slate-700">คำอธิบาย</span>
          <textarea
            value={form.description}
            onChange={(event) => updateForm("description", event.target.value)}
            placeholder="อธิบายสั้น ๆ ว่าไฟล์หรือลิงก์นี้ใช้ทำอะไร"
            className="mt-2 min-h-24 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm font-bold outline-none focus:border-sukrutai-pink focus:ring-4 focus:ring-sukrutai-pink/10"
          />
        </label>

        <div className="flex flex-col gap-3 sm:flex-row lg:col-span-2">
          <label className="inline-flex h-12 cursor-pointer items-center justify-center gap-2 rounded-full border border-slate-200 bg-white px-5 text-sm font-black text-slate-700 transition hover:border-sukrutai-blue hover:text-sukrutai-blue">
            <Paperclip size={18} />
            แนบไฟล์เล็ก
            <input type="file" className="hidden" onChange={handleFile} />
          </label>
          <button
            type="submit"
            className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-slate-950 px-5 text-sm font-black text-white shadow-sm transition hover:bg-sukrutai-purple"
          >
            <Plus size={18} />
            บันทึกรายการ
          </button>
        </div>
      </form>

      {message ? (
        <p className="mt-4 rounded-2xl bg-sukrutai-pink/10 px-4 py-3 text-sm font-bold text-slate-700">{message}</p>
      ) : null}

      <div className="mt-6 grid gap-3">
        {resources.map((resource) => {
          const category = resourceCategories.find((item) => item.id === resource.category);

          return (
            <article
              key={resource.id}
              className="flex flex-col gap-4 rounded-[22px] border border-slate-200 bg-white p-4 shadow-sm lg:flex-row lg:items-center"
            >
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-sukrutai-blue/10 text-sukrutai-blue">
                <Link2 size={20} />
              </span>
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-xs font-black uppercase tracking-[0.14em] text-sukrutai-pink">{resource.label}</span>
                  <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-black text-slate-500">
                    {category?.title ?? "ไม่ระบุหมวด"}
                  </span>
                </div>
                <h3 className="mt-1 text-base font-black text-slate-950">{resource.title}</h3>
                <p className="mt-1 line-clamp-2 text-sm font-semibold leading-6 text-slate-600">{resource.description}</p>
              </div>
              <button
                type="button"
                onClick={() => removeResource(resource.id)}
                className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-slate-100 px-4 text-sm font-black text-slate-600 transition hover:bg-sukrutai-pink/10 hover:text-sukrutai-pink"
              >
                <Trash2 size={17} />
                ลบ
              </button>
            </article>
          );
        })}
      </div>
    </section>
  );
}
