export type StudentWorkStatus = "draft" | "submitted" | "reviewing" | "checked" | "archived";

export type StudentWork = {
  id: string;
  studentName: string;
  classLevel: string;
  room: string;
  projectTitle: string;
  prompt: string;
  imageUrl: string;
  status: StudentWorkStatus;
  teacherComment: string;
  createdAt: string;
  updatedAt: string;
};

export const studentWorkStorageKey = "kongyot-os-student-work";
export const studentWorkUpdatedEvent = "kongyot-os-student-work-updated";

export const gradeLevels = ["ป.1", "ป.2", "ป.3", "ป.4", "ป.5", "ป.6"];

export const promptBlocks = {
  characters: ["เด็กนักเรียนไทย", "ครูใจดี", "หุ่นยนต์ผู้ช่วย", "แมวนักอ่าน", "นักสำรวจตัวน้อย"],
  activities: ["อ่านนิทาน", "ปลูกต้นไม้", "เรียนคอมพิวเตอร์", "ช่วยเพื่อน", "สร้างงานศิลปะ"],
  places: ["ห้องเรียนอนาคต", "ห้องสมุดโรงเรียน", "สวนในโรงเรียน", "ห้องคอมพิวเตอร์", "โลกจินตนาการ"],
  emotions: ["สดใส", "ตั้งใจ", "สนุกสนาน", "อบอุ่น", "ภูมิใจ"],
  weather: ["แสงเช้านุ่ม ๆ", "ท้องฟ้าสีสด", "ฝนโปรยเบา ๆ", "แสงดาวแฟนตาซี"],
  colors: ["ชมพูฟ้า", "พาสเทล", "นีออนอนาคต", "โทนอุ่น", "สีสดสำหรับเด็ก"],
  artStyles: ["Sukrutai Korean Storybook", "Cute Chibi World", "Pixar Adventure", "Watercolor Dream", "Future AI World"]
};

export const schoolArtStyles = [
  {
    title: "Sukrutai Korean Storybook",
    description: "ภาพนิทานเกาหลีพรีเมียม โทนอุ่น น่ารัก เหมาะกับงานเด็กประถม"
  },
  {
    title: "Cute Chibi World",
    description: "ตัวละครหัวโต สีสด ใบหน้าน่ารัก เห็นแล้วเข้าใจง่าย"
  },
  {
    title: "Pixar Adventure",
    description: "บรรยากาศผจญภัยสามมิติ แสงสวย รายละเอียดชัด"
  },
  {
    title: "Watercolor Dream",
    description: "สีน้ำนุ่ม ฝัน ๆ ใช้กับนิทาน ใบงาน และภาพประกอบ"
  },
  {
    title: "Future AI World",
    description: "เมืองอนาคต หุ่นยนต์ แสงนีออน เหมาะกับบทเรียน AI"
  }
];

export function getStudentWorks(): StudentWork[] {
  if (typeof window === "undefined") return defaultStudentWorks();

  try {
    const rawValue = window.localStorage.getItem(studentWorkStorageKey);
    if (!rawValue) {
      const defaults = defaultStudentWorks();
      saveStudentWorks(defaults);
      return defaults;
    }

    return JSON.parse(rawValue) as StudentWork[];
  } catch {
    return defaultStudentWorks();
  }
}

export function saveStudentWorks(works: StudentWork[]) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(studentWorkStorageKey, JSON.stringify(works));
  window.dispatchEvent(new Event(studentWorkUpdatedEvent));
}

export function addStudentWork(work: Omit<StudentWork, "id" | "createdAt" | "updatedAt">) {
  const now = new Date().toISOString();
  const nextWork: StudentWork = {
    id: `work-${Date.now()}`,
    createdAt: now,
    updatedAt: now,
    ...work
  };
  const nextWorks = [nextWork, ...getStudentWorks()];
  saveStudentWorks(nextWorks);
  return nextWorks;
}

export function updateStudentWork(workId: string, updates: Partial<StudentWork>) {
  const nextWorks = getStudentWorks().map((work) =>
    work.id === workId ? { ...work, ...updates, updatedAt: new Date().toISOString() } : work
  );
  saveStudentWorks(nextWorks);
  return nextWorks;
}

export function buildStudentPrompt(parts: Record<string, string>) {
  return [
    "Create a child-friendly AI cartoon illustration.",
    `Character: ${parts.character || "เด็กนักเรียนไทย"}.`,
    `Activity: ${parts.activity || "เรียนรู้อย่างสนุก"}.`,
    `Place: ${parts.place || "ห้องเรียนอนาคต"}.`,
    `Emotion: ${parts.emotion || "สดใส"}.`,
    `Weather and light: ${parts.weather || "แสงนุ่ม"}.`,
    `Color palette: ${parts.color || "ชมพูฟ้า"}.`,
    `Art style: ${parts.artStyle || "Sukrutai Korean Storybook"}.`,
    "Safe for school, wholesome, colorful, premium educational visual."
  ].join(" ");
}

function defaultStudentWorks(): StudentWork[] {
  const now = new Date().toISOString();
  return [
    {
      id: "sample-storybook-p3",
      studentName: "ตัวอย่างนักเรียน",
      classLevel: "ป.3",
      room: "1",
      projectTitle: "นิทานเรื่อง ความฝันของฉัน",
      prompt: "เด็กนักเรียนไทยอ่านนิทานในห้องเรียนอนาคต โทนชมพูฟ้า สไตล์ Sukrutai Korean Storybook",
      imageUrl: "",
      status: "draft",
      teacherComment: "เพิ่มฉากและอารมณ์ของตัวละครอีกนิด",
      createdAt: now,
      updatedAt: now
    },
    {
      id: "sample-ai-class",
      studentName: "ตัวอย่างห้องเรียน",
      classLevel: "ป.4",
      room: "2",
      projectTitle: "หุ่นยนต์ผู้ช่วยในห้องคอม",
      prompt: "หุ่นยนต์ผู้ช่วยกับเด็กนักเรียนในห้องคอมพิวเตอร์ สไตล์ Future AI World",
      imageUrl: "",
      status: "submitted",
      teacherComment: "",
      createdAt: now,
      updatedAt: now
    }
  ];
}
