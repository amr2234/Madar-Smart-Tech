import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowLeft, ArrowRight, MapPin } from "lucide-react";
import heroVideo from "@/assets/hero-video-new.mp4";

export default function Hero({ lang }: { lang: "ar" | "en" }) {
  const ar = lang === "ar";
  const t = ar ? {
    badge: "شركة تقنية سعودية · الرياض", title: "نبني التقنية التي تدفع أعمالك إلى الأمام",
    desc: "نحوّل الأفكار والتحديات التشغيلية إلى منصات رقمية آمنة وسريعة وقابلة للنمو—مصممة للسوق السعودي، بمعايير عالمية.", primary: "ابدأ مشروعك معنا", secondary: "استكشف خدماتنا"
  } : {
    badge: "Saudi technology company · Riyadh", title: "Technology built to move your business forward",
    desc: "We turn ideas and operational challenges into secure, fast and scalable digital products—designed for the Saudi market and built to global standards.", primary: "Start a project", secondary: "Explore services"
  };
  const go = (id: string) => document.querySelector(id)?.scrollIntoView({behavior:"smooth"});
  return <section className="relative flex h-[100svh] min-h-[700px] items-center overflow-hidden bg-slate-950 text-white">
    <div className="absolute inset-0"><video autoPlay loop muted playsInline preload="metadata" poster="/opengraph.jpg" className="h-full w-full object-cover"><source src={heroVideo} type="video/mp4" /></video><div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(1,18,15,.9),rgba(1,18,15,.5),rgba(0,0,0,.72))]" /><div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_35%,transparent,rgba(0,0,0,.4))]" /></div>
    <div className="container relative z-10 mx-auto px-5 pt-20 text-center">
      <motion.div initial={{opacity:0,y:15}} animate={{opacity:1,y:0}} className="mb-7 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm text-white/90 backdrop-blur-md"><MapPin className="h-4 w-4 text-emerald-300" />{t.badge}</motion.div>
      <motion.h1 initial={{opacity:0,y:24}} animate={{opacity:1,y:0}} transition={{duration:.8}} className="mx-auto mb-7 max-w-5xl text-4xl font-bold leading-[1.15] sm:text-6xl lg:text-7xl">{t.title}</motion.h1>
      <motion.p initial={{opacity:0,y:24}} animate={{opacity:1,y:0}} transition={{duration:.8,delay:.15}} className="mx-auto mb-10 max-w-3xl text-lg font-light leading-9 text-white/80 md:text-xl">{t.desc}</motion.p>
      <motion.div initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{delay:.3}} className="flex flex-col justify-center gap-3 sm:flex-row">
        <Button size="lg" onClick={() => go("#contact")} className="h-14 rounded-full bg-emerald-400 px-8 font-bold text-emerald-950 hover:bg-emerald-300">{t.primary}{ar ? <ArrowLeft /> : <ArrowRight />}</Button>
        <Button size="lg" variant="outline" onClick={() => go("#services")} className="h-14 rounded-full border-white/30 bg-white/5 px-8 text-white hover:bg-white/10 hover:text-white">{t.secondary}</Button>
      </motion.div>
    </div>
  </section>;
}
