const testimonials = [
  {
    quote: "Команда Nebula превзошла наши ожидания. За 3 месяца мы запустили продукт, который сразу полюбили пользователи.",
    name: "Анна Соколова",
    role: "CEO, Lumio",
    initials: "АС",
    color: "from-violet-500 to-fuchsia-500",
  },
  {
    quote: "Уровень внимания к деталям просто космический. Каждый пиксель — на своём месте, каждая анимация — продуманна.",
    name: "Михаил Воронов",
    role: "Product Lead, Orbit",
    initials: "МВ",
    color: "from-emerald-500 to-teal-500",
  },
  {
    quote: "Работаем уже второй год подряд. Это не подрядчики, а настоящие партнёры, которые болеют за продукт.",
    name: "Екатерина Дьякова",
    role: "Founder, Helix Health",
    initials: "ЕД",
    color: "from-orange-500 to-pink-500",
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="px-6 py-32">
      <div className="mx-auto max-w-7xl">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="text-sm text-violet-400 font-medium mb-4 uppercase tracking-widest">Отзывы</p>
          <h2 className="text-4xl md:text-6xl font-semibold tracking-tight">
            Что говорят{" "}
            <span className="italic font-light text-white/70">клиенты</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t) => (
            <figure key={t.name} className="p-8 rounded-2xl bg-white/[0.03] border border-white/10 flex flex-col">
              <svg className="h-8 w-8 text-violet-400 mb-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h4v10h-10z" />
              </svg>
              <blockquote className="flex-1 text-white/80 leading-relaxed">"{t.quote}"</blockquote>
              <figcaption className="mt-8 flex items-center gap-3">
                <div className={`h-11 w-11 rounded-full bg-gradient-to-br ${t.color} flex items-center justify-center text-sm font-semibold`}>
                  {t.initials}
                </div>
                <div>
                  <div className="font-medium text-sm">{t.name}</div>
                  <div className="text-xs text-white/50">{t.role}</div>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
