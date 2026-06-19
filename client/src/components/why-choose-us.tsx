import { motion } from "framer-motion";
import { Handshake, Languages, ShieldCheck, TrendingUp } from "lucide-react";

export default function WhyChooseUs({lang="ar"}:{lang?:"ar"|"en"}) { const ar=lang==="ar"; const reasons=ar?[
  [TrendingUp,"قيمة قبل التقنية","نربط كل قرار تقني بهدف تجاري أو تشغيلي واضح ويمكن قياسه."],
  [Languages,"مصمم للسعودية","تجربة عربية أصيلة، واتجاه RTL سليم، وفهم لتوقعات المستخدم المحلي."],
  [ShieldCheck,"الجودة والأمن أولاً","نختبر الأداء وسهولة الوصول والأمن ضمن دورة التطوير، لا بعد الإطلاق."],
  [Handshake,"شراكة طويلة المدى","تواصل واضح، نقل معرفة، ودعم مستمر يبقي منتجك في أفضل حالاته."]
]:[
  [TrendingUp,"Value before technology","Every technical decision ties back to a clear, measurable business or operational goal."],
  [Languages,"Designed for Saudi Arabia","Native Arabic UX, correct RTL behavior and an understanding of local expectations."],
  [ShieldCheck,"Quality and security first","Performance, accessibility and security are tested throughout delivery—not after launch."],
  [Handshake,"A long-term partnership","Clear communication, knowledge transfer and ongoing support keep your product healthy."]
]; return <section id="why-us" className="relative overflow-hidden bg-emerald-950 py-20 text-white md:py-28"><div className="absolute inset-0 opacity-[.06]" style={{backgroundImage:"radial-gradient(circle at 2px 2px,white 1px,transparent 0)",backgroundSize:"42px 42px"}}/><div className="container relative mx-auto px-5"><div className="mb-14 max-w-3xl"><p className="mb-4 font-bold text-emerald-300">{ar?"لماذا مدار؟":"Why Madar?"}</p><h2 className="text-4xl font-bold leading-tight md:text-5xl">{ar?"تنفيذ محكم. تواصل واضح. أثر يدوم.":"Rigorous delivery. Clear communication. Lasting impact."}</h2></div><div className="grid gap-px overflow-hidden rounded-3xl border border-white/10 bg-white/10 md:grid-cols-2 lg:grid-cols-4">{reasons.map(([Icon,title,desc],i)=><motion.article key={String(title)} initial={{opacity:0}} whileInView={{opacity:1}} viewport={{once:true}} transition={{delay:i*.08}} className="bg-emerald-950/95 p-7"><Icon className="mb-8 h-8 w-8 text-emerald-300"/><h3 className="mb-3 text-xl font-bold">{String(title)}</h3><p className="leading-7 text-white/65">{String(desc)}</p></motion.article>)}</div></div></section> }
