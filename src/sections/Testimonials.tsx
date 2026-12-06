import { useEffect, useState } from "react";
import { ArrowLeft, Quote, Star } from "@/components/Icons";
import { TESTIMONIALS } from "@/data/content";
import { Reveal, SectionHeading } from "@/components/Reveal";
import { cn } from "@/utils/cn";

export default function Testimonials() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const n = TESTIMONIALS.length;

  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => setI((v) => (v + 1) % n), 6000);
    return () => clearInterval(id);
  }, [paused, n]);

  return (
    <section
      id="testimonials"
      className="relative overflow-hidden py-24 lg:py-32"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-b from-ink-50 via-white/70 to-ink-50 dark:from-ink-950 dark:via-ink-900/60 dark:to-ink-950" />
        <div className="absolute -top-24 start-1/3 h-80 w-80 animate-blob rounded-full bg-gold-400/20 blur-3xl" />
      </div>

      <div className="container-x">
        <SectionHeading eyebrow="قالوا عنا" title="ثقة تُبنى" highlight="مشروعًا بعد مشروع" />

        <div className="relative mx-auto mt-14 max-w-4xl">
          {/* quote marks decoration */}
          <Quote className="absolute -top-8 start-2 h-20 w-20 text-gold-400/20" />

          <Reveal>
            <div className="relative min-h-[22rem] sm:min-h-[18rem]">
              {TESTIMONIALS.map((item, idx) => (
                <div
                  key={item.name}
                  className={cn(
                    "glass absolute inset-0 flex flex-col justify-between rounded-[2rem] p-8 transition-all duration-700 sm:p-12",
                    idx === i
                      ? "pointer-events-auto translate-y-0 scale-100 opacity-100"
                      : "pointer-events-none translate-y-6 scale-[0.97] opacity-0",
                  )}
                >
                  <div>
                    <div className="mb-5 flex gap-1 text-gold-400">
                      {[0, 1, 2, 3, 4].map((s) => (
                        <Star key={s} className="h-4 w-4" />
                      ))}
                    </div>
                    <p className="font-display text-xl leading-[2.1] font-bold text-ink-800 sm:text-2xl dark:text-white">
                      «{item.quote}»
                    </p>
                  </div>

                  <div className="mt-8 flex items-center gap-4 border-t border-ink-900/8 pt-6 dark:border-white/10">
                    <span className="grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br from-gold-400 to-mint-500 font-display text-lg font-black text-ink-950">
                      {item.initials}
                    </span>
                    <div>
                      <p className="font-bold text-ink-900 dark:text-white">{item.name}</p>
                      <p className="mt-0.5 text-sm text-ink-400">{item.role}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>

          {/* controls */}
          <div className="mt-10 flex items-center justify-center gap-6">
            <button
              onClick={() => setI((v) => (v - 1 + n) % n)}
              aria-label="السابق"
              className="grid h-11 w-11 place-items-center rounded-xl border border-ink-900/10 bg-white/70 text-ink-600 transition-all hover:border-gold-400 hover:text-gold-600 dark:border-white/10 dark:bg-white/5 dark:text-ink-200 dark:hover:text-gold-300"
            >
              <ArrowLeft className="h-5 w-5 rotate-180" />
            </button>

            <div className="flex items-center gap-2">
              {TESTIMONIALS.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setI(idx)}
                  aria-label={`الشهادة ${idx + 1}`}
                  className={cn(
                    "h-2 rounded-full transition-all duration-500",
                    idx === i ? "w-8 bg-gold-400" : "w-2 bg-ink-300/60 hover:bg-gold-400/60 dark:bg-white/20",
                  )}
                />
              ))}
            </div>

            <button
              onClick={() => setI((v) => (v + 1) % n)}
              aria-label="التالي"
              className="grid h-11 w-11 place-items-center rounded-xl border border-ink-900/10 bg-white/70 text-ink-600 transition-all hover:border-gold-400 hover:text-gold-600 dark:border-white/10 dark:bg-white/5 dark:text-ink-200 dark:hover:text-gold-300"
            >
              <ArrowLeft className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
