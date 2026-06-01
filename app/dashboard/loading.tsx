export default function Loading() {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-3 p-4 md:p-6">
      {[...Array(6)].map((_, i) => (
        <div key={i} className="rounded-2xl bg-white/5 border border-white/5 p-5 h-40 animate-pulse" />
      ))}
    </div>
  );
}