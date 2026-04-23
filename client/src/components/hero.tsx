import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Play } from "lucide-react";
import heroVideo from "@/assets/hero-loop-hq.mp4";

interface HeroProps {
  lang: "ar" | "en";
}

export default function Hero({ lang }: HeroProps) {
  const isAr = lang === "ar";

  const content = {
    ar: {
      badge: "تقنية مستدامة",
      title: "منظومة رقمية متكاملة",
      description: "نقدم حلولاً برمجية مبتكرة تعتمد على الذكاء الاصطناعي وتحليل البيانات الضخمة لدعم رؤية المملكة 2030 وتمكين المؤسسات.",
      primaryCta: "تحدث مع خبرائنا",
      secondaryCta: "شاهد العرض",
    },
    en: {
      badge: "Sustainable Tech",
      title: "Integrated Digital Ecosystem",
      description: "Delivering innovative software solutions powered by AI and big data analytics to support Vision 2030 and empower enterprises.",
      primaryCta: "Talk to Experts",
      secondaryCta: "Watch Demo",
    }
  };

  const t = content[lang];

  return (
    <section className="relative h-screen flex flex-col justify-center overflow-hidden bg-black text-white" dir={isAr ? "rtl" : "ltr"}>
      {/* Background Video that covers the entire screen seamlessly */}
      <div className="absolute inset-0 z-0">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
        >
          <source src={heroVideo} type="video/mp4" />
        </video>
        
        {/* Subtle overlay to ensure text remains readable without obscuring the video */}
        <div className="absolute inset-0 bg-black/40" />
      </div>

      <div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center text-center justify-center h-full pt-16">
        <div className="max-w-4xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="inline-flex items-center space-x-2 space-x-reverse px-4 py-1.5 rounded-full border border-white/20 bg-white/10 text-white mb-8 backdrop-blur-md"
          >
            <span className="relative flex h-2 w-2 mr-2 rtl:ml-2 rtl:mr-0">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            <span className="text-sm font-medium tracking-wide">{t.badge}</span>
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
            className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight mb-6 font-serif-ar leading-[1.1] text-white drop-shadow-2xl"
          >
            {t.title}
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.4, ease: "easeOut" }}
            className="text-xl md:text-2xl text-white/90 mb-12 max-w-2xl mx-auto leading-relaxed font-light drop-shadow-md"
          >
            {t.description}
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.6, ease: "easeOut" }}
            className="flex flex-col sm:flex-row gap-4 justify-center w-full sm:w-auto"
          >
            <Button size="lg" className="rounded-full bg-emerald-500 hover:bg-emerald-400 text-black h-14 px-10 text-lg shadow-[0_0_30px_rgba(16,185,129,0.4)] transition-all font-bold">
              {t.primaryCta}
            </Button>
            <Button size="lg" variant="outline" className="rounded-full border-white/40 bg-black/20 hover:bg-white/10 hover:text-white text-white h-14 px-10 text-lg backdrop-blur-md transition-all">
              <Play className={`w-5 h-5 ${isAr ? 'ml-2' : 'mr-2'}`} />
              {t.secondaryCta}
            </Button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
