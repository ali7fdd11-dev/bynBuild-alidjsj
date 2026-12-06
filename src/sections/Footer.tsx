import { useState } from "react";
import { ArrowUp, Check, Logo } from "@/components/Icons";
import { Reveal } from "@/components/Reveal";
import { NAV, SERVICES } from "@/data/content";

const SOCIALS = [
  {
    name: "X",
    path: "M17.5 3h3.2l-7 8 7.3 10h-5.6l-4.4-6.1L5.9 21H2.7l7.4-8.4L3.1 3h5.7l4 5.6Zm-1.1 16.1h1.8L7.7 4.8H5.8Z",
  },
  {
    name: "Instagram",
    path: "M12 2.2c2.7 0 3 0 4.1.1 1 0 1.7.2 2.3.4.6.3 1.1.6 1.6 1.1s.8 1 1.1 1.6c.2.6.4 1.3.4 2.3.1 1.1.1 1.4.1 4.1s0 3-.1 4.1c0 1-.2 1.7-.4 2.3-.3.6-.6 1.1-1.1 1.6s-1 .8-1.6 1.1c-.6.2-1.3.4-2.3.4-1.1.1-1.4.1-4.1.1s-3 0-4.1-.1c-1 0-1.7-.2-2.3-.4-.6-.3-1.1-.6-1.6-1.1s-.8-1-1.1-1.6c-.2-.6-.4-1.3-.4-2.3C2.2 15 2.2 14.7 2.2 12s0-3 .1-4.1c0-1 .2-1.7.4-2.3.3-.6.6-1.1 1.1-1.6s1-.8 1.6-1.1c.6-.2 1.3-.4 2.3-.4C8.9 2.2 9.3 2.2 12 2.2Zm0 3.4A6.4 6.4 0 1 0 18.4 12A6.4 6.4 0 0 0 12 5.6Zm0 10.6A4.2 4.2 0 1 1 16.2 12A4.2 4.2 0 0 1 12 16.2Zm6.7-10.9a1.5 1.5 0 1 1-1.5-1.5a1.5 1.5 0 0 1 1.5 1.5Z",
  },
  {
    name: "LinkedIn",
    path: "M4.98 3.5A2.5 2.5 0 1 0 5 8.5a2.5 2.5 0 0 0-.02-5ZM3 9.5h4v11.5H3Zm6.5 0h3.8v1.6h.05a4.2 4.2 0 0 1 3.8-2.1c4 0 4.7 2.6 4.7 6v6h-4v-5.3c0-1.3 0-2.9-1.8-2.9s-2.1 1.4-2.1 2.8v5.4h-4Z",
  },
  {
    name: "Behance",
    path: "M2 5.5h6.6c2.9 0 4.6 1.2 4.6 3.5 0 1.5-.8 2.5-2.1 3 1.7.4 2.6 1.6 2.6 3.3 0 2.6-1.9 4.2-5 4.2H2Zm3 4.2h2.9c1.2 0 1.9-.5 1.9-1.5s-.7-1.4-1.9-1.4H5Zm0 7.1h3.2c1.4 0 2.2-.6 2.2-1.7s-.8-1.7-2.2-1.7H5Zm11.7-1.3c.2 1.2 1.2 1.9 2.7 1.9 1.2 0 2.2-.4 3.1-1.2l1.9 1.7c-1.3 1.5-3 2.2-5.1 2.2-3.5 0-5.9-2.3-5.9-5.7s2.4-5.7 5.8-5.7 5.6 2.3 5.6 5.7v1.1Zm0-2h5.4c-.2-1.3-1.2-2.1-2.7-2.1s-2.5.8-2.7 2.1ZM17.8 5h5.7v1.8h-5.7Z",
  },
];

function Newsletter() {
  const [email, setEmail] = useState("");
  const [ok, setOk] = useState(false);
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        if (/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
          setOk(true);
          setEmail("");
          setTimeout(() => setOk(false), 4000);
        }
      }}
      className="mt-5 flex flex-col gap-3 sm:flex-row"
    >
      <input
        dir="ltr"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="name@company.com"
        className="w-full rounded-xl border border-white/12 bg-white/5 px-4 py-3 text-sm text-white outline-none transition-all placeholder:text-ink-500 focus:border-gold-400 focus:ring-4 focus:ring-gold-400/15"
      />
      <button
        type="submit"
        className="shrink-0 rounded-xl bg-gold-400 px-6 py-3 text-sm font-bold text-ink-950 transition-colors hover:bg-gold-300"
      >
        {ok ? "تم الاشتراك ✓" : "اشترك"}
      </button>
    </form>
  );
}

