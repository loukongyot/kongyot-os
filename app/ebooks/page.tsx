import { BookMarked, LibraryBig, Star } from "lucide-react";
import { DashboardCard } from "@/components/DashboardCard";
import { PageHeader } from "@/components/PageHeader";
import { ResourceList } from "@/components/ResourceList";

const items = [
  { title: "นิทานภาพสำหรับเด็กเล็ก", description: "หนังสือภาพอ่านง่าย เหมาะสำหรับอนุบาลและชั้นประถมต้น", label: "Story" },
  { title: "หนังสือฝึกอ่านภาษาไทย", description: "E-Book เสริมทักษะการอ่าน การสะกดคำ และคำพื้นฐาน", label: "Thai Reading" },
  { title: "แบบฝึกภาษาอังกฤษ", description: "หนังสือคำศัพท์ บทสนทนา และกิจกรรมภาษาอังกฤษ", label: "English" },
  { title: "คู่มือผู้ปกครอง", description: "เอกสารแนะนำการดูแลเด็ก การเรียนรู้ และการสื่อสารกับโรงเรียน", label: "Parents" }
];

export default function EbooksPage() {
  return (
    <>
      <PageHeader
        eyebrow="E-Books"
        title="ห้องสมุด E-Book"
        description="ชั้นหนังสือดิจิทัลสำหรับนักเรียน ครู และผู้ปกครอง เพื่อส่งเสริมการอ่านอย่างต่อเนื่อง"
      />
      <section className="mb-7 grid gap-5 md:grid-cols-3">
        <DashboardCard title="นิทาน" description="หนังสือภาพและเรื่องสั้นสำหรับเด็ก" icon={BookMarked} tone="pink" />
        <DashboardCard title="คลังอ่าน" description="หนังสือเสริมทักษะภาษาไทยและอังกฤษ" icon={LibraryBig} tone="blue" />
        <DashboardCard title="แนะนำ" description="รายการหนังสือเด่นประจำเดือน" icon={Star} tone="brown" />
      </section>
      <ResourceList items={items} category="ebooks" />
    </>
  );
}

