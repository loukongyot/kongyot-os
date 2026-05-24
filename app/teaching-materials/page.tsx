import { Gamepad2, Images, MonitorPlay } from "lucide-react";
import { DashboardCard } from "@/components/DashboardCard";
import { PageHeader } from "@/components/PageHeader";
import { ResourceList } from "@/components/ResourceList";

const items = [
  { title: "ใบงานอนุบาล", description: "รวมใบงานพื้นฐาน สี รูปทรง ตัวเลข และกิจกรรมเสริมพัฒนาการ", label: "Kindergarten" },
  { title: "สไลด์ประถม", description: "ไฟล์นำเสนอสำหรับคณิตศาสตร์ ภาษาไทย ภาษาอังกฤษ และวิทยาศาสตร์", label: "Primary" },
  { title: "วิดีโอประกอบบทเรียน", description: "คลังคลิปสำหรับเปิดในชั้นเรียนหรือส่งให้ผู้ปกครอง", label: "Video" },
  { title: "เกมการเรียนรู้", description: "ลิงก์กิจกรรม Interactive สำหรับห้องเรียนดิจิทัล", label: "Interactive" }
];

export default function TeachingMaterialsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Teaching Materials"
        title="คลังสื่อการสอน"
        description="รวบรวมใบงาน สไลด์ วิดีโอ เกม และไฟล์ประกอบบทเรียนสำหรับครูอนุบาลและประถม"
      />
      <section className="mb-7 grid gap-5 md:grid-cols-3">
        <DashboardCard title="วิดีโอ" description="สื่อภาพและเสียงสำหรับชั้นเรียน" icon={MonitorPlay} tone="blue" />
        <DashboardCard title="ใบงาน" description="ไฟล์พร้อมพิมพ์และกิจกรรมฝึกทักษะ" icon={Images} tone="pink" />
        <DashboardCard title="เกม" description="กิจกรรม Interactive สำหรับเด็กเล็ก" icon={Gamepad2} tone="purple" />
      </section>
      <ResourceList items={items} category="teaching-materials" />
    </>
  );
}