export default function Footer() {
  const toTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <footer className="relative overflow-hidden border-t border-white/8 bg-ink-950 pt-20 text-ink-300">
      <div className="absolute inset-0 pattern-star opacity-[0.05]" />
      <div className="absolute -top-40 start-1/4 h-80 w-80 rounded-full bg-gold-500/12 blur-3xl" />

      <div className="container-x relative">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
          <Reveal>
            <div>
              <div className="flex items-center gap-3">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br from-gold-300/25 to-mint-500/20 ring-1 ring-gold-400/40">
                  <Logo className="h-6 w-6" />
                </span>
                <span className="font-calli text-3xl text-white">هلا</span>
              </div>
              <p className="mt-5 max-w-xs leading-loose text-sm text-ink-400">
                استوديو تصميم وتطوير مستقل من الرياض، يعمل بالعربية أولًا — ويبني منتجات رقمية سريعة وممتعة ومحبوبة.
              </p>
              <div className="mt-6 flex gap-3">
                {SOCIALS.map((s) => (
                  <a
                    key={s.name}
                    href="#"
                    aria-label={s.name}
                    className="grid h-10 w-10 place-items-center rounded-xl border border-white/10 bg-white/5 text-ink-300 transition-all hover:-translate-y-1 hover:border-gold-400/50 hover:text-gold-300"
                  >
                    <svg viewBox="0 0 24 24" fill="currentColor" className="h-4.5 w-4.5">
                      <path d={s.path} />
                    </svg>
                  </a>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal delay={80}>
            <div>
              <h4 className="text-sm font-black text-white">روابط سريعة</h4>
              <ul className="mt-5 flex flex-col gap-3 text-sm">
                {NAV.map((n) => (
                  <li key={n.id}>
                    <a href={`#${n.id}`} className="transition-colors hover:text-gold-300">
                      {n.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal delay={140}>
            <div>
              <h4 className="text-sm font-black text-white">خدماتنا</h4>
              <ul className="mt-5 flex flex-col gap-3 text-sm">
                {SERVICES.map((s) => (
                  <li key={s.title}>
                    <a href="#services" className="transition-colors hover:text-gold-300">
                      {s.title}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal delay={200}>
            <div>
              <h4 className="text-sm font-black text-white">رسالة شهرية واحدة</h4>
              <p className="mt-4 text-sm leading-loose text-ink-400">
                دروس من مشاريعنا الحقيقية، وأنماط تصميم عربي نحبّها — بلا حشو.
              </p>
              <Newsletter />
              <p className="mt-3 flex items-center gap-2 text-[11px] text-ink-500">
                <Check className="h-3.5 w-3.5 text-mint-400" />
                نحترم بريدك، ويمكنك إلغاء الاشتراك بنقرة.
              </p>
            </div>
          </Reveal>
        </div>

        <div className="mt-16 flex flex-col items-center justify-between gap-5 border-t border-white/8 py-7 sm:flex-row">
          <p className="text-xs text-ink-500">
            © {new Date().getFullYear()} استوديو هلا — جميع الحقوق محفوظة. صُنع بشغف في الرياض.
          </p>
          <div className="flex items-center gap-6 text-xs text-ink-500">
            <a href="#" className="transition-colors hover:text-gold-300">
              سياسة الخصوصية
            </a>
            <a href="#" className="transition-colors hover:text-gold-300">
              الشروط والأحكام
            </a>
            <button
              onClick={toTop}
              aria-label="العودة للأعلى"
              className="group grid h-10 w-10 place-items-center rounded-xl border border-white/10 bg-white/5 text-ink-200 transition-all hover:border-gold-400 hover:text-gold-300"
            >
              <ArrowUp className="h-5 w-5 transition-transform group-hover:-translate-y-0.5" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
