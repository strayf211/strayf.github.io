export default function Hero() {
  return (
    <section className="relative pt-40 pb-24 px-6">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col items-center text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 backdrop-blur-sm mb-8">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            <span className="text-xs text-white/70">Принимаем проекты на Q2 2026</span>
          </div>

          <h1 className="max-w-5xl text-5xl md:text-7xl lg:text-8xl font-semibold tracking-tight leading-[1.05]">
            Создаём цифровые продукты,{" "}
            <span className="bg-gradient-to-r from-violet-400 via-fuchsia-400 to-pink-400 bg-clip-text text-transparent">
              которые работают
            </span>
          </h1>

          <p className="mt-8 max-w-2xl text-lg md:text-xl text-white/60 leading-relaxed">
            Студия дизайна и разработки полного цикла. От первой идеи до запуска — превращаем сложные задачи в простые и красивые решения.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row items-center gap-4">
            <a
              href="#contact"
              className="group relative px-6 py-3.5 rounded-xl bg-white text-black font-medium overflow-hidden"
            >
              <span className="relative z-10 flex items-center gap-2">
                Обсудить проект
                <svg className="h-4 w-4 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                  <path d="M5 12h14M13 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
            </a>
            <a
              href="#projects"
              className="px-6 py-3.5 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition font-medium"
            >
              Посмотреть работы
            </a>
          </div>

          {/* Logos */}
          <div className="mt-24 w-full">
            <p className="text-xs uppercase tracking-widest text-white/40 mb-8">Нам доверяют</p>
            <div className="flex flex-wrap justify-center items-center gap-x-12 gap-y-6 opacity-60">
              {["Linear", "Vercel", "Figma", "Notion", "Stripe", "Framer"].map((name) => (
                <span key={name} className="text-xl md:text-2xl font-semibold text-white/50 hover:text-white transition">
                  {name}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
