"use client";

import { useEffect, useState } from "react";
import { AlertCircle, DatabaseZap, RefreshCcw, UsersRound } from "lucide-react";

type SheetSummary = {
  totalStudents: number;
  totalRows: number;
  updatedAt: string;
  columns: {
    count: string | null;
    level: string | null;
    room: string | null;
  };
  byLevel: Array<{
    name: string;
    value: number;
  }>;
  previewRows: Array<Record<string, string>>;
};

export function StudentSheetSummary() {
  const [data, setData] = useState<SheetSummary | null>(null);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(true);

  async function loadSheetData() {
    setIsLoading(true);
    setError("");

    try {
      const response = await fetch("/api/sheets", {
        cache: "no-store"
      });
      const result = await response.json();

      if (!response.ok) {
        setError(result.message ?? "อ่านข้อมูล Google Sheets ไม่สำเร็จ");
        setData(null);
        return;
      }

      setData(result);
    } catch {
      setError("เชื่อมต่อ API ของ Google Sheets ไม่สำเร็จ");
      setData(null);
    } finally {
      setIsLoading(false);
    }
  }

  useEffect(() => {
    loadSheetData();
  }, []);

  return (
    <section className="rounded-[24px] border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex items-start gap-4">
          <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-sukrutai-blue/12 text-sukrutai-blue">
            <DatabaseZap size={24} />
          </span>
          <div>
            <p className="text-sm font-black uppercase tracking-[0.18em] text-sukrutai-blue">Google Sheets</p>
            <h2 className="mt-1 text-2xl font-black text-slate-900">ข้อมูลนักเรียนจากชีต</h2>
            <p className="mt-2 max-w-3xl text-sm font-semibold leading-6 text-slate-600">
              อ่านข้อมูลจาก CSV export URL แบบ public ก่อน ยังไม่ต้องมีระบบล็อกอิน
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={loadSheetData}
          className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-slate-900 px-5 text-sm font-black text-white shadow-soft transition hover:bg-sukrutai-purple"
        >
          <RefreshCcw size={17} />
          รีเฟรช
        </button>
      </div>

      {isLoading ? (
        <div className="mt-5 grid gap-4 md:grid-cols-3">
          {[1, 2, 3].map((item) => (
            <div key={item} className="h-24 animate-pulse rounded-[20px] bg-slate-100" />
          ))}
        </div>
      ) : null}

      {!isLoading && error ? (
        <div className="mt-5 flex flex-col gap-4 rounded-[24px] border border-sukrutai-pink/20 bg-sukrutai-pink/10 p-5 lg:flex-row lg:items-center">
          <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-white text-sukrutai-pink">
            <AlertCircle size={23} />
          </span>
          <div className="flex-1">
            <h3 className="text-lg font-black text-slate-900">ยังไม่ได้เชื่อม Google Sheets</h3>
            <p className="mt-1 text-sm font-semibold leading-6 text-slate-600">{error}</p>
          </div>
          <p className="rounded-2xl bg-white/78 px-4 py-3 text-sm font-bold leading-6 text-slate-600 lg:max-w-md">
            วางลิงก์ใน .env.local ที่ GOOGLE_SHEETS_CSV_URL แล้วเปิดเซิร์ฟเวอร์ใหม่
          </p>
        </div>
      ) : null}

      {!isLoading && data ? (
        <div className="mt-5 grid gap-4 xl:grid-cols-[0.8fr_1.2fr]">
          <article className="rounded-[22px] bg-gradient-to-br from-sukrutai-pink to-sukrutai-purple p-5 text-white shadow-sm">
            <div className="flex items-center justify-between gap-4">
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-white/18">
                <UsersRound size={25} />
              </span>
              <span className="rounded-full bg-white/18 px-3 py-1.5 text-xs font-black">Live</span>
            </div>
            <p className="mt-6 text-sm font-black uppercase tracking-[0.16em] text-white/76">Total Students</p>
            <strong className="mt-1 block text-5xl font-black">{data.totalStudents.toLocaleString("th-TH")}</strong>
            <p className="mt-2 text-sm font-semibold text-white/82">รวมจาก {data.totalRows.toLocaleString("th-TH")} แถวข้อมูล</p>
          </article>

          <article className="rounded-[22px] border border-slate-200 bg-slate-50 p-5">
            <div className="mb-4 flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
              <h3 className="text-xl font-black text-slate-900">สรุปตามระดับชั้น</h3>
              <p className="text-xs font-black text-slate-400">คอลัมน์จำนวน: {data.columns.count ?? "นับจากแถว"}</p>
            </div>
            <div className="space-y-3">
              {data.byLevel.slice(0, 8).map((level) => {
                const width = data.totalStudents > 0 ? Math.max(8, (level.value / data.totalStudents) * 100) : 8;

                return (
                  <div key={level.name}>
                    <div className="mb-1.5 flex items-center justify-between gap-4">
                      <span className="text-sm font-black text-slate-700">{level.name}</span>
                      <span className="text-sm font-black text-sukrutai-purple">{level.value.toLocaleString("th-TH")} คน</span>
                    </div>
                    <div className="h-2.5 overflow-hidden rounded-full bg-slate-100">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-sukrutai-blue via-sukrutai-purple to-sukrutai-pink"
                        style={{ width: `${width}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </article>
        </div>
      ) : null}
    </section>
  );
}
