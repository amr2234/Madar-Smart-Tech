import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Play } from "lucide-react";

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
      {/* Instant CSS Animated Background (0s load time) */}
      <div className="absolute inset-0 z-0 bg-[#050A08] overflow-hidden">
        {/* Subtle grid pattern */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)]" />
        
        {/* Slow moving ambient glows */}
        <motion.div 
          animate={{ 
            x: [0, 50, 0],
            y: [0, -30, 0],
            scale: [1, 1.1, 1],
            opacity: [0.3, 0.5, 0.3]
          }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/4 left-1/4 w-[30rem] h-[30rem] bg-primary/20 rounded-full mix-blend-screen filter blur-[120px]" 
        />
        
        <motion.div 
          animate={{ 
            x: [0, -50, 0],
            y: [0, 30, 0],
            scale: [1, 1.2, 1],
            opacity: [0.2, 0.4, 0.2]
          }}
          transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-1/4 right-1/4 w-[30rem] h-[30rem] bg-secondary/10 rounded-full mix-blend-screen filter blur-[120px]" 
        />
        
        {/* Vignette overlay */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,#050A08_100%)]" />
        <div className="absolute inset-0 bg-black/20" />
      </div>

      <div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center text-center justify-center h-full pt-16">
        <div className="max-w-4xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="inline-flex items-center space-x-2 space-x-reverse px-4 py-1.5 rounded-full border border-white/10 bg-white/5 text-white mb-8 backdrop-blur-md"
          >
            <span className="relative flex h-2 w-2 mr-2 rtl:ml-2 rtl:mr-0">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-secondary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-secondary"></span>
            </span>
            <span className="text-sm font-medium tracking-wide text-white/90">{t.badge}</span>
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
            className="text-xl md:text-2xl text-white/80 mb-12 max-w-2xl mx-auto leading-relaxed font-light drop-shadow-md"
          >
            {t.description}
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.6, ease: "easeOut" }}
            className="flex flex-col sm:flex-row gap-4 justify-center w-full sm:w-auto"
          >
            <Button size="lg" className="rounded-full bg-primary hover:bg-primary/90 text-primary-foreground h-14 px-10 text-lg shadow-[0_4px_20px_rgba(5,150,105,0.4)] transition-all font-medium border-0">
              {t.primaryCta}
            </Button>
            <Button size="lg" variant="outline" className="rounded-full border-white/20 bg-white/5 hover:bg-white/10 hover:text-white text-white h-14 px-10 text-lg backdrop-blur-md transition-all font-medium">
              <Play className={`w-5 h-5 ${isAr ? 'ml-2' : 'mr-2'} opacity-80`} />
              {t.secondaryCta}
            </Button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
