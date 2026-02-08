import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowLeft, ArrowRight } from "lucide-react";
import heroVideo from "@/assets/hero-video.mp4";

interface HeroProps {
  lang: "ar" | "en";
}

export default function Hero({ lang }: HeroProps) {
  const isAr = lang === "ar";

  const content = {
    ar: {
      badge: "رائد حلول البرمجيات في المملكة",
      title: "نمكن رؤية 2030 بالتميز الرقمي",
      subtext: "نحن نبني برمجيات المؤسسات، تطبيقات الجوال، وحلول الذكاء الاصطناعي المصممة خصيصاً للسوق السعودي. شريكك الموثوق في التحول الرقمي.",
      primaryCTA: "ابدأ مشروعك معنا",
      secondaryCTA: "تواصل معنا"
    },
    en: {
      badge: "Leading Software Solutions in Saudi Arabia",
      title: "Empowering Vision 2030 with Digital Excellence",
      subtext: "We build world-class enterprise software, mobile applications, and AI solutions tailored for the Saudi market. Your trusted partner in digital transformation.",
      primaryCTA: "Start Your Project",
      secondaryCTA: "Contact Us"
    }
  };

  const t = content[lang];

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Video Background */}
      <div className="absolute inset-0 z-0">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover"
        >
          <source src={heroVideo} type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-r from-primary/90 to-primary/40 mix-blend-multiply" />
        <div className="absolute inset-0 bg-black/40" />
      </div>

      <div className="container mx-auto px-4 z-10 relative pt-20">
        <div className={`max-w-3xl text-white ${isAr ? "text-right" : "text-left"}`}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block py-1 px-3 rounded-full bg-secondary/20 border border-secondary/50 text-secondary-foreground backdrop-blur-sm text-sm font-semibold mb-6">
              {t.badge}
            </span>
          </motion.div>
          
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-5xl md:text-7xl font-serif font-bold leading-tight mb-6"
          >
            {isAr ? (
              <>نمكن <span className="text-secondary">رؤية 2030</span> بالتميز الرقمي</>
            ) : (
              <>Empowering <span className="text-secondary">Vision 2030</span> with Digital Excellence</>
            )}
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-lg md:text-xl text-gray-200 mb-8 max-w-2xl leading-relaxed"
          >
            {t.subtext}
          </motion.p>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <Button size="lg" className="bg-secondary hover:bg-secondary/90 text-secondary-foreground font-bold px-8 h-14 text-lg">
              {t.primaryCTA} {isAr ? <ArrowLeft className="mr-2 w-5 h-5" /> : <ArrowRight className="ml-2 w-5 h-5" />}
            </Button>
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10 hover:text-white h-14 text-lg backdrop-blur-sm">
              {t.secondaryCTA}
            </Button>
          </motion.div>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/50 flex flex-col items-center gap-2"
      >
        <span className="text-xs uppercase tracking-widest">{isAr ? "اسحب للأسفل" : "Scroll"}</span>
        <div className="w-[1px] h-12 bg-gradient-to-b from-white to-transparent" />
      </motion.div>
    </section>
  );
}
