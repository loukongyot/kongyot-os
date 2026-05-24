import { ClipboardList, FileText, UserRoundCheck } from "lucide-react";
import { DashboardCard } from "@/components/DashboardCard";
import { PageHeader } from "@/components/PageHeader";
import { ResourceList } from "@/components/ResourceList";

const items = [
  { title: "แบบฟอร์มข้อมูลนักเรียน", description: "Google Forms สำหรับอัปเดตข้อมูลรายชั้นเรียน", label: "Google Forms" },
  { title: "ทะเบียนนักเรียนออนไลน์", description: "ลิงก์ Google Sheets สำหรับงานทะเบียนและครูประจำชั้น", label: "Google Sheets" },
  { title: "ระบบติดตามเอกสาร", description: "เช็กสถานะเอกสารสำคัญและไฟล์แนบจากผู้ปกครอง", label: "Internal" },
  { title: "รายชื่อนักเรียนรายห้อง", description: "รวบรวมรายชื่อ ห้องเรียน เลขประจำตัว และข้อมูลพื้นฐาน", label: "Database" }
];

export default function StudentSystemsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Student Systems"
        title="ระบบนักเรียน"
        description="รวมเครื่องมือสำหรับงานทะเบียน ครูประจำชั้น และการติดตามข้อมูลนักเรียนประจำวัน"
      />
      <section className="mb-7 grid gap-5 md:grid-cols-3">
        <DashboardCard title="ทะเบียน" description="ข้อมูลนักเรียนและรายชื่อห้องเรียน" icon={UserRoundCheck} tone="blue" />
        <DashboardCard title="แบบฟอร์ม" description="ฟอร์มรับข้อมูลและเอกสารจากผู้ปกครอง" icon={FileText} tone="pink" />
        <DashboardCard title="ติดตามงาน" description="สถานะเอกสารและงานที่ต้องดำเนินการ" icon={ClipboardList} tone="purple" />
      </section>
      <ResourceList items={items} category="student-systems" />
    </>
  );
}

