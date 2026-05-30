const services = [
  {
    title: "Продуктовый дизайн",
    desc: "UX/UI исследования, прототипы, дизайн-системы и интерфейсы, которые любят пользователи.",
    icon: (
      <path d="M3 3h7v7H3zM14 3h7v7h-7zM14 14h7v7h-7zM3 14h7v7H3z" />
    ),
    gradient: "from-violet-500 to-fuchsia-500",
  },
  {
    title: "Веб-разработка",
    desc: "Современные сайты и веб-приложения на React, Next.js и TypeScript с молниеносной скоростью.",
    icon: (
      <>
        <path d="M16 18l6-6-6-6" />
        <path d="M8 6l-6 6 6 6" />
      </>
    ),
    gradient: "from-blue-500 to-cyan-400",
  },
  {
    title: "Мобильные приложения",
    desc: "Нативные iOS/Android и кроссплатформенные приложения на React Native и Flutter.",
    icon: (
      <>
        <rect x="5" y="2" width="14" height="20" rx="2" />
        <path d="M12 18h.01" />
      </>
    ),
    gradient: "from-emerald-500 to-teal-400",
  },
  {
    title: "Брендинг",
    desc: "Логотипы, фирменный стиль, гайдлайны и айдентика, которая выделяет вас на рынке.",
    icon: (
      <>
        <circle cx="12" cy="12" r="10" />
        <path d="M2 12h20M12 2a15 15 0 0 1 0 20M12 2a15 15 0 0 0 0 20" />
      </>
    ),
    gradient: "from-orange-500 to-pink-500",
  },
  {
    title: "Motion & 3D",
    desc: "Анимации, моушн-дизайн и интерактивная 3D-графика для презентаций и продуктов.",
    icon: (
      <>
        <polygon points="12 2 2 7 12 12 22 7 12 2" />
        <polyline points="2 17 12 22 22 17" />
        <polyline points="2 12 12 17 22 12" />
      </>
    ),
    gradient: "from-yellow-400 to-orange-500",
  },
  {
    title: "Стратегия и консалтинг",
    desc: "Анализ рынка, продуктовая стратегия и roadmap, которые помогают расти быстрее.",
    icon: (
      <>
        <path d="M3 3v18h18" />
        <path d="M7 14l4-4 4 4 5-5" />
      </>
    ),
    gradient: "from-indigo-500 to-violet-500",
  },
];

export default function Services() {
  return (
    <section id="services" className="px-6 py-32">
      <div className="mx-auto max-w-7xl">
        <div className="max-w-2xl mb-16">
          <p className="text-sm text-violet-400 font-medium mb-4 uppercase tracking-widest">Услуги</p>
          <h2 className="text-4xl md:text-6xl font-semibold tracking-tight">
            Всё, что нужно вашему{" "}
            <span className="italic font-light text-white/70">продукту</span>
          </h2>
          <p className="mt-6 text-lg text-white/60">
            Команда из 24 специалистов — дизайнеры, инженеры, продакт-менеджеры и маркетологи под одной крышей.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {services.map((s) => (
            <div
              key={s.title}
              className="group relative p-8 rounded-2xl bg-white/[0.03] border border-white/10 hover:border-white/20 hover:bg-white/[0.05] transition overflow-hidden"
            >
              <div className={`absolute -top-20 -right-20 h-40 w-40 rounded-full bg-gradient-to-br ${s.gradient} opacity-0 group-hover:opacity-20 blur-3xl transition duration-500`} />
              <div className={`inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${s.gradient} mb-6`}>
                <svg className="h-6 w-6 text-white" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round">
                  {s.icon}
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-2">{s.title}</h3>
              <p className="text-white/60 text-sm leading-relaxed">{s.desc}</p>
              <div className="mt-6 flex items-center gap-2 text-sm text-white/40 group-hover:text-white transition">
                Подробнее
                <svg className="h-4 w-4 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                  <path d="M5 12h14M13 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
