import { useState } from "react";
import { Check, Clock, Mail, Phone, Pin, Send } from "@/components/Icons";
import { Reveal, SectionHeading } from "@/components/Reveal";
import { cn } from "@/utils/cn";

const INFO = [
  { icon: Mail, label: "البريد الإلكتروني", value: "salam@halla.studio", dir: "ltr" },
  { icon: Phone, label: "الجوال / واتساب", value: "+966 55 018 4420", dir: "ltr" },
  { icon: Pin, label: "الاستوديو", value: "الرياض — حي الملقا، طريق الأمير تركي", dir: "rtl" },
  { icon: Clock, label: "ساعات العمل", value: "الأحد — الخميس، ٩ صباحًا حتى ٦ مساءً", dir: "rtl" },
];

const BUDGETS = ["أقل من ٢٥ ألف", "٢٥ — ٧٥ ألف", "٧٥ — ٢٠٠ ألف", "أكثر من ٢٠٠ ألف"];
const KINDS = ["موقع تعريفي", "منصة أو نظام", "متجر إلكتروني", "تطبيق جوال", "هوية بصرية", "استشارة"];

type Errors = Partial<Record<"name" | "email" | "message", string>>;

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", kind: KINDS[0], budget: BUDGETS[1], message: "" });
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState(false);

  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm((f) => ({ ...f, [k]: e.target.value }));
    setErrors((er) => ({ ...er, [k]: undefined }));
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const er: Errors = {};
    if (form.name.trim().length < 3) er.name = "اكتب اسمك الكامل من فضلك";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email)) er.email = "البريد الإلكتروني غير صحيح";
    if (form.message.trim().length < 15) er.message = "أخبرنا أكثر عن المشروع (١٥ حرفًا على الأقل)";
    setErrors(er);
    if (Object.keys(er).length === 0) setSent(true);
  };

  const field =
    "w-full rounded-2xl border bg-white/70 px-5 py-3.5 text-sm text-ink-800 outline-none transition-all placeholder:text-ink-400 focus:ring-4 dark:bg-white/[0.04] dark:text-white";

  return (
    <section id="contact" className="relative overflow-hidden py-24 lg:py-32">
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-gold-400/[0.06] to-transparent" />
        <div className="absolute inset-0 pattern-star opacity-[0.04]" />
      </div>

      <div className="container-x">
        <SectionHeading eyebrow="تواصل معنا" title="لنبدأ الحديث" highlight="كوب قهوة، أو مكالمة" />

        <div className="mt-16 grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          {/* info panel */}
          <Reveal>
            <div className="flex h-full flex-col gap-5">
              <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-ink-900 via-ink-800 to-ink-950 p-8 text-white shadow-2xl shadow-ink-950/30">
                <div className="absolute inset-0 pattern-star opacity-[0.07]" />
                <div className="absolute -bottom-24 -end-20 h-64 w-64 rounded-full bg-gold-500/25 blur-3xl" />
                <div className="relative">
                  <p className="font-calli text-4xl text-gold-300">أهلًا بك</p>
                  <h3 className="mt-3 text-2xl font-extrabold">نردّ عادةً خلال ٢٤ ساعة</h3>
                  <p className="mt-3 leading-loose text-ink-300">
                    لا نرسل عروضًا جاهزة من قوالب. كل عرض نقدّمه مبني على فهم حقيقي لتحديّك، ونسأل عن التفاصيل قبل الأرقام.
                  </p>
                  <div className="mt-7 flex flex-col gap-4">
                    {INFO.map((it) => {
                      const Icon = it.icon;
                      return (
                        <div key={it.label} className="flex items-center gap-4">
                          <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-white/12 bg-white/8 text-gold-300">
                            <Icon className="h-5 w-5" />
                          </span>
                          <div>
                            <p className="text-[11px] text-ink-400">{it.label}</p>
                            <p dir={it.dir} className="mt-0.5 text-sm font-semibold text-white">
                              {it.value}
                            </p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4">
                {[
                  { k: "٢٤ ساعة", v: "زمن الرد" },
                  { k: "٥ دقائق", v: "ورشة أولى" },
                  { k: "١٠٠٪", v: "ملكية لك" },
                ].map((s) => (
                  <div
                    key={s.k}
                    className="rounded-2xl border border-ink-900/8 bg-white/70 p-4 text-center dark:border-white/8 dark:bg-white/[0.04]"
                  >
                    <p className="font-display text-lg font-black text-gold-600 dark:text-gold-300">{s.k}</p>
                    <p className="mt-1 text-[11px] text-ink-400">{s.v}</p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          {/* form */}
          <Reveal delay={120}>
            <div className="glass relative h-full overflow-hidden rounded-[2rem] p-8 sm:p-10">
              {sent ? (
                <div className="flex h-full min-h-[26rem] flex-col items-center justify-center gap-5 text-center">
                  <span className="relative grid h-20 w-20 place-items-center rounded-full bg-mint-500/15 text-mint-500">
                    <span className="animate-pulse-ring absolute inset-0 rounded-full bg-mint-500/30" />
                    <Check className="h-10 w-10" />
                  </span>
                  <h3 className="text-3xl font-extrabold text-ink-900 dark:text-white">وصلت رسالتك 🎉</h3>
                  <p className="max-w-sm leading-loose text-ink-500 dark:text-ink-300">
                    شكرًا {form.name}! سيتواصل معك أحدهم من الفريق على {form.email} خلال يوم عمل واحد، مع اقتراح موعد
                    لورشة عمل أولى.
                  </p>
                  <button
                    onClick={() => {
                      setSent(false);
                      setForm({ name: "", email: "", kind: KINDS[0], budget: BUDGETS[1], message: "" });
                    }}
                    className="rounded-2xl border border-ink-900/12 px-6 py-3 text-sm font-bold text-ink-700 transition-colors hover:border-gold-400 hover:text-gold-600 dark:border-white/12 dark:text-ink-100"
                  >
                    إرسال رسالة أخرى
                  </button>
                </div>
              ) : (
                <form onSubmit={submit} noValidate className="flex flex-col gap-5">
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label className="mb-2 block text-sm font-bold text-ink-700 dark:text-ink-200">الاسم الكامل</label>
                      <input
                        value={form.name}
                        onChange={set("name")}
                        placeholder="مثال: نورة السالم"
                        className={cn(
                          field,
                          errors.name
                            ? "border-red-400 focus:ring-red-400/20"
                            : "border-ink-900/10 focus:border-gold-400 focus:ring-gold-400/20 dark:border-white/10",
                        )}
                      />
                      {errors.name && <p className="mt-1.5 text-xs font-semibold text-red-500">{errors.name}</p>}
                    </div>
                    <div>
                      <label className="mb-2 block text-sm font-bold text-ink-700 dark:text-ink-200">البريد الإلكتروني</label>
                      <input
                        dir="ltr"
                        value={form.email}
                        onChange={set("email")}
                        placeholder="name@company.com"
                        className={cn(
                          field,
                          "text-start",
                          errors.email
                            ? "border-red-400 focus:ring-red-400/20"
                            : "border-ink-900/10 focus:border-gold-400 focus:ring-gold-400/20 dark:border-white/10",
                        )}
                      />
                      {errors.email && <p className="mt-1.5 text-xs font-semibold text-red-500">{errors.email}</p>}
                    </div>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label className="mb-2 block text-sm font-bold text-ink-700 dark:text-ink-200">نوع المشروع</label>
                      <select
                        value={form.kind}
                        onChange={set("kind")}
                        className={cn(field, "border-ink-900/10 focus:border-gold-400 dark:border-white/10")}
                      >
                        {KINDS.map((k) => (
                          <option key={k}>{k}</option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="mb-2 block text-sm font-bold text-ink-700 dark:text-ink-200">الميزانية التقديرية</label>
                      <select
                        value={form.budget}
                        onChange={set("budget")}
                        className={cn(field, "border-ink-900/10 focus:border-gold-400 dark:border-white/10")}
                      >
                        {BUDGETS.map((b) => (
                          <option key={b}>{b}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-bold text-ink-700 dark:text-ink-200">حدّثنا عن مشروعك</label>
                    <textarea
                      rows={5}
                      value={form.message}
                      onChange={set("message")}
                      placeholder="ما المشكلة التي تحلّها؟ ومن جمهورك؟ وما الموعد الذي تطمح له؟"
                      className={cn(
                        field,
                        "resize-none leading-loose",
                        errors.message
                          ? "border-red-400 focus:ring-red-400/20"
                          : "border-ink-900/10 focus:border-gold-400 focus:ring-gold-400/20 dark:border-white/10",
                      )}
                    />
                    {errors.message && <p className="mt-1.5 text-xs font-semibold text-red-500">{errors.message}</p>}
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-4 border-t border-ink-900/8 pt-5 dark:border-white/10">
                    <p className="text-xs text-ink-400">بإرسالك النموذج توافق على سياسة الخصوصية. لا رسائل مزعجة، أبدًا.</p>
                    <button
                      type="submit"
                      className="group flex items-center gap-3 rounded-2xl bg-gradient-to-l from-gold-500 to-gold-400 px-8 py-3.5 text-base font-bold text-ink-950 shadow-lg shadow-gold-500/25 transition-all hover:shadow-xl hover:shadow-gold-500/40"
                    >
                      أرسل الطلب
                      <Send className="h-5 w-5 transition-transform group-hover:-translate-x-1 group-hover:-translate-y-0.5" />
                    </button>
                  </div>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
