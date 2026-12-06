import { useState } from "react";
import { Mail, Plus } from "@/components/Icons";
import { FAQS } from "@/data/content";
import { Reveal, SectionHeading } from "@/components/Reveal";
import { cn } from "@/utils/cn";

export default function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="relative py-24 lg:py-32">
      <div className="container-x">
        <div className="grid gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
          <div className="lg:sticky lg:top-28">
            <SectionHeading
              eyebrow="الأسئلة الشائعة"
              title="كل ما تريد معرفته"
              highlight="قبل أن نبدأ"
              desc="إن لم تجد إجابتك هنا، اكتب لنا وسنجيبك خلال يوم عمل واحد على الأكثر."
              align="start"
            />
            <Reveal delay={220}>
              <a
                href="#contact"
                className="mt-8 inline-flex items-center gap-3 rounded-2xl border border-gold-400/40 bg-gold-400/10 px-6 py-4 text-sm font-bold text-gold-700 transition-all hover:bg-gold-400/20 dark:text-gold-300"
              >
                <Mail className="h-5 w-5" />
                اسأل الفريق مباشرة
              </a>
            </Reveal>
          </div>

          <div className="flex flex-col gap-3">
            {FAQS.map((f, i) => {
              const isOpen = open === i;
              return (
                <Reveal key={f.q} delay={i * 60}>
                  <div
                    className={cn(
                      "overflow-hidden rounded-2xl border transition-all duration-500",
                      isOpen
                        ? "border-gold-400/50 bg-white/80 shadow-lg shadow-gold-500/10 dark:bg-white/[0.05]"
                        : "border-ink-900/8 bg-white/50 hover:border-gold-400/30 dark:border-white/8 dark:bg-white/[0.03]",
                    )}
                  >
                    <button
                      onClick={() => setOpen(isOpen ? null : i)}
                      aria-expanded={isOpen}
                      className="flex w-full items-center justify-between gap-4 p-6 text-start"
                    >
                      <span
                        className={cn(
                          "text-base font-bold transition-colors sm:text-lg",
                          isOpen ? "text-gold-700 dark:text-gold-300" : "text-ink-800 dark:text-white",
                        )}
                      >
                        {f.q}
                      </span>
                      <span
                        className={cn(
                          "grid h-9 w-9 shrink-0 place-items-center rounded-xl transition-all duration-500",
                          isOpen
                            ? "rotate-45 bg-gold-400 text-ink-950"
                            : "bg-ink-900/5 text-ink-500 dark:bg-white/8 dark:text-ink-300",
                        )}
                      >
                        <Plus className="h-5 w-5" />
                      </span>
                    </button>
                    <div
                      className={cn(
                        "grid transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]",
                        isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
                      )}
                    >
                      <div className="overflow-hidden">
                        <p className="border-t border-ink-900/8 px-6 py-5 leading-loose text-ink-500 dark:border-white/8 dark:text-ink-300">
                          {f.a}
                        </p>
                      </div>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
