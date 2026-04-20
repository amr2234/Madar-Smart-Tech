import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowLeft, ArrowRight } from "lucide-react";
import heroVideo from "@/assets/saudi-tech-hero.mp4";

interface HeroProps {
  lang: "ar" | "en";
}

export default function Hero({ lang }: HeroProps) {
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

      <div className="container mx-auto px-4 md:px-8 z-10 relative pt-20">
        <div className={`max-w-4xl mx-auto text-center text-white`}>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <span className="inline-block py-2 px-6 rounded-full bg-white/10 border border-white/20 text-secondary backdrop-blur-md text-sm font-bold tracking-widest uppercase mb-10">
              {t.badge}
            </span>
          </motion.div>
          
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="text-6xl md:text-8xl font-serif font-bold leading-[1.1] mb-8 drop-shadow-lg"
          >
            {isAr ? (
              <>نمكن <span className="gradient-text">رؤية 2030</span><br/>بأحدث التقنيات</>
            ) : (
              <>Empowering <span className="gradient-text">Vision 2030</span><br/>with Modern Tech</>
            )}
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
            className="text-xl md:text-2xl text-white/90 mb-12 max-w-2xl mx-auto leading-relaxed font-light drop-shadow-md"
          >
            {t.subtext}
          </motion.p>
          
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6, ease: "easeOut" }}
            className="flex flex-col sm:flex-row gap-6 justify-center"
          >
            <Button size="lg" className="bg-secondary hover:bg-secondary/90 text-secondary-foreground font-bold px-10 h-16 text-lg rounded-2xl shadow-2xl shadow-secondary/20 transition-all hover:scale-105">
              {t.primaryCTA} {isAr ? <ArrowLeft className="mr-2 w-5 h-5" /> : <ArrowRight className="ml-2 w-5 h-5" />}
            </Button>
            <Button size="lg" variant="outline" className="border-white/30 text-white hover:bg-white/10 hover:border-white/60 h-16 text-lg backdrop-blur-md rounded-2xl transition-all">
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
