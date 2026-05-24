import { ChartBarBig, FileSpreadsheet, Presentation } from "lucide-react";
import { DashboardCard } from "@/components/DashboardCard";
import { PageHeader } from "@/components/PageHeader";
import { ResourceList } from "@/components/ResourceList";

const items = [
  { title: "แดชบอร์ดจำนวนนักเรียน", description: "สรุปนักเรียนตามระดับชั้น ห้องเรียน และสถานะข้อมูล", label: "Dashboard" },
  {
    title: "Google Sheet รายงานชุดที่ 1",
    description: "ตารางข้อมูลสำหรับติดตามหรือสรุปรายงานของโรงเรียน",
    label: "Google Sheets",
    href: "https://docs.google.com/spreadsheets/d/13MPHFSUYFNHy7RDQGTAMWfeyHW9tRcx5mSLoRXJB04Y/edit?resourcekey=&gid=896142259#gid=896142259"
  },
  {
    title: "Google Sheet รายงานชุดที่ 2",
    description: "ตารางข้อมูลสำหรับติดตามหรือสรุปรายงานของโรงเรียน",
    label: "Google Sheets",
    href: "https://docs.google.com/spreadsheets/d/1FpHIIiCyl9ueB08Ko2qHNyTrk_NNMKNk9MQIgzPBhak/edit?gid=676585952#gid=676585952"
  },
  {
    title: "Google Sheet รายงานชุดที่ 3",
    description: "ตารางข้อมูลสำหรับติดตามหรือสรุปรายงานของโรงเรียน",
    label: "Google Sheets",
    href: "https://docs.google.com/spreadsheets/d/1zXttTfK6419kUML0vxZ2cRnbIRIVkn2xt8q9s5EcaTg/edit?gid=1411515635#gid=1411515635"
  },
  { title: "ไฟล์นำเสนอผู้บริหาร", description: "รวมสไลด์และรายงานสำหรับประชุมภายใน", label: "Presentation" }
];

export default function DashboardsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Dashboards"
        title="แดชบอร์ดและรายงาน"
        description="จุดรวมข้อมูลสรุป Google Sheets รายงาน และไฟล์นำเสนอที่ใช้ในการบริหารงานโรงเรียน"
      />
      <section className="mb-7 grid gap-5 md:grid-cols-3">
        <DashboardCard title="ภาพรวม" description="ข้อมูลสำคัญสำหรับผู้บริหาร" icon={ChartBarBig} tone="purple" />
        <DashboardCard title="Sheets" description="ไฟล์ตารางติดตามงานและสถิติ" icon={FileSpreadsheet} tone="blue" />
        <DashboardCard title="รายงาน" description="ไฟล์นำเสนอและรายงานประจำเดือน" icon={Presentation} tone="pink" />
      </section>
      <ResourceList items={items} category="dashboards" />
    </>
  );
}

