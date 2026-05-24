import { ExternalLink, FileCheck2, Link2 } from "lucide-react";
import { DashboardCard } from "@/components/DashboardCard";
import { PageHeader } from "@/components/PageHeader";
import { ResourceList } from "@/components/ResourceList";

const items = [
  {
    title: "Google Drive โรงเรียน",
    description: "โฟลเดอร์กลางสำหรับเอกสารและสื่อการเรียนรู้",
    label: "Drive",
    href: "https://drive.google.com/drive/folders/1R4TNR7krpW2zGDWuK2inNyAzXldpFbFb"
  },
  { title: "Google Forms กลาง", description: "รวมแบบฟอร์มที่ใช้บ่อยสำหรับครูและผู้ปกครอง", label: "Forms" },
  { title: "ระบบเอกสารภายใน", description: "ลิงก์เอกสาร คำสั่ง และไฟล์งานฝ่ายต่าง ๆ", label: "Internal" },
  { title: "เว็บไซต์และโซเชียลโรงเรียน", description: "ลิงก์เว็บไซต์ Facebook YouTube และช่องทางประชาสัมพันธ์", label: "Public" }
];

export default function ImportantLinksPage() {
  return (
    <>
      <PageHeader
        eyebrow="Important Links"
        title="ลิงก์สำคัญ"
        description="รวมลิงก์ที่ครูและบุคลากรใช้บ่อย ทั้ง Google Drive แบบฟอร์ม ระบบภายใน และช่องทางสื่อสาร"
      />
      <section className="mb-7 grid gap-5 md:grid-cols-3">
        <DashboardCard title="ลิงก์หลัก" description="ทางลัดไปยังระบบที่ใช้ประจำ" icon={Link2} tone="blue" />
        <DashboardCard title="ฟอร์ม" description="แบบฟอร์มสำคัญของโรงเรียน" icon={FileCheck2} tone="pink" />
        <DashboardCard title="ภายนอก" description="เว็บไซต์และช่องทางสาธารณะ" icon={ExternalLink} tone="purple" />
      </section>
      <ResourceList items={items} category="important-links" />
    </>
  );
}

