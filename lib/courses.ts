import { Course } from "@/types";
import { mockCourses } from "./mock-data";

export async function getCourses(): Promise<Course[]> {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!supabaseUrl || !supabaseKey || supabaseUrl.includes("your-project")) {
    return mockCourses;
  }

  try {
    const { createServerClient } = await import("./supabase");
    const supabase = createServerClient();
    const { data, error } = await supabase.from("courses").select("*").order("created_at", { ascending: true });
    if (error) throw error;
    return (data as Course[]) || mockCourses;
  } catch {
    return mockCourses;
  }
}