const projects = [
  {
    title: "Lumio Banking",
    category: "Финтех · Мобильное приложение",
    year: "2025",
    gradient: "from-violet-600 via-indigo-600 to-blue-600",
    tag: "Новое",
  },
  {
    title: "Orbit Analytics",
    category: "SaaS · Веб-платформа",
    year: "2025",
    gradient: "from-emerald-500 via-teal-500 to-cyan-500",
  },
  {
    title: "Studio Form",
    category: "Бренд · Айдентика",
    year: "2024",
    gradient: "from-orange-500 via-pink-500 to-rose-500",
  },
  {
    title: "Helix Health",
    category: "Healthtech · Продукт",
    year: "2024",
    gradient: "from-fuchsia-500 via-purple-500 to-indigo-500",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="px-6 py-32">
      <div className="mx-auto max-w-7xl">
        <div className="flex items-end justify-between mb-16 flex-wrap gap-6">
          <div className="max-w-2xl">
            <p className="text-sm text-violet-400 font-medium mb-4 uppercase tracking-widest">Избранные работы</p>
            <h2 className="text-4xl md:text-6xl font-semibold tracking-tight">
              Проекты, которыми{" "}
              <span className="italic font-light text-white/70">гордимся</span>
            </h2>
          </div>
          <a href="#" className="px-5 py-2.5 text-sm rounded-lg bg-white/5 border border-white/10 hover:bg-white/10 transition">
            Все проекты →
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {projects.map((p, i) => (
            <a
              key={p.title}
              href="#"
              className={`group relative aspect-[4/3] rounded-3xl overflow-hidden border border-white/10 ${
                i === 0 ? "md:col-span-2 md:aspect-[21/9]" : ""
              }`}
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${p.gradient}`} />
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.3),transparent_50%)]" />
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(0,0,0,0.4),transparent_60%)]" />

              {/* Floating shapes */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 transition-transform duration-700 group-hover:scale-110">
                <div className="h-32 w-32 md:h-48 md:w-48 rounded-3xl bg-white/20 backdrop-blur-2xl border border-white/30 rotate-12 shadow-2xl" />
              </div>
              <div className="absolute top-12 right-12 h-20 w-20 rounded-2xl bg-white/10 backdrop-blur-xl border border-white/20 -rotate-12 transition-transform duration-700 group-hover:rotate-12" />

              {/* Tag */}
              {p.tag && (
                <div className="absolute top-6 left-6 px-3 py-1 rounded-full bg-white/90 text-black text-xs font-medium">
                  {p.tag}
                </div>
              )}

              {/* Content */}
              <div className="absolute bottom-0 left-0 right-0 p-8 bg-gradient-to-t from-black/60 to-transparent">
                <div className="flex items-end justify-between">
                  <div>
                    <p className="text-xs text-white/70 mb-2">{p.category} · {p.year}</p>
                    <h3 className="text-2xl md:text-3xl font-semibold">{p.title}</h3>
                  </div>
                  <div className="h-12 w-12 rounded-full bg-white text-black flex items-center justify-center transition-transform group-hover:rotate-45">
                    <svg className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                      <path d="M7 17L17 7M7 7h10v10" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
