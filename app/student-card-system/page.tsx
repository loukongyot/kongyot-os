import { BadgeCheck, Camera, CreditCard } from "lucide-react";
import { DashboardCard } from "@/components/DashboardCard";
import { PageHeader } from "@/components/PageHeader";
import { ResourceList } from "@/components/ResourceList";

const items = [
  {
    title: "ฟอร์มบัตรรับนักเรียน",
    description: "Google Form สำหรับจัดเก็บข้อมูลรับนักเรียนใหม่",
    label: "Google Forms",
    href: "https://docs.google.com/forms/d/1530zbWxQiUkkViIS2YKDu5QXLg0GOGpThYUebeqXbp8/edit"
  },
  {
    title: "ฟอร์มรับข้อมูลเพิ่มเติม",
    description: "Google Form สำหรับข้อมูลเพิ่มเติมในกระบวนการรับนักเรียน",
    label: "Google Forms",
    href: "https://docs.google.com/forms/d/1S_M3gkYB_RVJAx_2XhwRyayfSM3xZW1KRKJ7nnhJPeM/edit"
  },
  { title: "ฐานข้อมูลบัตรรับนักเรียน", description: "จัดเก็บข้อมูลผู้สมัคร ชั้นเรียน และข้อมูลประกอบการรับนักเรียน", label: "Admission" },
  { title: "ตรวจสอบข้อมูลก่อนใช้งาน", description: "รายการเช็กความถูกต้องก่อนนำข้อมูลไปใช้ในงานรับนักเรียน", label: "Checklist" }
];

export default function StudentCardSystemPage() {
  return (
    <>
      <PageHeader
        eyebrow="Admission Card"
        title="ระบบบัตรรับนักเรียน"
        description="ศูนย์รวมฟอร์มและข้อมูลสำหรับงานรับนักเรียนใหม่ ส่วนระบบบัตรนักเรียนจริงจะแยกเป็นโปรเจกต่อไป"
      />
      <section className="mb-7 grid gap-5 md:grid-cols-3">
        <DashboardCard title="ข้อมูลครบถ้วน" description="เช็กข้อมูลที่จำเป็นสำหรับงานรับนักเรียน" icon={BadgeCheck} tone="blue" />
        <DashboardCard title="ไฟล์ประกอบ" description="จัดระเบียบรูปและเอกสารที่เกี่ยวข้อง" icon={Camera} tone="pink" />
        <DashboardCard title="บัตรรับนักเรียน" description="รวมฟอร์มและขั้นตอนตรวจสอบข้อมูล" icon={CreditCard} tone="purple" />
      </section>
      <ResourceList items={items} category="student-card-system" />
    </>
  );
}

