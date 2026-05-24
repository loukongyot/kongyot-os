import { dashboardStats, pageContent } from "./kongyot";

export const quickStats = dashboardStats;

export const hubSections = Object.entries(pageContent).slice(0, 4).map(([href, section]) => ({
  title: section.title,
  description: section.description,
  href,
  accent: "bg-kongyot-blue"
}));
