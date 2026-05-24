export const educationNews = [
  {
    title: "AI ช่วยครูออกแบบใบงานรายบุคคล",
    category: "AI in Education",
    summary: "แนวคิดการใช้ AI ช่วยแตกโจทย์ ใบงาน และแบบฝึกที่เหมาะกับระดับผู้เรียนแต่ละกลุ่ม",
    tag: "Thai classroom"
  },
  {
    title: "ห้องเรียนสมัยใหม่แบบเกาหลีพรีเมียม",
    category: "Modern Classroom",
    summary: "แรงบันดาลใจด้านภาพ สี พื้นที่เรียน และสื่อที่ทำให้เด็กอยากมีส่วนร่วมมากขึ้น",
    tag: "Inspiration"
  },
  {
    title: "Canva + Google Workspace สำหรับครูยุคใหม่",
    category: "EdTech",
    summary: "จัด workflow จาก Forms, Sheets, Drive ไปสู่สื่อภาพและรายงานที่พร้อมใช้",
    tag: "Productivity"
  },
  {
    title: "การสอน Coding แบบเล่าเรื่อง",
    category: "Computer Teaching",
    summary: "ใช้ตัวละคร ภารกิจ และภาพประกอบเพื่อทำให้ HTML/CSS และ Apps Script เข้าใจง่ายขึ้น",
    tag: "Coding"
  }
];

export const teachingMedia = [
  { title: "ใบงานคอมพิวเตอร์พื้นฐาน", subject: "Computer", type: "PDF", href: "/teaching-materials", category: "PDF" },
  { title: "เทมเพลตโปสเตอร์ห้องเรียน", subject: "Design", type: "Canva", href: "https://www.canva.com/templates/", category: "Canva" },
  { title: "คลัง Drive สื่อการสอน", subject: "All Subjects", type: "Google Drive", href: "https://drive.google.com/", category: "Drive" },
  { title: "สไลด์กิจกรรม AI สำหรับเด็ก", subject: "AI", type: "Slides", href: "/prompt-library", category: "Presentation" },
  { title: "ชุดคำศัพท์คอมพิวเตอร์", subject: "Computer", type: "Vocabulary", href: "/teaching-center", category: "Worksheet" },
  { title: "นิทานภาพประกอบ AI", subject: "Reading", type: "Story", href: "/ebooks", category: "Storytelling" }
];

export const lessonDesignIdeas = [
  "เริ่มจากภาพปริศนา แล้วให้เด็กตั้งคำถามก่อนเรียน",
  "ใช้ prompt block ให้เด็กสร้างตัวละครประจำบทเรียน",
  "สรุปบทเรียนเป็น infographic 1 หน้า",
  "ใช้ Google Forms เป็น exit ticket หลังคาบ",
  "ให้เด็กอธิบายโค้ดด้วย storyboard 4 ช่อง",
  "ใช้ AI ช่วยสร้างตัวอย่างที่ต่างระดับความยาก"
];

export const teacherPromptCategories = [
  {
    category: "Worksheet",
    prompt: "ช่วยสร้างใบงานภาษาไทยสำหรับนักเรียนประถม เรื่อง [หัวข้อ] มีคำชี้แจง ตัวอย่าง 5 ข้อ และแบบฝึก 10 ข้อ พร้อมเฉลย"
  },
  {
    category: "Quiz",
    prompt: "ช่วยสร้างแบบทดสอบ 10 ข้อ เรื่อง [หัวข้อ] สำหรับนักเรียน [ระดับชั้น] มีตัวเลือก 4 ตัวเลือก เฉลย และคำอธิบายสั้น ๆ"
  },
  {
    category: "Rubric",
    prompt: "ช่วยสร้าง rubric ประเมินผลงานนักเรียน เรื่อง [งาน/โครงงาน] 4 ระดับ โดยใช้ภาษาที่ครูและเด็กเข้าใจง่าย"
  },
  {
    category: "Vocabulary",
    prompt: "ช่วยสร้างชุดคำศัพท์เรื่อง [หัวข้อ] มีคำศัพท์ ความหมาย ตัวอย่างประโยค และกิจกรรมทบทวน"
  },
  {
    category: "Storytelling",
    prompt: "ช่วยแต่งนิทานสั้นสำหรับเด็กประถม โดยสอดแทรกความรู้เรื่อง [หัวข้อ] มีตัวละคร บทเรียน และคำถามท้ายเรื่อง"
  },
  {
    category: "Classroom activity",
    prompt: "ช่วยออกแบบกิจกรรมในห้องเรียน 50 นาที เรื่อง [หัวข้อ] แบ่งเป็นนำเข้า กิจกรรมกลุ่ม สรุป และประเมินผล"
  },
  {
    category: "Infographic",
    prompt: "ช่วยสรุปเนื้อหาเรื่อง [หัวข้อ] เป็นโครง infographic มีหัวข้อหลัก ข้อความสั้น ไอคอน และโทนสีที่เหมาะกับเด็ก"
  }
];

export const computerTeachingResources = [
  { title: "HTML/CSS Starter Cards", description: "ชุดการ์ดตัวอย่าง tag, selector และ layout สำหรับเด็ก", badge: "HTML/CSS" },
  { title: "Apps Script Mini Workflow", description: "ตัวอย่างเชื่อม Forms → Sheets → Drive → PDF", badge: "Apps Script" },
  { title: "AI Tools Classroom", description: "ไอเดียใช้ AI อย่างปลอดภัยในห้องคอม", badge: "AI Tools" },
  { title: "Coding Mission Board", description: "ภารกิจเขียนโค้ดแบบเกม ช่วยให้เด็กทำทีละขั้น", badge: "Activity" }
];
