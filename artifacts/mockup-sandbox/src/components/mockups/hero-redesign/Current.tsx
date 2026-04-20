import './_group.css';
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowLeft, ArrowRight } from "lucide-react";
import heroVideo from "@/assets/saudi-tech-hero.mp4";

interface HeroProps {
  lang: "ar" | "en";
}

export function Current({ lang = "ar" }: HeroProps) {
  const isAr = lang === "ar";

  const content = {
    ar: {
      badge: "نصنع المستقبل الرقمي للمملكة",
      title: "نمكن رؤية 2030 بأحدث التقنيات",
      subtext: "الريادة للتقنية هي شريككم الاستراتيجي لتطوير برمجيات المؤسسات وحلول الذكاء الاصطناعي التي تعزز الابتكار والنمو الوطني.",
      primaryCTA: "ابدأ رحلتك معنا",
      secondaryCTA: "اكتشف خدماتنا"
    },
    en: {
      badge: "Crafting the Kingdom's Digital Future",
      title: "Empowering Vision 2030 with Modern Tech",
      subtext: "Al-Riyadah Tech is your strategic partner for enterprise software and AI solutions that drive innovation and national growth.",
      primaryCTA: "Start Your Journey",
      secondaryCTA: "Discover Services"
    }
  };

  const t = content[lang];

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-black">
      {/* Video Background with overlay */}
      <div className="absolute inset-0 z-0 bg-black">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover opacity-50"
        >
          <source src={heroVideo} type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/40 to-black/90" />
        <div className="absolute inset-0 bg-primary/30 mix-blend-multiply" />
      </div>

      <div className="container mx-auto px-4 md:px-8 z-10 relative pt-32 pb-20 min-h-screen flex flex-col justify-center">
        <div className={`max-w-5xl mx-auto text-center text-white relative`}>
          {/* Decorative glowing orbs behind text */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-primary/20 blur-[120px] rounded-full pointer-events-none" />
          
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10"
          >
            <div className="inline-flex items-center gap-2 py-2 px-6 rounded-full bg-white/10 border border-white/20 backdrop-blur-md mb-10 shadow-[0_4px_20px_rgba(0,0,0,0.2)]">
              <span className="w-2 h-2 rounded-full bg-secondary animate-pulse" />
              <span className="text-secondary text-sm font-bold tracking-widest uppercase">
                {t.badge}
              </span>
            </div>
          </motion.div>
          
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-serif font-bold leading-[1.05] mb-8 drop-shadow-2xl relative z-10"
          >
            {isAr ? (
              <>نمكن <span className="gradient-text-light relative inline-block">
                  رؤية 2030
                  <motion.span 
                    className="absolute -bottom-2 left-0 w-full h-[3px] bg-gradient-to-r from-transparent via-secondary to-transparent"
                    initial={{ scaleX: 0, opacity: 0 }}
                    animate={{ scaleX: 1, opacity: 1 }}
                    transition={{ delay: 1.2, duration: 1.5, ease: "circOut" }}
                  />
                </span><br/>بأحدث التقنيات</>
            ) : (
              <>Empowering <span className="gradient-text-light relative inline-block">
                  Vision 2030
                  <motion.span 
                    className="absolute -bottom-2 left-0 w-full h-[3px] bg-gradient-to-r from-transparent via-secondary to-transparent"
                    initial={{ scaleX: 0, opacity: 0 }}
                    animate={{ scaleX: 1, opacity: 1 }}
                    transition={{ delay: 1.2, duration: 1.5, ease: "circOut" }}
                  />
                </span><br/>with Modern Tech</>
            )}
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="text-xl md:text-2xl text-white/90 mb-14 max-w-3xl mx-auto leading-relaxed font-light drop-shadow-md relative z-10"
          >
            {t.subtext}
          </motion.p>
          
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col sm:flex-row gap-6 justify-center items-center relative z-10"
          >
            <Button size="lg" className="bg-secondary hover:bg-secondary/90 text-secondary-foreground font-bold px-10 h-16 text-lg rounded-full shadow-[0_0_30px_-5px_rgba(250,204,21,0.4)] transition-all hover:scale-105 hover:shadow-[0_0_40px_-5px_rgba(250,204,21,0.6)] w-full sm:w-auto">
              {t.primaryCTA} {isAr ? <ArrowLeft className="mr-3 w-5 h-5" /> : <ArrowRight className="ml-3 w-5 h-5" />}
            </Button>
            <Button size="lg" variant="outline" className="border-white/30 text-white hover:bg-white/10 hover:border-white/60 h-16 px-10 text-lg backdrop-blur-md rounded-full transition-all w-full sm:w-auto">
              {t.secondaryCTA}
            </Button>
          </motion.div>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 1 }}
        className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4"
      >
        <div className="w-6 h-10 border-2 border-white/20 rounded-full flex justify-center p-1">
          <motion.div 
            animate={{ y: [0, 12, 0] }}
            transition={{ repeat: Infinity, duration: 2 }}
            className="w-1.5 h-1.5 bg-secondary rounded-full"
          />
        </div>
      </motion.div>
    </section>
  );
}
