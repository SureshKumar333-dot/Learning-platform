import { Suspense } from "react";
import { Sidebar, BottomNav } from "@/components/Sidebar";
import { HeroTile } from "@/components/HeroTile";
import { ActivityTile } from "@/components/ActivityTile";
import { StatsTile } from "@/components/StatsTile";
import { CourseGrid } from "@/components/CourseGrid";
import { BentoGrid, BentoItem } from "@/components/BentoGrid";
import { CoursesLoadingSkeleton } from "@/components/Skeletons";
import { getCourses } from "@/lib/courses";
import { mockUser } from "@/lib/mock-data";

export default async function DashboardPage() {
  let courses: Awaited<ReturnType<typeof getCourses>> = [];
  try { courses = await getCourses(); } catch { courses = []; }

  const avgProgress = courses.length > 0
    ? Math.round(courses.reduce((a, c) => a + c.progress, 0) / courses.length)
    : 0;

  return (
    <div className="flex h-screen overflow-hidden" style={{ background: "#080809" }}>
      <Sidebar />
      <main className="flex-1 overflow-y-auto pb-20 md:pb-6">
        <header className="sticky top-0 z-40 flex items-center justify-between px-4 md:px-6 py-4 border-b"
          style={{ background: "rgba(8,8,9,0.8)", backdropFilter: "blur(12px)", borderColor: "rgba(255,255,255,0.05)" }}>
          <div>
            <h2 className="text-white font-semibold text-sm">Dashboard</h2>
            <p className="text-xs" style={{ color: "rgba(255,255,255,0.3)" }}>
              {new Date().toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" })}
            </p>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-xs" style={{ color: "rgba(255,255,255,0.3)" }}>Live</span>
          </div>
        </header>

        <section className="p-4 md:p-6 space-y-3">
          <BentoGrid>
            <BentoItem className="col-span-2">
              <HeroTile name={mockUser.name} streak={mockUser.streak} />
            </BentoItem>
            <BentoItem className="col-span-2 md:col-span-1">
              <StatsTile totalCourses={courses.length} avgProgress={avgProgress} />
            </BentoItem>
            <Suspense fallback={<CoursesLoadingSkeleton />}>
              <CourseGrid />
            </Suspense>
            <BentoItem className="col-span-2 xl:col-span-2">
              <ActivityTile />
            </BentoItem>
          </BentoGrid>
        </section>
      </main>
      <BottomNav />
    </div>
  );
}