import type { ReactNode } from "react";
import { useInView } from "@/hooks/useMotion";
import { cn } from "@/utils/cn";

export function Reveal({
  children,
  delay = 0,
  className,
  as: Tag = "div",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  as?: "div" | "li" | "section" | "span" | "article";
}) {
  const { ref, inView } = useInView<HTMLDivElement>();
  return (
    <Tag
      ref={ref as never}
      className={cn("reveal", inView && "reveal-in", className)}
      style={{ ["--reveal-delay" as string]: `${delay}ms` }}
    >
      {children}
    </Tag>
  );
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-gold-400/30 bg-gold-400/10 px-4 py-1.5 text-xs font-semibold tracking-wide text-gold-700 dark:text-gold-300">
      <span className="relative flex h-1.5 w-1.5">
        <span className="absolute inline-flex h-full w-full animate-pulse-ring rounded-full bg-gold-400" />
        <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-gold-500" />
      </span>
      {children}
    </span>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  highlight,
  desc,
  align = "center",
}: {
  eyebrow: string;
  title: string;
  highlight?: string;
  desc?: string;
  align?: "center" | "start";
}) {
  return (
    <div
      className={cn(
        "flex flex-col gap-5",
        align === "center" ? "items-center text-center" : "items-start text-start",
      )}
    >
      <Reveal>
        <Eyebrow>{eyebrow}</Eyebrow>
      </Reveal>
      <Reveal delay={90}>
        <h2 className="max-w-3xl text-balance text-4xl leading-[1.25] font-extrabold text-ink-900 sm:text-5xl dark:text-white">
          {title}
          {highlight && <span className="text-gradient-gold"> {highlight}</span>}
        </h2>
      </Reveal>
      {desc && (
        <Reveal delay={160}>
          <p className="max-w-2xl text-base leading-loose text-ink-500 sm:text-lg dark:text-ink-300">{desc}</p>
        </Reveal>
      )}
    </div>
  );
}
