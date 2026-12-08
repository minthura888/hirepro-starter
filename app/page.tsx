"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ShieldCheck,
  Rocket,
  Star,
  Globe2,
  CheckCircle,
  Smartphone,
  Monitor,
  IdCard,
  Users,
  Lightbulb,
  ChevronDown,
} from "lucide-react";
import ApplicationForm from "./components/ApplicationForm";

const categories = [
  { name: "التصميم", icon: <Star className="h-5 w-5" aria-hidden /> },
  { name: "التسويق", icon: <Rocket className="h-5 w-5" aria-hidden /> },
  { name: "العمليات", icon: <Globe2 className="h-5 w-5" aria-hidden /> },
  { name: "خدمة العملاء", icon: <ShieldCheck className="h-5 w-5" aria-hidden /> },
  { name: "المبيعات", icon: <Star className="h-5 w-5" aria-hidden /> },
  { name: "المحتوى", icon: <Star className="h-5 w-5" aria-hidden /> },
];

export default function Page() {
  return (
    <div className="min-h-screen w-full bg-[var(--page)] text-[var(--text)]">
      <div className="border-b border-[#f3d3c4] bg-[#fff0e8] px-3 py-1.5 text-center text-[11px] leading-snug text-[#8f5a43] sm:text-xs">
        <span className="font-semibold text-[var(--brand)]">جديد:</span>{" "}
        فرص عمل مرنة عبر الإنترنت — بدون رسوم تقديم.
      </div>

      <header className="sticky top-0 z-30 border-b border-[#f1ddd4] bg-[#fffaf7]/95 backdrop-blur-xl">
        <div className="container-page flex h-14 items-center justify-between gap-3 sm:h-16">
          <div className="flex items-center gap-2.5">
            <div className="grid h-8 w-8 place-items-center rounded-lg bg-[var(--brand)] font-black text-[#ffffff] shadow-lg shadow-yellow-500/10 sm:h-9 sm:w-9 sm:rounded-xl">HP</div>
            <span className="font-semibold tracking-tight text-[#4a312a]">HirePro</span>
          </div>
          <nav className="hidden items-center gap-6 text-sm text-[#7e6a63] md:flex">
            <a href="#how" className="nav-link">كيف يعمل؟</a>
            <a href="#jobs" className="nav-link">الفرص</a>
            <a href="#req" className="nav-link">الشروط</a>
            <a href="#faq" className="nav-link">الأسئلة الشائعة</a>
          </nav>
          <Link href="#apply" className="btn-primary whitespace-nowrap px-4 py-2.5 text-sm sm:px-5">قدّم الآن</Link>
        </div>
      </header>

      <main>
        <section className="border-b border-[#f2ddd4] bg-[radial-gradient(circle_at_top_right,_rgba(249,115,22,0.13),_transparent_42%)]">
          <div className="mx-auto max-w-4xl px-4 py-5 sm:px-6 sm:py-7 md:py-8">
            <div className="mb-2 inline-flex items-center gap-2 rounded-full border border-[#f2c7b2] bg-[#fff0e8] px-2.5 py-1 text-[11px] font-medium text-[#8f5a43] sm:text-xs">
              <span aria-hidden>🇪🇬</span> مصر
            </div>
            <h1 className="text-3xl font-bold leading-tight tracking-tight text-[#3f2d28] sm:text-4xl md:text-5xl">
              ابدأ <span className="text-[var(--brand)]">اليوم</span>
            </h1>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#7b6962] sm:mt-3 sm:text-base md:text-lg">
              اعمل عن بُعد بمرونة. اكتشف فرص العمل عبر الإنترنت التي تناسب جدولك اليومي.
            </p>
            <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1.5 text-xs text-[#826f68] sm:mt-4 sm:text-sm">
              <HeroPoint text="بدون رسوم تقديم" />
              <HeroPoint text="خطوات تقديم بسيطة" />
              <HeroPoint text="فرص عمل مرنة" />
            </div>
          </div>
        </section>

        <section className="container-page py-4 sm:py-6"><ApplicationForm /></section>

        <section id="how" className="section-compact border-t border-[#f1ddd4]">
          <div className="container-page">
            <SectionHeading eyebrow="المجالات" title="اكتشف الفرص حسب المجال" description="تعرّف على خيارات العمل المرن في مختلف المجالات." />
            <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
              {categories.map((category) => (
                <div key={category.name} className="card-like flex items-center gap-2.5 px-3 py-3.5 transition hover:-translate-y-0.5 hover:border-[#f2b58f]">
                  <div className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-[#fff0e8] text-[var(--brand)]">{category.icon}</div>
                  <span className="text-sm font-medium text-[#4f3831]">{category.name}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="jobs" className="section-compact bg-[var(--surface-soft)]">
          <div className="container-page">
            <SectionHeading eyebrow="أنماط العمل" title="خيارات الدوام الجزئي والكامل" description="اختر نظام العمل المرن الأنسب لجدولك." />
            <div className="mt-5 grid gap-4 lg:grid-cols-3">
              <Card title="دوام جزئي">
                <ul className="space-y-2.5 text-sm leading-relaxed text-[#735f58]">
                  <li>فرصة لكسب حوالي <strong>200–1350 جنيه مصري يوميًا</strong> حسب نوع المهام وإتمامها</li>
                  <li>خيارات دفع يومية بعد إتمام المهام</li>
                  <li>عمل مرن عادةً لمدة <strong>1–3 ساعات</strong> يوميًا</li>
                  <li>يمكنك إتمام المهام عبر الإنترنت باستخدام هاتفك الذكي</li>
                  <li>المهارات الرقمية الأساسية ميزة إضافية</li>
                  <li>إمكانية العمل من المنزل بمرونة</li>
                </ul>
              </Card>
              <Card title="دوام كامل">
                <ul className="space-y-2.5 text-sm leading-relaxed text-[#735f58]">
                  <li>فرصة لكسب <strong>2300 جنيه مصري أو أكثر يوميًا</strong> حسب نوع المهام وإتمامها</li>
                  <li>قد تختلف ساعات العمل حسب نوع المهام</li>
                  <li>يمكن إتمام المهام عبر الإنترنت باستخدام الهاتف الذكي</li>
                  <li>المهارات الرقمية الأساسية ميزة إضافية</li>
                  <li>مرونة العمل من المنزل</li>
                </ul>
              </Card>
              <Card title="عمل مرن وفرص إضافية">
                <ul className="space-y-3 text-sm leading-relaxed text-[#735f58]">
                  <li><strong>مشاركة مرنة:</strong> اختر المهام المتاحة حسب وقتك ومدى ملاءمتها لك.</li>
                  <li><strong>فرص طويلة الأمد:</strong> قد تتيح المشاركة المنتظمة خيارات جديدة للمهام.</li>
                  <li><strong>فرص إضافية:</strong> قد تتوفر مهام إضافية حسب الأهلية والبرامج المتاحة.</li>
                </ul>
              </Card>
            </div>
          </div>
        </section>

        <section className="section-compact">
          <div className="mx-auto max-w-4xl px-4 sm:px-6">
            <div className="overflow-hidden rounded-2xl border border-[#efc5af] bg-gradient-to-br from-[#fff0e8] via-[#fffaf7] to-[#fff4ee] p-6 shadow-xl shadow-orange-100/50 sm:p-7">
              <p className="text-sm font-semibold text-[var(--brand)]">اعثر على الفرصة المناسبة لك</p>
              <h3 className="mt-1 text-2xl font-bold text-[#3f2d28] sm:text-3xl">اعمل من المنزل</h3>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#78655f] sm:text-base">استفد من الفرص المرنة ونظّم وقتك وأتمّ المهام المناسبة لك عبر الإنترنت.</p>
              <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
                <Stat number="183,2+" label="طلب تقديم" />
                <Stat number="12.500+" label="مهمة" />
                <Stat number="300+" label="الفريق" />
                <Stat number="4,81" label="الرضا" />
              </div>
            </div>
          </div>
        </section>

        <section id="req" className="section-compact border-y border-[#f1ddd4] bg-[var(--surface-soft)]">
          <div className="container-page">
            <SectionHeading eyebrow="الشروط" title="ما تحتاج إليه" description="الشروط الأساسية بسيطة وواضحة." />
            <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              <Req icon={<Smartphone className="h-5 w-5" />} text="عمل مرن عبر الإنترنت باستخدام هاتفك الذكي" />
              <Req icon={<Monitor className="h-5 w-5" />} text="هاتف ذكي واتصال بالإنترنت" />
              <Req icon={<IdCard className="h-5 w-5" />} text="يجب ألا يقل عمر المتقدم عن 23 عامًا" />
              <Req icon={<Users className="h-5 w-5" />} text="للأشخاص المؤهلين الذين يستوفون الشروط" />
              <Req icon={<Lightbulb className="h-5 w-5" />} text="المهارات الرقمية الأساسية ميزة إضافية" />
            </div>
          </div>
        </section>

        <section id="why" className="section-compact">
          <div className="container-page grid gap-4 lg:grid-cols-3">
            {[
              { icon: <ShieldCheck className="h-5 w-5" />, title: "خطوات تقديم منظمة", desc: "خطوات بسيطة لإرسال طلبك والتحقق منه." },
              { icon: <Rocket className="h-5 w-5" />, title: "بداية سهلة", desc: "بعد التقديم يحصل المتقدمون المؤهلون على معلومات إضافية عن الفرص المتاحة." },
              { icon: <Star className="h-5 w-5" />, title: "فرص مرنة", desc: "قد تختلف الخيارات المتاحة حسب الأهلية ونوع العمل ومدى التوفر." },
            ].map((feature) => (
              <div key={feature.title} className="card-like p-5">
                <div className="mb-3 grid h-10 w-10 place-items-center rounded-xl bg-[#fff0e8] text-[var(--brand)]">{feature.icon}</div>
                <p className="font-semibold text-[#4a342d]">{feature.title}</p>
                <p className="mt-2 text-sm leading-relaxed text-[#78655f]">{feature.desc}</p>
              </div>
            ))}
          </div>
        </section>

        <FAQSection />

        <section className="border-t border-[#f3d3c4] bg-[#fff0e8] py-9 sm:py-10">
          <div className="container-page flex flex-col items-start justify-between gap-5 md:flex-row md:items-center">
            <div>
              <h3 className="m-0 text-2xl font-semibold text-[#3f2d28]">هل أنت مستعد للتقديم؟</h3>
              <p className="mt-2 max-w-2xl text-sm text-[#735f58]">املأ النموذج. بعد إرساله بنجاح يمكنك متابعة طلبك عبر تيليجرام.</p>
            </div>
            <Link href="#apply" className="btn-primary whitespace-nowrap px-6">قدّم الآن</Link>
          </div>
        </section>
      </main>

      <footer className="border-t border-[#efd8cd] bg-[#fff4ee] py-8">
        <div className="container-page grid gap-7 text-sm text-[#8b766f] sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="mb-3 grid h-10 w-10 place-items-center rounded-xl bg-[var(--brand)] font-black text-[#ffffff]">HP</div>
            <p className="text-sm leading-relaxed text-[#8b766f]">يساعدك HirePro على اكتشاف فرص العمل المرن عن بُعد.</p>
          </div>
          <Column title="الشركة" items={["من نحن", "الوظائف", "المدونة"]} />
          <Column title="الدعم" items={["المساعدة", "الأمان", "اتصل بنا"]} />
          <Column title="الشؤون القانونية" items={["الشروط", "الخصوصية", "ملفات تعريف الارتباط"]} />
        </div>
        <div className="mt-6 text-center text-xs text-[#9a8178]">© {new Date().getFullYear()} HirePro, Inc. جميع الحقوق محفوظة.</div>
      </footer>
    </div>
  );
}

function HeroPoint({ text }: { text: string }) {
  return <span className="inline-flex items-center gap-2"><CheckCircle className="h-4 w-4 text-[var(--brand)]" />{text}</span>;
}

function SectionHeading({ eyebrow, title, description }: { eyebrow: string; title: string; description: string }) {
  return <div className="max-w-3xl"><p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--brand)]">{eyebrow}</p><h2 className="mt-1 text-2xl font-bold text-[#3f2d28] sm:text-3xl">{title}</h2><p className="mt-2 text-sm leading-relaxed text-[#7e6a63] sm:text-base">{description}</p></div>;
}

function Card({ title, children }: { title: string; children: React.ReactNode }) {
  return <div className="card-like p-5"><p className="mb-3 text-base font-bold text-[var(--brand)]">{title}</p>{children}</div>;
}

function Stat({ number, label }: { number: string; label: string }) {
  return <div className="rounded-xl border border-[#efd2c3] bg-white/80 p-3"><div className="text-xl font-semibold text-[#3f2d28] sm:text-2xl">{number}</div><div className="mt-1 text-[10px] tracking-widest text-[#8b766f]">{label}</div></div>;
}

function Req({ icon, text }: { icon: React.ReactNode; text: string }) {
  return <div className="card-like flex items-center gap-3 p-4"><div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-[#fff0e8] text-[var(--brand)]">{icon}</div><p className="text-sm leading-snug text-[#6f5a53]">{text}</p></div>;
}

function Column({ title, items }: { title: string; items: string[] }) {
  return <div><p className="mb-2 font-semibold text-[#4e3932]">{title}</p><ul className="space-y-1.5">{items.map((item) => <li key={item}><a className="footer-link" href="#">{item}</a></li>)}</ul></div>;
}

function FAQSection() {
  const items = [
    { q: "من يمكنه التقديم؟", a: "يمكن للمتقدمين المؤهلين الذين تبلغ أعمارهم 23 عامًا أو أكثر ولديهم هاتف ذكي واتصال بالإنترنت التقديم." },
    { q: "هل العمل عن بُعد؟", a: "نعم. يمكن إتمام المهام المناسبة عبر الإنترنت من مكان يتوفر فيه اتصال مستقر بالإنترنت." },
    { q: "كيف يمكنني التقديم؟", a: "املأ النموذج وأرسله. بعد الإرسال بنجاح سيظهر زر للمتابعة عبر تيليجرام." },
    { q: "ماذا يحدث بعد التقديم؟", a: "يتم التحقق من البيانات ويحصل المتقدمون المؤهلون على معلومات إضافية عن الفرص المتاحة." },
    { q: "ما مدى مرونة ساعات العمل؟", a: "تختلف الساعات حسب نوع العمل والمهام المتاحة ونظام العمل المختار." },
  ];

  return (
    <section id="faq" className="section-compact border-t border-[#f1ddd4] bg-[var(--surface-soft)]">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <SectionHeading eyebrow="الأسئلة الشائعة" title="الأسئلة المتكررة" description="إجابات عن أهم الأسئلة المتعلقة بخطوات التقديم." />
        <div className="mt-5 space-y-2.5">{items.map((item, index) => <FAQItem key={index} q={item.q} a={item.a} />)}</div>
      </div>
    </section>
  );
}

function FAQItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className={`overflow-hidden rounded-xl border bg-[var(--surface)] transition ${open ? "border-[#f2a97d]" : "border-[#f0d9cf]"}`}>
      <button type="button" className="flex w-full items-center justify-between gap-4 p-4 text-start" onClick={() => setOpen(!open)} aria-expanded={open}>
        <span className="font-semibold text-[#4a342d]">{q}</span>
        <ChevronDown className={`h-5 w-5 shrink-0 text-[var(--brand)] transition-transform ${open ? "rotate-180" : ""}`} />
      </button>
      {open && <div className="border-t border-[#efd8cd] px-4 pb-4 pt-3 text-sm leading-relaxed text-[#78655f]">{a}</div>}
    </div>
  );
}
