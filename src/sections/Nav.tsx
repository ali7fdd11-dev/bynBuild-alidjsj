import { useEffect, useState } from "react";
import { ArrowLeft, Close, Logo, Menu, Moon, Sun } from "@/components/Icons";
import { NAV } from "@/data/content";
import { useActiveSection } from "@/hooks/useMotion";
import { cn } from "@/utils/cn";

const SECTION_IDS = NAV.map((n) => n.id);

function useTheme() {
  const [dark, setDark] = useState(true);
  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
  }, [dark]);
  return { dark, toggle: () => setDark((d) => !d) };
}

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const active = useActiveSection(SECTION_IDS);
  const { dark, toggle } = useTheme();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const go = (id: string) => {
    setOpen(false);
    const el = document.getElementById(id);
    if (el) window.scrollTo({ top: el.offsetTop - 76, behavior: "smooth" });
  };

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-all duration-500",
          scrolled ? "py-2" : "py-4",
        )}
      >
        <div className="container-x">
          <div
            className={cn(
              "flex items-center justify-between gap-4 rounded-2xl px-4 py-2.5 transition-all duration-500 sm:px-5",
              scrolled ? "glass shadow-lg shadow-ink-950/10 dark:shadow-black/40" : "bg-transparent border border-transparent",
            )}
          >
            {/* Brand */}
            <button onClick={() => go("home")} className="group flex items-center gap-3" aria-label="استوديو هلا">
              <span className="relative grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-gold-300/25 to-mint-500/20 ring-1 ring-gold-400/40 transition-transform duration-500 group-hover:rotate-45">
                <Logo className="h-6 w-6" />
              </span>
              <span className="flex flex-col items-start leading-none">
                <span className="font-calli text-2xl text-ink-900 dark:text-white">هلا</span>
                <span className="mt-0.5 text-[10px] font-medium tracking-[0.25em] text-ink-400">STUDIO</span>
              </span>
            </button>

            {/* Desktop links */}
            <nav className="hidden items-center gap-1 lg:flex">
              {NAV.map((item) => (
                <button
                  key={item.id}
                  onClick={() => go(item.id)}
                  className={cn(
                    "relative rounded-lg px-3.5 py-2 text-sm font-semibold transition-colors",
                    active === item.id
                      ? "text-gold-600 dark:text-gold-300"
                      : "text-ink-500 hover:text-ink-900 dark:text-ink-300 dark:hover:text-white",
                  )}
                >
                  {item.label}
                  <span
                    className={cn(
                      "absolute inset-x-3 -bottom-0.5 h-0.5 rounded-full bg-gradient-to-l from-gold-400 to-mint-400 transition-all duration-300",
                      active === item.id ? "opacity-100" : "opacity-0",
                    )}
                  />
                </button>
              ))}
            </nav>

            {/* Actions */}
            <div className="flex items-center gap-2">
              <button
                onClick={toggle}
                aria-label="تبديل المظهر"
                className="grid h-10 w-10 place-items-center rounded-xl border border-ink-900/10 bg-white/60 text-ink-600 transition-colors hover:text-gold-600 dark:border-white/10 dark:bg-white/5 dark:text-ink-200 dark:hover:text-gold-300"
              >
                {dark ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
              </button>
              <button
                onClick={() => go("contact")}
                className="group hidden items-center gap-2 rounded-xl bg-ink-900 px-5 py-2.5 text-sm font-bold text-white transition-all hover:bg-gold-500 hover:text-ink-950 sm:flex dark:bg-white dark:text-ink-900 dark:hover:bg-gold-400"
              >
                ابدأ مشروعك
                <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
              </button>
              <button
                onClick={() => setOpen(true)}
                aria-label="القائمة"
                className="grid h-10 w-10 place-items-center rounded-xl border border-ink-900/10 bg-white/60 text-ink-700 lg:hidden dark:border-white/10 dark:bg-white/5 dark:text-ink-100"
              >
                <Menu className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile menu */}
      <div
        className={cn(
          "fixed inset-0 z-60 transition-all duration-400 lg:hidden",
          open ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0",
        )}
      >
        <div className="absolute inset-0 bg-ink-950/70 backdrop-blur-sm" onClick={() => setOpen(false)} />
        <div
          className={cn(
            "absolute inset-y-0 right-0 flex w-[82%] max-w-sm flex-col gap-2 border-l border-white/10 bg-ink-900 p-6 transition-transform duration-500 dark:bg-ink-950",
            open ? "translate-x-0" : "translate-x-full",
          )}
        >
          <div className="mb-6 flex items-center justify-between">
            <span className="font-calli text-3xl text-gold-300">هلا</span>
            <button
              onClick={() => setOpen(false)}
              aria-label="إغلاق"
              className="grid h-10 w-10 place-items-center rounded-xl border border-white/10 text-ink-200"
            >
              <Close className="h-5 w-5" />
            </button>
          </div>
          {NAV.map((item, i) => (
            <button
              key={item.id}
              onClick={() => go(item.id)}
              style={{ transitionDelay: `${i * 40}ms` }}
              className={cn(
                "flex items-center justify-between rounded-xl px-4 py-3.5 text-lg font-bold transition-all duration-300",
                open ? "translate-x-0 opacity-100" : "translate-x-6 opacity-0",
                active === item.id
                  ? "bg-gold-400/12 text-gold-300"
                  : "text-ink-200 hover:bg-white/5 hover:text-white",
              )}
            >
              {item.label}
              <span className="text-xs font-medium text-ink-500">{String(i + 1).padStart(2, "0")}</span>
            </button>
          ))}
          <button
            onClick={() => go("contact")}
            className="mt-6 flex items-center justify-center gap-2 rounded-xl bg-gold-400 px-5 py-3.5 text-base font-bold text-ink-950"
          >
            ابدأ مشروعك
            <ArrowLeft className="h-4 w-4" />
          </button>
        </div>
      </div>
    </>
  );
}
