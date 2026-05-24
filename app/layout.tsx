import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import { AppShell } from "@/components/AppShell";

export const metadata: Metadata = {
  title: "Kongyot OS | พื้นที่บัญชาการ AI สร้างสรรค์",
  description:
    "พื้นที่ทำงาน AI ส่วนตัวสำหรับพรอมต์ งานสร้างสรรค์ เทคโนโลยีการศึกษา งานวิจัย AI ผลิตภาพ และเวิร์กโฟลว์ Google Workspace"
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="th">
      <body>
        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
}
