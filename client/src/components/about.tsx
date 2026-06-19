import { motion } from "framer-motion";
import { CheckCircle2, Compass, Layers3, ShieldCheck } from "lucide-react";

export default function About({ lang = "ar" }: { lang?: "ar" | "en" }) {
  const ar = lang === "ar";
  const t = ar ? {
    eyebrow:"عن مدار", title:"شريك تقني قريب من أعمالك وطموحك",
    body:"من مقرنا في الرياض، نعمل مع المنشآت السعودية لبناء منتجات رقمية تحل مشكلات حقيقية وتحقق نتائج قابلة للقياس. نجمع بين فهم السوق المحلي، والتصميم المتمحور حول المستخدم، والهندسة البرمجية المتينة.",
    promise:"نبدأ بفهم الهدف، ثم نصمم ونطوّر ونطلق، ونبقى معك بعد الإطلاق للتحسين والنمو.",
    items:["فريق محلي وتواصل مباشر","تجربة عربية وإنجليزية متقنة","أمن وجودة من مرحلة التصميم","تسليم مرحلي وشفافية كاملة"]
  } : {
    eyebrow:"About Madar", title:"A technology partner close to your business and ambition",
    body:"From Riyadh, we work with Saudi organizations to build digital products that solve real problems and deliver measurable outcomes. We combine local market understanding, user-centered design and solid software engineering.",
    promise:"We understand the goal, design, build and launch—then stay alongside your team to improve and scale.",
    items:["Local team and direct communication","First-class Arabic and English UX","Security and quality by design","Incremental delivery and full transparency"]
  };
  const pillars = [{icon:Compass,n:ar?"نفهم":"Discover"},{icon:Layers3,n:ar?"نصمم ونبني":"Design & build"},{icon:ShieldCheck,n:ar?"نطلق ونطوّر":"Launch & grow"}];
  return <section id="about" className="relative overflow-hidden bg-white py-20 md:py-28">
    <div className="absolute -right-40 top-0 h-96 w-96 rounded-full bg-emerald-100/60 blur-3xl" />
    <div className="container relative mx-auto grid gap-14 px-5 lg:grid-cols-[.85fr_1.15fr] lg:items-center">
      <motion.div initial={{opacity:0,y:24}} whileInView={{opacity:1,y:0}} viewport={{once:true}} className="rounded-[2rem] bg-slate-950 p-7 text-white shadow-2xl md:p-10">
        <span className="text-sm font-semibold text-emerald-300">{ar ? "من الفكرة إلى أثر مستدام" : "From idea to lasting impact"}</span>
        <div className="mt-8 space-y-3">{pillars.map((p,i)=><div key={p.n} className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[.06] p-4"><span className="grid h-11 w-11 place-items-center rounded-xl bg-emerald-400/15 text-emerald-300"><p.icon /></span><span className="text-lg font-semibold">{String(i+1).padStart(2,"0")} · {p.n}</span></div>)}</div>
        <p className="mt-8 border-t border-white/10 pt-6 leading-8 text-white/65">{t.promise}</p>
      </motion.div>
      <motion.div initial={{opacity:0,y:24}} whileInView={{opacity:1,y:0}} viewport={{once:true}}>
        <p className="mb-4 font-bold text-emerald-700">{t.eyebrow}</p><h2 className="mb-7 max-w-2xl text-4xl font-bold leading-tight text-slate-950 md:text-5xl">{t.title}</h2><p className="mb-9 max-w-2xl text-lg leading-9 text-slate-600">{t.body}</p>
        <div className="grid gap-4 sm:grid-cols-2">{t.items.map(x=><div key={x} className="flex items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 p-4 font-medium text-slate-800"><CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-600" />{x}</div>)}</div>
      </motion.div>
    </div>
  </section>;
}
