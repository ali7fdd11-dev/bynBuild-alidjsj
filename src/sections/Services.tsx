import { SERVICES } from "@/data/content";
import { Reveal, SectionHeading } from "@/components/Reveal";

export default function Services() {
  return (
    <section id="services" className="relative py-24 lg:py-32">
      <div className="container-x">
        <SectionHeading
          eyebrow="ما نُتقنه"
          title="خدمات متكاملة،"
          highlight="من الفكرة إلى النمو"
          desc="لا نبيع ساعات عمل، بل نسلّم نتائج. كل خدمة أدناه لها مخرجات محددة، ومدة واضحة، ومالك واحد مسؤول عنها من فريقنا."
        />

        <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s, i) => {
            const Icon = s.icon;
            return (
              <Reveal key={s.title} delay={i * 80} as="article">
                <div className="card-hover group relative h-full overflow-hidden rounded-3xl border border-ink-900/8 bg-white/70 p-7 backdrop-blur transition-shadow hover:shadow-2xl hover:shadow-gold-500/10 dark:border-white/8 dark:bg-white/[0.04] dark:hover:shadow-black/60">
                  {/* corner glow */}
                  <div className="pointer-events-none absolute -top-24 -end-16 h-48 w-48 rounded-full bg-gold-400/20 opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-100" />

                  <div className="relative flex items-center justify-between">
                    <span className="grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br from-gold-400/20 to-mint-500/15 text-gold-600 ring-1 ring-gold-400/30 transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110 dark:text-gold-300">
                      <Icon className="h-7 w-7" />
                    </span>
                    <span className="font-display text-4xl font-black text-ink-900/8 transition-colors duration-500 group-hover:text-gold-400/40 dark:text-white/8">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </div>

                  <h3 className="relative mt-6 text-xl font-extrabold text-ink-900 dark:text-white">{s.title}</h3>
                  <p className="relative mt-3 leading-loose text-ink-500 dark:text-ink-300">{s.desc}</p>

                  <div className="relative mt-6 flex flex-wrap gap-2">
                    {s.tags.map((t) => (
                      <span
                        key={t}
                        className="rounded-lg border border-ink-900/8 bg-ink-50 px-2.5 py-1 text-[11px] font-semibold text-ink-500 dark:border-white/8 dark:bg-white/5 dark:text-ink-300"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
