import { ArrowLeft, Check, Star } from "@/components/Icons";
import { CLIENTS } from "@/data/content";
import { usePointerParallax } from "@/hooks/useMotion";
import { Reveal } from "@/components/Reveal";

const WORDS = [
  { text: "نُصمّم", g: false },
  { text: "تجارب", g: false },
  { text: "رقمية", g: true },
  { text: "تتحدّث", g: false },
  { text: "عربيًّا.", g: true },
];

function Orb({ className, style }: { className?: string; style?: React.CSSProperties }) {
  return <div className={`pointer-events-none absolute rounded-full blur-3xl ${className ?? ""}`} style={style} />;
}

export default function Hero() {
  const p = usePointerParallax();

  const go = (id: string) => {
    const el = document.getElementById(id);
    if (el) window.scrollTo({ top: el.offsetTop - 76, behavior: "smooth" });
  };

  return (
    <section id="home" className="relative overflow-hidden pt-36 pb-24 sm:pt-44 lg:pb-32">
      {/* ── background ── */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-b from-ink-50 via-white to-ink-50 dark:from-ink-950 dark:via-ink-900 dark:to-ink-950" />
        <div className="absolute inset-0 pattern-grid opacity-[0.35] dark:opacity-[0.22]" />
        <Orb
          className="animate-blob h-[46rem] w-[46rem] opacity-50 dark:opacity-40"
          style={{
            background: "radial-gradient(circle, rgba(236,178,54,0.45), transparent 62%)",
            top: "-18rem",
            insetInlineStart: "-12rem",
            transform: `translate3d(${p.x * -26}px, ${p.y * -22}px, 0)`,
          }}
        />
        <Orb
          className="animate-blob h-[38rem] w-[38rem] opacity-45 dark:opacity-35"
          style={{
            background: "radial-gradient(circle, rgba(61,219,184,0.42), transparent 62%)",
            top: "6rem",
            insetInlineEnd: "-10rem",
            animationDelay: "-6s",
            transform: `translate3d(${p.x * 26}px, ${p.y * 20}px, 0)`,
          }}
        />
        <div className="absolute inset-0 pattern-star opacity-[0.05] dark:opacity-[0.09]" />
        <div className="absolute inset-x-0 bottom-0 h-56 bg-gradient-to-t from-ink-50 to-transparent dark:from-ink-950" />
      </div>

      <div className="container-x">
        <div className="grid items-center gap-16 lg:grid-cols-[1.05fr_0.95fr]">
          {/* ── copy ── */}
          <div className="flex flex-col items-start gap-8">
            <Reveal>
              <span className="inline-flex items-center gap-2.5 rounded-full border border-gold-400/40 bg-white/70 py-1.5 pe-5 ps-2 text-xs font-semibold text-ink-600 shadow-sm backdrop-blur dark:bg-white/5 dark:text-ink-200">
                <span className="rounded-full bg-gold-400/20 px-2.5 py-1 text-gold-700 dark:text-gold-300">جديد</span>
                نفتح باب الحجوزات للربع الأول ٢٠٢٦
              </span>
            </Reveal>

            <h1 className="flex flex-wrap gap-x-3 gap-y-1 text-5xl leading-[1.15] font-black text-ink-900 sm:text-6xl lg:text-7xl dark:text-white">
              {WORDS.map((w, i) => (
                <span
                  key={w.text}
                  className="reveal"
                  style={{
                    ["--reveal-delay" as string]: `${160 + i * 110}ms`,
                  }}
                  ref={(el) => {
                    if (el) requestAnimationFrame(() => el.classList.add("reveal-in"));
                  }}
                >
                  {w.g ? <span className="text-gradient-gold">{w.text}</span> : w.text}
                </span>
              ))}
            </h1>

            <Reveal delay={620}>
              <p className="max-w-xl text-lg leading-loose text-ink-500 dark:text-ink-300">
                استوديو مستقل من الخليج يجمع الخط العربي، الهندسة الإسلامية، والهندسة البرمجية الحديثة — لنصنع
                منتجات سريعة، جميلة، ومكتوبة بلغة جمهورك الأم.
              </p>
            </Reveal>

            <Reveal delay={720}>
              <div className="flex flex-wrap items-center gap-4">
                <button
                  onClick={() => go("contact")}
                  className="group relative overflow-hidden rounded-2xl bg-gradient-to-l from-gold-500 via-gold-400 to-gold-500 bg-[length:200%_100%] px-8 py-4 text-base font-bold text-ink-950 shadow-lg shadow-gold-500/25 transition-all hover:shadow-xl hover:shadow-gold-500/40"
                >
                  <span className="relative z-10 flex items-center gap-2.5">
                    لنبدأ الحديث
                    <ArrowLeft className="h-5 w-5 transition-transform group-hover:-translate-x-1.5" />
                  </span>
                  <span className="animate-shimmer absolute inset-0 bg-[linear-gradient(110deg,transparent_35%,rgba(255,255,255,0.55)_50%,transparent_65%)] bg-[length:200%_100%]" />
                </button>
                <button
                  onClick={() => go("work")}
                  className="rounded-2xl border border-ink-900/12 bg-white/60 px-7 py-4 text-base font-bold text-ink-800 backdrop-blur transition-all hover:border-gold-400/60 hover:text-gold-700 dark:border-white/12 dark:bg-white/5 dark:text-ink-100 dark:hover:text-gold-300"
                >
                  شاهد أعمالنا
                </button>
              </div>
            </Reveal>

            <Reveal delay={820}>
              <div className="flex flex-wrap items-center gap-x-8 gap-y-4 border-t border-ink-900/10 pt-7 dark:border-white/10">
                <div className="flex items-center gap-3">
                  <div className="flex -space-x-3 space-x-reverse">
                    {["رع", "خم", "سق", "عش"].map((t, i) => (
                      <span
                        key={t}
                        className="grid h-10 w-10 place-items-center rounded-full border-2 border-ink-50 bg-gradient-to-br from-ink-700 to-ink-900 text-xs font-bold text-gold-300 dark:border-ink-900"
                        style={{ zIndex: 4 - i }}
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                  <div className="flex flex-col">
                    <div className="flex gap-0.5 text-gold-400">
                      {[0, 1, 2, 3, 4].map((i) => (
                        <Star key={i} className="h-3.5 w-3.5" />
                      ))}
                    </div>
                    <span className="mt-1 text-xs text-ink-400">٤.٩ من ٥ من ٨٤ شريكًا</span>
                  </div>
                </div>
                <div className="flex items-center gap-2 text-sm text-ink-500 dark:text-ink-300">
                  <Check className="h-4 w-4 text-mint-500" />
                  تسليم في الموعد — أو خصم ١٥٪
                </div>
              </div>
            </Reveal>
          </div>

          {/* ── visual ── */}
          <Reveal delay={420} className="relative mx-auto w-full max-w-lg">
            <div
              className="relative"
              style={{ transform: `perspective(1200px) rotateY(${p.x * 5}deg) rotateX(${p.y * -5}deg)` }}
            >
              {/* geometric ring */}
              <svg viewBox="0 0 400 400" className="animate-spin-slow absolute -inset-12 -z-10 w-[130%] opacity-25 dark:opacity-30">
                <g fill="none" stroke="#ecb236" strokeWidth="0.7">
                  <circle cx="200" cy="200" r="150" />
                  <circle cx="200" cy="200" r="120" />
                  {Array.from({ length: 12 }).map((_, i) => {
                    const a = (i * Math.PI) / 6;
                    return (
                      <line
                        key={i}
                        x1={200 + Math.cos(a) * 120}
                        y1={200 + Math.sin(a) * 120}
                        x2={200 + Math.cos(a) * 190}
                        y2={200 + Math.sin(a) * 190}
                      />
                    );
                  })}
                  <polygon points="200,60 320,270 80,270" />
                  <polygon points="200,340 80,130 320,130" />
                </g>
              </svg>

              {/* main card */}
              <div className="glass card-hover relative overflow-hidden rounded-[2rem] p-6 shadow-2xl shadow-ink-900/20 dark:shadow-black/60">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="h-3 w-3 rounded-full bg-gold-400" />
                    <span className="h-3 w-3 rounded-full bg-mint-400" />
                    <span className="h-3 w-3 rounded-full bg-ink-300" />
                  </div>
                  <span className="rounded-full bg-mint-500/15 px-3 py-1 text-[11px] font-bold text-mint-600 dark:text-mint-400">
                    مباشر
                  </span>
                </div>

                <div className="mt-5 rounded-2xl bg-gradient-to-br from-ink-900 via-ink-800 to-ink-950 p-5 dark:from-ink-800 dark:to-ink-950">
                  <div className="flex items-center justify-between text-xs text-ink-300">
                    <span>معدل التحويل</span>
                    <span className="flex items-center gap-1 text-mint-400">
                      <span className="animate-tick inline-block h-1.5 w-1.5 rounded-full bg-mint-400" />
                      ‏+‎٣٨٪
                    </span>
                  </div>
                  <div className="mt-1 flex items-end gap-2">
                    <span className="font-display text-4xl font-black text-white">٩.٤٪</span>
                    <span className="pb-1.5 text-xs text-ink-400">هذا الشهر</span>
                  </div>
                  <div className="mt-5 flex h-28 items-end gap-2">
                    {[34, 48, 40, 62, 55, 78, 70, 92, 84, 100].map((h, i) => (
                      <div
                        key={i}
                        className="flex-1 rounded-t-md bg-gradient-to-t from-gold-600/40 to-gold-300"
                        style={{
                          height: `${h}%`,
                          animation: `float ${5 + (i % 4)}s ease-in-out ${i * 0.12}s infinite`,
                        }}
                      />
                    ))}
                  </div>
                </div>

                <div className="mt-5 grid grid-cols-2 gap-3">
                  {[
                    { k: "زمن التحميل", v: "٠.٨ ث", c: "text-mint-500" },
                    { k: "نقاط الأداء", v: "٩٨", c: "text-gold-500" },
                  ].map((s) => (
                    <div key={s.k} className="rounded-2xl border border-ink-900/8 bg-white/70 p-4 dark:border-white/8 dark:bg-white/5">
                      <p className="text-[11px] text-ink-400">{s.k}</p>
                      <p className={`mt-1 font-display text-2xl font-black ${s.c}`}>{s.v}</p>
                    </div>
                  ))}
                </div>

                <div className="mt-4 flex items-center gap-3 rounded-2xl bg-gold-400/12 p-4">
                  <span className="font-calli text-3xl leading-none text-gold-600 dark:text-gold-300">ه</span>
                  <p className="text-xs leading-relaxed text-ink-600 dark:text-ink-200">
                    «الجمال في العربية ليس زخرفة، بل وضوح.»
                  </p>
                </div>
              </div>

              {/* floating badge */}
              <div className="animate-float glass absolute -bottom-8 -start-6 rounded-2xl px-5 py-4 shadow-xl">
                <p className="text-[11px] font-semibold text-ink-400">مشروع قيد التنفيذ</p>
                <p className="mt-1 font-display text-lg font-black text-ink-900 dark:text-white">منصة سُدرة</p>
                <div className="mt-2 h-1.5 w-36 overflow-hidden rounded-full bg-ink-900/10 dark:bg-white/10">
                  <div className="h-full w-[72%] rounded-full bg-gradient-to-l from-gold-400 to-mint-400" />
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>

      {/* ── clients marquee ── */}
      <div className="relative mt-24 overflow-hidden border-y border-ink-900/8 bg-white/40 py-6 backdrop-blur dark:border-white/8 dark:bg-white/[0.03]">
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-ink-50 to-transparent dark:from-ink-950" />
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-ink-50 to-transparent dark:from-ink-950" />
        <div className="flex w-max marquee-track">
          {[0, 1].map((copy) => (
            <div key={copy} className="flex gap-14 pe-14" aria-hidden={copy === 1}>
              {CLIENTS.map((c) => (
                <span
                  key={`${copy}-${c}`}
                  className="flex items-center gap-3 text-base font-bold whitespace-nowrap text-ink-400 transition-colors hover:text-gold-500"
                >
                  <span className="h-1.5 w-1.5 rotate-45 bg-gold-400/60" />
                  {c}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
