export default function Footer() {
  const cols = [
    {
      title: "Студия",
      links: ["О нас", "Команда", "Карьера", "Блог"],
    },
    {
      title: "Услуги",
      links: ["Дизайн", "Разработка", "Брендинг", "Консалтинг"],
    },
    {
      title: "Контакты",
      links: ["hi@nebula.studio", "+7 (495) 123-45-67", "Москва, Дизайн-завод", "Telegram"],
    },
  ];

  return (
    <footer className="border-t border-white/5 px-6 py-16 mt-16">
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-10 mb-16">
          <div className="col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 to-fuchsia-500">
                <svg viewBox="0 0 24 24" className="h-5 w-5 text-white" fill="none" stroke="currentColor" strokeWidth={2.5}>
                  <circle cx="12" cy="12" r="3" />
                  <path d="M12 2a10 10 0 0 1 10 10" />
                </svg>
              </div>
              <span className="text-lg font-semibold">Nebula Studio</span>
            </div>
            <p className="text-sm text-white/50 max-w-xs leading-relaxed">
              Студия дизайна и разработки. Создаём цифровые продукты с 2018 года.
            </p>
            <div className="flex gap-3 mt-6">
              {["TG", "X", "Be", "Dr"].map((s) => (
                <a
                  key={s}
                  href="#"
                  className="h-9 w-9 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-xs text-white/60 hover:bg-white/10 hover:text-white transition"
                >
                  {s}
                </a>
              ))}
            </div>
          </div>

          {cols.map((c) => (
            <div key={c.title}>
              <h4 className="text-sm font-medium mb-4">{c.title}</h4>
              <ul className="space-y-3">
                {c.links.map((l) => (
                  <li key={l}>
                    <a href="#" className="text-sm text-white/50 hover:text-white transition">
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-white/40">© 2026 Nebula Studio. Все права защищены.</p>
          <div className="flex gap-6">
            <a href="#" className="text-xs text-white/40 hover:text-white transition">Политика конфиденциальности</a>
            <a href="#" className="text-xs text-white/40 hover:text-white transition">Условия</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
