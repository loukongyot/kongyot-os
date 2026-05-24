import { Clapperboard, ImagePlus, Megaphone } from "lucide-react";
import { DashboardCard } from "@/components/DashboardCard";
import { PageHeader } from "@/components/PageHeader";
import { ResourceList } from "@/components/ResourceList";

const items = [
  { title: "ภาพกิจกรรมโรงเรียน", description: "รวมอัลบั้มกิจกรรม วันสำคัญ และผลงานนักเรียน", label: "Gallery" },
  { title: "ข่าวประชาสัมพันธ์", description: "ไฟล์ข่าว รูปภาพ และข้อความสำหรับช่องทางออนไลน์ของโรงเรียน", label: "News" },
  { title: "คลิปวิดีโอ", description: "รวมคลิปกิจกรรม แนะนำโรงเรียน และสื่อสั้นสำหรับโซเชียล", label: "Video" },
  { title: "เทมเพลตโพสต์", description: "Canva หรือไฟล์ออกแบบสำหรับประกาศและกิจกรรมต่าง ๆ", label: "Template" }
];

export default function PrMediaPage() {
  return (
    <>
      <PageHeader
        eyebrow="PR & Media"
        title="ประชาสัมพันธ์และสื่อโรงเรียน"
        description="พื้นที่เก็บภาพ ข่าว วิดีโอ และไฟล์ออกแบบสำหรับการสื่อสารกับผู้ปกครองและชุมชน"
      />
      <section className="mb-7 grid gap-5 md:grid-cols-3">
        <DashboardCard title="ข่าว" description="ประกาศและข้อความประชาสัมพันธ์" icon={Megaphone} tone="pink" />
        <DashboardCard title="ภาพ" description="อัลบั้มกิจกรรมและรูปพร้อมใช้งาน" icon={ImagePlus} tone="blue" />
        <DashboardCard title="วิดีโอ" description="คลิปกิจกรรมและสื่อออนไลน์" icon={Clapperboard} tone="purple" />
      </section>
      <ResourceList items={items} category="pr-media" />
    </>
  );
}

