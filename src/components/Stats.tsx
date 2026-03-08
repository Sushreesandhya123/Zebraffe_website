const stats = [
  { value: "93%", label: "Projects Completed." },
  { value: "20M", label: "Reach Worldwide" },
  { value: "8.5X", label: "Faster Growth" },
  { value: "100+", label: "Awards Archived" },
];

export default function Stats() {
  return (
    <section className="bg-brand-light py-6 px-6 md:px-10 lg:px-16">
      <div className="max-w-7xl mx-auto">
        <div className="bg-brand-teal rounded-2xl px-8 py-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((s, i) => (
              <div key={s.label} className="text-center relative">
                {i > 0 && (
                  <div className="hidden md:block absolute left-0 top-1/2 -translate-y-1/2 h-12 w-px bg-white/30" />
                )}
                <div className="font-heading font-bold text-4xl md:text-5xl text-white mb-2">
                  {s.value}
                </div>
                <div className="text-white/80 text-sm">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}