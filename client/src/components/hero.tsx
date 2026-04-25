import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Play } from "lucide-react";
import heroVideo from "@/assets/hero-video-new.mp4";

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
          preload="auto"
          className="absolute inset-0 w-full h-full object-cover"
        >
          <source src={heroVideo} type="video/mp4" />
        </video>
        
        {/* Gradient overlay to ensure text remains readable */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/50 to-black/70" />
      </div>

      <div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center text-center justify-center h-full pt-16">
        <div className="max-w-4xl mx-auto">
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight mb-6 font-serif-ar leading-[1.1] text-white drop-shadow-2xl"
          >
            {t.title}
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.3, ease: "easeOut" }}
            className="text-xl md:text-2xl text-white/90 mb-12 max-w-2xl mx-auto leading-relaxed font-light drop-shadow-md"
          >
            {t.description}
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.5, ease: "easeOut" }}
            className="flex flex-col sm:flex-row gap-4 justify-center w-full sm:w-auto"
          >
            <Button size="lg" className="rounded-full bg-primary hover:bg-primary/90 text-white h-14 px-10 text-lg shadow-[0_0_30px_rgba(16,185,129,0.4)] transition-all font-bold active:scale-95" aria-label={t.primaryCta}>
              {t.primaryCta}
            </Button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
