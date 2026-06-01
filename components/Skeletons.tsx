export function CoursesLoadingSkeleton() {
  return (
    <>
      {[...Array(4)].map((_, i) => (
        <div key={i} className="rounded-2xl border border-white/5 p-5 flex flex-col gap-4 animate-pulse" style={{ background: "#0f0f12" }}>
          <div className="w-9 h-9 rounded-xl" style={{ background: "rgba(255,255,255,0.05)" }} />
          <div className="flex-1 space-y-2">
            <div className="h-3 rounded-full w-3/4" style={{ background: "rgba(255,255,255,0.05)" }} />
            <div className="h-2 rounded-full w-1/2" style={{ background: "rgba(255,255,255,0.05)" }} />
          </div>
          <div className="h-1.5 rounded-full w-full" style={{ background: "rgba(255,255,255,0.05)" }} />
        </div>
      ))}
    </>
  );
}