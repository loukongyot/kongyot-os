export type AICommand = {
  id: string;
  content: string;
  kind: "idea" | "task" | "prompt";
  createdAt: string;
};

export type AIPrompt = {
  id: string;
  title: string;
  category: string;
  content: string;
  tags: string[];
  favorite: boolean;
  createdAt: string;
  updatedAt: string;
};

export const aiCommandsStorageKey = "kongyot-os-ai-commands";
export const aiPromptsStorageKey = "kongyot-os-ai-prompts";
export const aiCommandsUpdatedEvent = "kongyot-os-ai-commands-updated";
export const aiPromptsUpdatedEvent = "kongyot-os-ai-prompts-updated";

export const promptCategories = [
  "AI Art",
  "Education",
  "Media Design",
  "Google Workspace",
  "Lesson Plan",
  "Coding",
  "Canva"
];

export function saveCommand(content: string, kind: AICommand["kind"] = "idea") {
  if (typeof window === "undefined") return [];
  const trimmedContent = content.trim();
  if (!trimmedContent) return getCommands();

  const command: AICommand = {
    id: `command-${Date.now()}`,
    content: trimmedContent,
    kind,
    createdAt: new Date().toISOString()
  };
  const nextCommands = [command, ...getCommands()].slice(0, 50);
  window.localStorage.setItem(aiCommandsStorageKey, JSON.stringify(nextCommands));
  window.dispatchEvent(new Event(aiCommandsUpdatedEvent));
  return nextCommands;
}

export function getCommands(): AICommand[] {
  if (typeof window === "undefined") return [];

  try {
    const rawValue = window.localStorage.getItem(aiCommandsStorageKey);
    return rawValue ? normalizeCommands(JSON.parse(rawValue)) : [];
  } catch {
    return [];
  }
}

export function deleteCommand(commandId: string) {
  if (typeof window === "undefined") return [];
  const nextCommands = getCommands().filter((command) => command.id !== commandId);
  window.localStorage.setItem(aiCommandsStorageKey, JSON.stringify(nextCommands));
  window.dispatchEvent(new Event(aiCommandsUpdatedEvent));
  return nextCommands;
}

export function savePrompt(prompt: Omit<AIPrompt, "id" | "createdAt" | "updatedAt">) {
  if (typeof window === "undefined") return [];
  const now = new Date().toISOString();
  const nextPrompt: AIPrompt = {
    id: `prompt-${Date.now()}`,
    createdAt: now,
    updatedAt: now,
    ...prompt,
    tags: prompt.tags.map((tag) => tag.trim()).filter(Boolean)
  };
  const nextPrompts = [nextPrompt, ...getPrompts()];
  window.localStorage.setItem(aiPromptsStorageKey, JSON.stringify(nextPrompts));
  window.dispatchEvent(new Event(aiPromptsUpdatedEvent));
  return nextPrompts;
}

export function getPrompts(): AIPrompt[] {
  if (typeof window === "undefined") return defaultPrompts();

  try {
    const rawValue = window.localStorage.getItem(aiPromptsStorageKey);
    if (!rawValue) {
      const prompts = defaultPrompts();
      window.localStorage.setItem(aiPromptsStorageKey, JSON.stringify(prompts));
      return prompts;
    }
    return normalizePrompts(JSON.parse(rawValue));
  } catch {
    return defaultPrompts();
  }
}

export function updatePrompt(promptId: string, updates: Partial<AIPrompt>) {
  if (typeof window === "undefined") return [];
  const nextPrompts = getPrompts().map((prompt) =>
    prompt.id === promptId
      ? normalizePrompt({ ...prompt, ...updates, id: prompt.id, updatedAt: new Date().toISOString() })
      : prompt
  );
  window.localStorage.setItem(aiPromptsStorageKey, JSON.stringify(nextPrompts));
  window.dispatchEvent(new Event(aiPromptsUpdatedEvent));
  return nextPrompts;
}

export function deletePrompt(promptId: string) {
  if (typeof window === "undefined") return [];
  const nextPrompts = getPrompts().filter((prompt) => prompt.id !== promptId);
  window.localStorage.setItem(aiPromptsStorageKey, JSON.stringify(nextPrompts));
  window.dispatchEvent(new Event(aiPromptsUpdatedEvent));
  return nextPrompts;
}

function normalizeCommands(value: unknown): AICommand[] {
  if (!Array.isArray(value)) return [];
  return value.map((item) => {
    const command = item as Partial<AICommand>;
    const normalizedCommand: AICommand = {
      id: String(command.id || `command-${Date.now()}`),
      content: String(command.content || ""),
      kind: command.kind === "task" || command.kind === "prompt" ? command.kind : "idea",
      createdAt: String(command.createdAt || new Date().toISOString())
    };
    return normalizedCommand;
  }).filter((command) => command.content.trim());
}

function normalizePrompts(value: unknown): AIPrompt[] {
  if (!Array.isArray(value)) return defaultPrompts();
  return value.map((item) => normalizePrompt(item));
}

function normalizePrompt(value: unknown): AIPrompt {
  const prompt = value as Partial<AIPrompt>;
  const now = new Date().toISOString();
  return {
    id: String(prompt.id || `prompt-${Date.now()}`),
    title: String(prompt.title || "Prompt ใหม่"),
    category: promptCategories.includes(String(prompt.category)) ? String(prompt.category) : "AI Art",
    content: String(prompt.content || ""),
    tags: Array.isArray(prompt.tags) ? prompt.tags.map(String).map((tag) => tag.trim()).filter(Boolean) : [],
    favorite: Boolean(prompt.favorite),
    createdAt: String(prompt.createdAt || now),
    updatedAt: String(prompt.updatedAt || now)
  };
}

function defaultPrompts(): AIPrompt[] {
  const now = new Date().toISOString();
  return [
    {
      id: "prompt-ai-art-storybook",
      title: "ภาพนิทาน AI โทนอ่อนโยน",
      category: "AI Art",
      content: "Create a premium Korean storybook style illustration with soft lighting, warm colors, expressive characters, and a clean educational mood.",
      tags: ["storybook", "illustration", "soft light"],
      favorite: true,
      createdAt: now,
      updatedAt: now
    },
    {
      id: "prompt-canva-poster",
      title: "ออกแบบโปสเตอร์ Canva",
      category: "Canva",
      content: "ช่วยวางโครงโปสเตอร์ Canva สำหรับหัวข้อ [หัวข้อ] โดยมี headline, key message, icon idea, color palette และ layout ที่อ่านง่าย",
      tags: ["canva", "poster", "media"],
      favorite: false,
      createdAt: now,
      updatedAt: now
    },
    {
      id: "prompt-workspace-automation",
      title: "ออกแบบ Workflow Google Workspace",
      category: "Google Workspace",
      content: "ช่วยออกแบบ workflow จาก Google Forms ไปยัง Sheets และ Drive สำหรับงาน [งาน] พร้อมขั้นตอน ข้อมูลที่ต้องเก็บ และจุดที่ควรอัตโนมัติ",
      tags: ["forms", "sheets", "workflow"],
      favorite: true,
      createdAt: now,
      updatedAt: now
    },
    {
      id: "prompt-coding-helper",
      title: "อธิบายโค้ดให้อ่านง่าย",
      category: "Coding",
      content: "ช่วยอธิบายโค้ดนี้แบบเป็นขั้นตอน ระบุหน้าที่ของแต่ละส่วน จุดเสี่ยง และวิธีปรับให้ดูแลง่ายขึ้น",
      tags: ["coding", "review", "explain"],
      favorite: false,
      createdAt: now,
      updatedAt: now
    }
  ];
}
