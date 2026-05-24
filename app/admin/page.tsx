import { Database, ShieldCheck, SquarePen } from "lucide-react";
import { DashboardCard } from "@/components/DashboardCard";
import { PageHeader } from "@/components/PageHeader";
import { ResourceList } from "@/components/ResourceList";
import { ResourceManager } from "@/components/ResourceManager";

const items = [
  { title: "เพิ่มโครงการใหม่", description: "แก้ไขไฟล์ data/projects.ts เพื่อเพิ่มชื่อ รายละเอียด หมวดหมู่ และลิงก์", label: "Content" },
  { title: "จัดการเมนู", description: "แก้ไขรายการเมนูจาก data/navigation.ts เพื่อเพิ่มหรือลดหมวดหลัก", label: "Navigation" },
  { title: "ตั้งค่าลิงก์ภายใน", description: "เตรียมพื้นที่สำหรับผูก Google Forms Sheets หรือระบบภายในในอนาคต", label: "Links" },
  { title: "แนวทางสิทธิ์ผู้ใช้", description: "พื้นที่เตรียมต่อยอดระบบล็อกอินและสิทธิ์ผู้ดูแลในระยะต่อไป", label: "Future" }
];

export default function AdminPage() {
  return (
    <>
      <PageHeader
        eyebrow="Admin"
        title="ผู้ดูแลระบบ"
        description="พื้นที่สำหรับจัดการข้อมูลเริ่มต้นของฮับ ตอนนี้ใช้ข้อมูลภายในโปรเจกต์ก่อน และพร้อมต่อยอดระบบหลังบ้านในอนาคต"
      />
      <section className="mb-7 grid gap-5 md:grid-cols-3">
        <DashboardCard title="ข้อมูล" description="จัดการรายการโครงการและหมวดหมู่" icon={Database} tone="purple" />
        <DashboardCard title="แก้ไข" description="เพิ่มสื่อ ลิงก์ และคำอธิบาย" icon={SquarePen} tone="pink" />
        <DashboardCard title="สิทธิ์" description="เตรียมต่อยอดระบบผู้ใช้ในอนาคต" icon={ShieldCheck} tone="blue" />
      </section>
      <ResourceManager />
      <div className="mt-8">
        <ResourceList items={items} category="admin" />
      </div>
    </>
  );
}

