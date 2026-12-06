import { useMemo, useState } from "react";
import { ArrowLeft, Plus } from "@/components/Icons";
import { CATEGORIES, PROJECTS, type Project } from "@/data/content";
import { Reveal, SectionHeading } from "@/components/Reveal";
import { cn } from "@/utils/cn";

function ProjectArt({ palette, seed }: { palette: Project["palette"]; seed: number }) {
  const [a, b, c] = palette;
  return (
    <div className="relative h-52 overflow-hidden" style={{ background: `linear-gradient(135deg, ${a}, ${b} 55%, ${c})` }}>
      <svg className="absolute inset-0 h-full w-full opacity-30" viewBox="0 0 400 200" preserveAspectRatio="none">
        <g fill="none" stroke="#0b1027" strokeWidth="0.8">
          {Array.from({ length: 8 }).map((_, i) => (
            <circle key={`c${i}`} cx={40 + i * 46} cy={100} r={26 + i * 9} opacity={0.35 - i * 0.03} />
          ))}
        </g>
        <g stroke="#ffffff" strokeWidth="0.9" fill="none" opacity="0.5">
          {Array.from({ length: 6 }).map((_, i) => (
            <path key={`p${i}`} d={`M0 ${20 + i * 34} Q 100 ${-10 + i * 34} 200 ${30 + i * 34} T 400 ${10 + i * 34}`} />
          ))}
        </g>
      </svg>
      <svg className="absolute -bottom-6 -start-6 h-40 w-40 animate-spin-slow opacity-40" viewBox="0 0 100 100">
        <polygon points="50,5 90,75 10,75" fill="none" stroke="#0b1027" strokeWidth="1.2" />
        <polygon points="50,95 10,25 90,25" fill="none" stroke="#ffffff" strokeWidth="1.2" />
        <circle cx="50" cy="50" r="18" fill="#0b1027" opacity="0.25" />
      </svg>
      <span className="absolute top-4 end-4 rounded-full bg-ink-950/60 px-3 py-1 text-[11px] font-bold text-white backdrop-blur">
        {seed.toString().padStart(2, "0")}
      </span>
    </div>
  );
}

export default function Work() {
  const [active, setActive] = useState(CATEGORIES[0]);
  const list = useMemo(
    () => (active === CATEGORIES[0] ? PROJECTS : PROJECTS.filter((p) => p.category === active)),
    [active],
  );

  return (
    <section id="work" className="relative overflow-hidden py-24 lg:py-32">
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-transparent via-ink-900/[0.04] to-transparent dark:via-white/[0.02]" />
      <div className="container-x">
        <SectionHeading
          eyebrow="أعمال مختارة"
          title="مشاريع نفتخر بها،"
          highlight="وأرقام تتحدث"
          desc="كل مشروع هنا يبدأ بسؤال تجاري وينتهي بنتيجة قابلة للقياس. اضغط على التصنيفات لتصفية الأعمال."
        />

        {/* filters */}
        <Reveal delay={120}>
          <div className="no-scrollbar mt-12 flex justify-start gap-2 overflow-x-auto pb-2 sm:justify-center">
            {CATEGORIES.map((c) => (
              <button
                key={c}
                onClick={() => setActive(c)}
                className={cn(
                  "shrink-0 rounded-xl border px-5 py-2.5 text-sm font-bold transition-all duration-300",
                  active === c
                    ? "border-transparent bg-ink-900 text-white shadow-lg shadow-ink-900/20 dark:bg-gold-400 dark:text-ink-950 dark:shadow-gold-500/25"
                    : "border-ink-900/10 bg-white/50 text-ink-500 hover:border-gold-400/50 hover:text-gold-600 dark:border-white/10 dark:bg-white/5 dark:text-ink-300 dark:hover:text-gold-300",
                )}
              >
                {c}
              </button>
            ))}
          </div>
        </Reveal>

        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {list.map((p, i) => (
            <Reveal key={p.title} delay={i * 70} as="article">
              <div className="card-hover group h-full overflow-hidden rounded-3xl border border-ink-900/8 bg-white/80 shadow-sm backdrop-blur transition-shadow hover:shadow-2xl hover:shadow-ink-900/15 dark:border-white/8 dark:bg-white/[0.04] dark:hover:shadow-black/70">
                <div className="relative overflow-hidden">
                  <div className="transition-transform duration-700 group-hover:scale-[1.06]">
                    <ProjectArt palette={p.palette} seed={i + 3} />
                  </div>
                  <div className="absolute inset-x-4 bottom-4 flex items-center justify-between">
                    <span className="rounded-xl bg-white/90 px-3 py-1.5 text-[11px] font-bold text-ink-800 shadow-sm dark:bg-ink-950/85 dark:text-white">
                      {p.category}
                    </span>
                    <span className="grid h-10 w-10 place-items-center rounded-xl bg-white/90 text-ink-900 opacity-0 shadow-sm transition-all duration-500 group-hover:opacity-100 dark:bg-gold-400 dark:text-ink-950">
                      <ArrowLeft className="h-5 w-5" />
                    </span>
                  </div>
                </div>

                <div className="p-6">
                  <div className="flex items-baseline justify-between gap-3">
                    <h3 className="text-xl font-extrabold text-ink-900 dark:text-white">{p.title}</h3>
                    <span className="text-xs font-semibold text-ink-400">{p.year}</span>
                  </div>
                  <p className="mt-1 text-sm font-semibold text-gold-600 dark:text-gold-400">{p.client}</p>
                  <p className="mt-3 leading-relaxed text-sm text-ink-500 dark:text-ink-300">{p.blurb}</p>
                  <div className="mt-5 flex items-center gap-2 border-t border-ink-900/8 pt-4 dark:border-white/8">
                    <span className="grid h-8 w-8 place-items-center rounded-lg bg-mint-500/12 text-mint-600 dark:text-mint-400">
                      <Plus className="h-4 w-4" />
                    </span>
                    <span className="text-sm font-bold text-ink-700 dark:text-ink-100">{p.metric}</span>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
