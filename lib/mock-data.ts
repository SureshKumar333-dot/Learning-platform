import { Course } from "@/types";

export const mockCourses: Course[] = [
  { id: "1", title: "Advanced React Patterns", progress: 75, icon_name: "Code2", created_at: new Date().toISOString() },
  { id: "2", title: "System Design Fundamentals", progress: 42, icon_name: "Network", created_at: new Date().toISOString() },
  { id: "3", title: "TypeScript Mastery", progress: 88, icon_name: "FileCode", created_at: new Date().toISOString() },
  { id: "4", title: "UI Motion Design", progress: 30, icon_name: "Sparkles", created_at: new Date().toISOString() },
];

export const mockUser = { name: "Alex Chen", streak: 14 };