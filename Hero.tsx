import { useState } from "react";

export default function CTA() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.includes("@")) {
      setSent(true);
      setEmail("");
      setTimeout(() => setSent(false), 4000);
    }
  };

  return (
    <section id="contact" className="px-6 py-32">
      <div className="mx-auto max-w-5xl">
        <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-violet-900/40 via-[#0a0a18] to-fuchsia-900/30 p-10 md:p-16">
          {/* Decorative grid */}
          <div
            className="absolute inset-0 opacity-20"
            style={{
              backgroundImage:
                "linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)",
              backgroundSize: "40px 40px",
              maskImage: "radial-gradient(ellipse at center, black 30%, transparent 75%)",
            }}
          />
          <div className="absolute -top-40 left-1/2 -translate-x-1/2 h-80 w-80 rounded-full bg-violet-500/30 blur-[100px]" />

          <div className="relative text-center">
            <h2 className="text-4xl md:text-6xl font-semibold tracking-tight max-w-3xl mx-auto">
              Готовы создать{" "}
              <span className="bg-gradient-to-r from-violet-300 to-fuchsia-300 bg-clip-text text-transparent">
                что-то особенное?
              </span>
            </h2>
            <p className="mt-6 text-lg text-white/60 max-w-xl mx-auto">
              Расскажите о проекте — в течение 24 часов вернёмся с ответом и первыми идеями.
            </p>

            <form onSubmit={submit} className="mt-10 flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="ваш@email.com"
                required
                className="flex-1 px-5 py-3.5 rounded-xl bg-white/5 border border-white/10 placeholder:text-white/40 focus:outline-none focus:border-violet-400 focus:bg-white/10 transition"
              />
              <button
                type="submit"
                className="px-6 py-3.5 rounded-xl bg-white text-black font-medium hover:bg-white/90 transition whitespace-nowrap"
              >
                {sent ? "✓ Отправлено" : "Связаться"}
              </button>
            </form>

            <p className="mt-6 text-xs text-white/40">
              Или напишите напрямую — <a href="mailto:hi@nebula.studio" className="text-white/60 hover:text-white underline underline-offset-4">hi@nebula.studio</a>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
