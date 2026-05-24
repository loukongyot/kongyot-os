"use client";

import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis
} from "recharts";

const systemUsageData = [
  { name: "จ.", forms: 18, cards: 42, media: 12 },
  { name: "อ.", forms: 24, cards: 54, media: 18 },
  { name: "พ.", forms: 20, cards: 48, media: 24 },
  { name: "พฤ.", forms: 31, cards: 66, media: 20 },
  { name: "ศ.", forms: 28, cards: 72, media: 32 },
  { name: "ส.", forms: 14, cards: 38, media: 16 },
  { name: "อา.", forms: 10, cards: 28, media: 12 }
];

const projectData = [
  { name: "ข้อมูล", value: 86 },
  { name: "บัตร", value: 74 },
  { name: "ฟอร์ม", value: 68 },
  { name: "สื่อ", value: 58 },
  { name: "LINE", value: 42 }
];

export function SchoolSystemsChart() {
  return (
    <section className="grid gap-5 xl:grid-cols-[1.35fr_0.9fr]">
      <article className="rounded-[24px] border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
        <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-black uppercase tracking-[0.2em] text-sukrutai-blue">Weekly Usage</p>
            <h2 className="mt-2 text-2xl font-black text-slate-900">การใช้งานระบบประจำสัปดาห์</h2>
          </div>
          <p className="text-sm font-bold text-slate-500">Forms / Cards / Media</p>
        </div>
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={systemUsageData} margin={{ left: -12, right: 8, top: 8, bottom: 0 }}>
              <defs>
                <linearGradient id="formsGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#f05193" stopOpacity={0.36} />
                  <stop offset="95%" stopColor="#f05193" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="cardsGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#009FD1" stopOpacity={0.32} />
                  <stop offset="95%" stopColor="#009FD1" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid stroke="#e9edf5" strokeDasharray="4 4" vertical={false} />
              <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: "#64748b", fontSize: 13 }} />
              <YAxis axisLine={false} tickLine={false} tick={{ fill: "#64748b", fontSize: 13 }} />
              <Tooltip
                contentStyle={{
                  border: "1px solid rgba(255,255,255,0.8)",
                  borderRadius: 18,
                  boxShadow: "0 18px 48px rgba(61, 42, 80, 0.12)"
                }}
              />
              <Area type="monotone" dataKey="forms" name="ฟอร์ม" stroke="#f05193" strokeWidth={3} fill="url(#formsGradient)" />
              <Area type="monotone" dataKey="cards" name="บัตรรับนักเรียน" stroke="#009FD1" strokeWidth={3} fill="url(#cardsGradient)" />
              <Area type="monotone" dataKey="media" name="สื่อ / E-Book" stroke="#6b5095" strokeWidth={3} fill="#6b509520" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </article>

      <article className="rounded-[24px] border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
        <div className="mb-6">
          <p className="text-sm font-black uppercase tracking-[0.2em] text-sukrutai-pink">System Health</p>
          <h2 className="mt-2 text-2xl font-black text-slate-900">ความพร้อมของระบบ</h2>
        </div>
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={projectData} margin={{ left: -12, right: 8, top: 8, bottom: 0 }}>
              <CartesianGrid stroke="#e9edf5" strokeDasharray="4 4" vertical={false} />
              <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: "#64748b", fontSize: 13 }} />
              <YAxis axisLine={false} tickLine={false} tick={{ fill: "#64748b", fontSize: 13 }} />
              <Tooltip
                cursor={{ fill: "rgba(240,81,147,0.08)" }}
                contentStyle={{
                  border: "1px solid rgba(255,255,255,0.8)",
                  borderRadius: 18,
                  boxShadow: "0 18px 48px rgba(61, 42, 80, 0.12)"
                }}
              />
              <Bar dataKey="value" name="ความพร้อม" fill="#ba5835" radius={[14, 14, 6, 6]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </article>
    </section>
  );
}
