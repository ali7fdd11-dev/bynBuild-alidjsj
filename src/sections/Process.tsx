import { PROCESS, STATS } from "@/data/content";
import { Reveal, SectionHeading } from "@/components/Reveal";
import { useCountUp, useInView } from "@/hooks/useMotion";

function Stat({ value, suffix, label, start }: { value: number; suffix: string; label: string; start: boolean }) {
  const n = useCountUp(value, start);
  return (
    <div className="flex flex-col items-center gap-2 text-center">
      <span className="font-display text-5xl font-black text-white sm:text-6xl">
        {n.toLocaleString("ar-EG")}
        <span className="text-gold-300">{suffix}</span>
      </span>
      <span className="text-sm font-semibold text-ink-300">{label}</span>
    </div>
  );
}

export default function Process() {
  const { ref, inView } = useInView<HTMLDivElement>({ threshold: 0.3 });

  return (
    <section id="process" className="relative py-24 lg:py-32">
      <div className="container-x">
        <SectionHeading
          eyebrow="كيف نعمل"
          title="أربع خطوات واضحة،"
          highlight="بدون مفاجآت"
          desc="شفافية كاملة في كل مرحلة: تعرف ماذا يحدث الآن، وماذا يحدث بعد أسبوعين، ومن المسؤول عن كل قرار."
        />

        <div className="relative mt-16">
          {/* connector */}
          <div className="absolute inset-x-0 top-[3.25rem] hidden h-px lg:block">
            <div className="h-full w-full bg-gradient-to-l from-transparent via-gold-400/45 to-transparent" />
          </div>

          <div className="grid gap-8 lg:grid-cols-4">
            {PROCESS.map((p, i) => (
              <Reveal key={p.step} delay={i * 110}>
                <div className="group relative flex h-full flex-col items-center text-center lg:items-start lg:text-start">
                  <span className="relative z-10 grid h-[6.5rem] w-[6.5rem] place-items-center rounded-2xl border border-gold-400/35 bg-white/80 font-display text-2xl font-black text-gold-600 shadow-lg shadow-gold-500/10 backdrop-blur transition-all duration-500 group-hover:-translate-y-1.5 group-hover:border-gold-400 group-hover:text-gold-500 dark:bg-ink-900 dark:text-gold-300">
                    {p.step}
                    <span className="absolute inset-0 -z-10 rounded-2xl bg-gold-400/20 opacity-0 blur-xl transition-opacity duration-500 group-hover:opacity-100" />
                  </span>
                  <h3 className="mt-6 text-2xl font-extrabold text-ink-900 dark:text-white">{p.title}</h3>
                  <p className="mt-3 leading-loose text-ink-500 dark:text-ink-300">{p.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        {/* stats band */}
        <Reveal delay={140}>
          <div
            ref={ref}
            className="relative mt-20 overflow-hidden rounded-[2.5rem] border border-white/10 bg-gradient-to-br from-ink-900 via-ink-800 to-ink-950 p-10 shadow-2xl shadow-ink-950/30 sm:p-14"
          >
            <div className="absolute inset-0 pattern-star opacity-[0.06]" />
            <div className="absolute -top-32 -start-24 h-96 w-96 rounded-full bg-gold-500/20 blur-3xl" />
            <div className="absolute -bottom-32 -end-24 h-96 w-96 rounded-full bg-mint-500/20 blur-3xl" />

            <div className="relative grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
              {STATS.map((s) => (
                <Stat key={s.label} {...s} start={inView} />
              ))}
            </div>

            <p className="relative mt-10 border-t border-white/10 pt-6 text-center text-sm text-ink-300">
              أرقام محدَّثة حتى ديسمبر ٢٠٢٥ — قابلة للتحقق عند طلب مرجعيات العملاء.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
