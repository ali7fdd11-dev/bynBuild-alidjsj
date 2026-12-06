import { useState } from "react";
import { Check } from "@/components/Icons";
import { PLANS } from "@/data/content";
import { Reveal, SectionHeading } from "@/components/Reveal";
import { cn } from "@/utils/cn";

export default function Pricing() {
  const [annual, setAnnual] = useState(false);

  const price = (m: number) => {
    const v = annual ? Math.round(m * 12 * 0.8) : m;
    return v.toLocaleString("ar-EG");
  };

  return (
    <section id="pricing" className="relative py-24 lg:py-32">
      <div className="container-x">
        <SectionHeading
          eyebrow="الباقات"
          title="أسعار ثابتة وواضحة،"
          highlight="بلا ساعات مخفية"
          desc="تدفع مقابل نطاق ومخرجات محددة. الأسعار بالريال السعودي شهريًا، مع خصم ٢٠٪ عند الالتزام السنوي."
        />

        {/* toggle */}
        <Reveal delay={110}>
          <div className="mt-10 flex items-center justify-center gap-4">
            <button
              onClick={() => setAnnual(false)}
              className={cn(
                "rounded-xl px-5 py-2.5 text-sm font-bold transition-all",
                !annual ? "bg-ink-900 text-white dark:bg-white dark:text-ink-900" : "text-ink-400 hover:text-ink-700 dark:hover:text-white",
              )}
            >
              شهري
            </button>
            <button
              onClick={() => setAnnual((v) => !v)}
              role="switch"
              aria-checked={annual}
              aria-label="تبديل الفترة"
              className={cn(
                "relative h-9 w-16 shrink-0 rounded-full border transition-colors duration-300",
                annual ? "border-gold-400 bg-gold-400/25" : "border-ink-900/15 bg-ink-900/5 dark:border-white/15 dark:bg-white/10",
              )}
            >
              <span
                className={cn(
                  "absolute top-1 h-6 w-6 rounded-full bg-gradient-to-br from-gold-300 to-gold-500 shadow transition-all duration-300",
                  annual ? "start-9" : "start-1",
                )}
              />
            </button>
            <button
              onClick={() => setAnnual(true)}
              className={cn(
                "flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-bold transition-all",
                annual ? "bg-ink-900 text-white dark:bg-white dark:text-ink-900" : "text-ink-400 hover:text-ink-700 dark:hover:text-white",
              )}
            >
              سنوي
              <span className="rounded-full bg-mint-500/15 px-2 py-0.5 text-[10px] font-bold text-mint-600 dark:text-mint-400">
                ‏−‎٢٠٪
              </span>
            </button>
          </div>
        </Reveal>

        <div className="mt-14 grid items-stretch gap-6 lg:grid-cols-3">
          {PLANS.map((plan, i) => (
            <Reveal key={plan.name} delay={i * 100}>
              <div
                className={cn(
                  "card-hover relative flex h-full flex-col overflow-hidden rounded-[2rem] p-8 transition-shadow",
                  plan.featured
                    ? "border-2 border-gold-400/70 bg-gradient-to-b from-gold-400/10 to-transparent shadow-2xl shadow-gold-500/15 lg:-translate-y-4"
                    : "border border-ink-900/8 bg-white/70 backdrop-blur hover:shadow-xl dark:border-white/8 dark:bg-white/[0.04]",
                )}
              >
                {plan.featured && (
                  <>
                    <div className="absolute inset-0 pattern-star opacity-[0.05]" />
                    <span className="absolute top-6 end-6 rounded-full bg-gold-400 px-3 py-1 text-[11px] font-black text-ink-950">
                      الأكثر اختيارًا
                    </span>
                  </>
                )}

                <div className="relative">
                  <h3 className="text-2xl font-extrabold text-ink-900 dark:text-white">{plan.name}</h3>
                  <p className="mt-2 min-h-12 text-sm leading-relaxed text-ink-500 dark:text-ink-300">{plan.tagline}</p>

                  <div className="mt-7 flex items-end gap-2">
                    <span className="font-display text-5xl font-black text-ink-900 dark:text-white">{price(plan.monthly)}</span>
                    <span className="pb-2 text-sm font-semibold text-ink-400">ر.س / شهريًا</span>
                  </div>
                  {annual && (
                    <p className="mt-2 text-xs font-semibold text-mint-600 dark:text-mint-400">
                      تُدفع سنويًا — توفير {(plan.monthly * 12 * 0.2).toLocaleString("ar-EG")} ر.س
                    </p>
                  )}
                </div>

                <ul className="relative mt-8 flex flex-col gap-3.5 border-t border-ink-900/8 pt-7 dark:border-white/10">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-start gap-3 text-sm text-ink-600 dark:text-ink-200">
                      <span
                        className={cn(
                          "mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-md",
                          plan.featured ? "bg-gold-400 text-ink-950" : "bg-mint-500/15 text-mint-600 dark:text-mint-400",
                        )}
                      >
                        <Check className="h-3.5 w-3.5" />
                      </span>
                      {f}
                    </li>
                  ))}
                </ul>

                <button
                  className={cn(
                    "relative mt-9 w-full rounded-2xl px-6 py-3.5 text-base font-bold transition-all",
                    plan.featured
                      ? "bg-gradient-to-l from-gold-500 to-gold-400 text-ink-950 shadow-lg shadow-gold-500/30 hover:shadow-xl"
                      : "border border-ink-900/12 text-ink-800 hover:border-gold-400 hover:text-gold-700 dark:border-white/12 dark:text-white dark:hover:text-gold-300",
                  )}
                >
                  اختر هذه الباقة
                </button>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={200}>
          <p className="mt-10 text-center text-sm text-ink-400">
            جميع الباقات تشمل نطاقًا مجانيًا، شهادة SSL، ونسخًا احتياطية يومية — ويمكن إلغاؤها بإشعار قبل ٣٠ يومًا.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
