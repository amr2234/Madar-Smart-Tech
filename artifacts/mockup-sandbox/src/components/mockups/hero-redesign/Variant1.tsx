import './_group.css';
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowLeft, ArrowRight } from "lucide-react";
import heroVideo from "@/assets/saudi-tech-hero.mp4";

interface HeroProps {
  lang?: "ar" | "en";
}

export function Variant1({ lang = "ar" }: HeroProps) {
  const isAr = lang === "ar";

  const content = {
    ar: {
      badge: "الريادة في التكنولوجيا",
      title: "نبني المستقبل الرقمي للمملكة",
      vision: "رؤية 2030",
      description: "حلول برمجية متطورة تلبي تطلعات المؤسسات والجهات الحكومية في المملكة العربية السعودية، نحو تحول رقمي مستدام ومبتكر.",
      primaryCta: "ابدأ التحول الرقمي",
      secondaryCta: "اكتشف خدماتنا",
      stats: [
        { value: "+١٥٠", label: "مشروع ناجح" },
        { value: "٩٩٪", label: "نسبة الرضا" },
        { value: "+٥٠", label: "خبير تقني" }
      ]
    },
    en: {
      badge: "Tech Leadership",
      title: "Building the Kingdom's Digital Future",
      vision: "Vision 2030",
      description: "Advanced software solutions meeting the aspirations of enterprises and government entities in Saudi Arabia, towards sustainable digital transformation.",
      primaryCta: "Start Digital Transformation",
      secondaryCta: "Explore Services",
      stats: [
        { value: "150+", label: "Successful Projects" },
        { value: "99%", label: "Satisfaction Rate" },
        { value: "50+", label: "Tech Experts" }
      ]
    }
  };

  const t = content[lang];

  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden bg-background" dir={isAr ? "rtl" : "ltr"}>
      {/* Editorial Split Layout - Text Left/Right, Image/Video Offset */}
      <div className="absolute inset-0 w-full h-full pointer-events-none flex flex-col lg:flex-row">
         <div className={`w-full lg:w-1/2 h-full bg-background relative z-10 ${isAr ? 'order-2' : 'order-1'}`} />
         <div className={`w-full lg:w-1/2 h-full relative ${isAr ? 'order-1' : 'order-2'}`}>
            <div className="absolute inset-0 bg-primary/20 mix-blend-multiply z-10" />
            <video
              autoPlay
              muted
              loop
              playsInline
              className="absolute inset-0 w-full h-full object-cover"
            >
              <source src={heroVideo} type="video/mp4" />
            </video>
            {/* Gradient mask to blend video into solid color */}
            <div className={`absolute inset-0 bg-gradient-to-${isAr ? 'r' : 'l'} from-background via-background/80 to-transparent z-10 hidden lg:block`} />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-transparent z-10 lg:hidden block" />
         </div>
      </div>

      {/* Decorative Grid Lines - Architectural feel */}
      <div className="absolute inset-0 pointer-events-none z-10 opacity-10 hidden lg:block">
        <div className="w-full h-[1px] bg-foreground absolute top-1/4" />
        <div className="w-full h-[1px] bg-foreground absolute top-3/4" />
        <div className="h-full w-[1px] bg-foreground absolute left-1/4" />
        <div className="h-full w-[1px] bg-foreground absolute right-1/4" />
      </div>

      <div className="container relative z-20 mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-0">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          <motion.div 
            className={`col-span-1 lg:col-span-7 ${isAr ? 'lg:pl-12' : 'lg:pr-12'}`}
            initial={{ opacity: 0, x: isAr ? 50 : -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            {/* Badge */}
            <div className="inline-flex items-center space-x-2 space-x-reverse mb-6">
              <span className="h-px w-8 bg-secondary" />
              <span className="text-sm font-medium tracking-widest text-secondary uppercase uppercase-ar">
                {t.badge}
              </span>
            </div>

            {/* Editorial Headline */}
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-foreground leading-[1.1] tracking-tight mb-6 font-serif-ar">
              {isAr ? (
                <>نبني <span className="text-transparent bg-clip-text bg-gradient-to-r from-secondary to-primary italic">المستقبل</span><br/> الرقمي للمملكة</>
              ) : (
                <>Building the <span className="text-transparent bg-clip-text bg-gradient-to-r from-secondary to-primary italic">Digital</span><br/> Future</>
              )}
            </h1>

            <p className="text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl leading-relaxed font-light">
              {t.description}
            </p>

            {/* CTA Group */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="rounded-none bg-foreground text-background hover:bg-secondary hover:text-secondary-foreground transition-all duration-300 h-14 px-8 text-base">
                {t.primaryCta}
                {isAr ? <ArrowLeft className="mr-2 h-5 w-5" /> : <ArrowRight className="ml-2 h-5 w-5" />}
              </Button>
              <Button size="lg" variant="outline" className="rounded-none border-foreground/20 hover:bg-foreground/5 transition-all duration-300 h-14 px-8 text-base bg-background/50 backdrop-blur-sm">
                {t.secondaryCta}
              </Button>
            </div>
          </motion.div>

          <motion.div 
            className="col-span-1 lg:col-span-5 flex flex-col justify-center mt-12 lg:mt-0"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          >
            {/* High-end Stats Grid aligned to editorial layout */}
            <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-8 lg:gap-12 bg-background/80 lg:bg-transparent backdrop-blur-md lg:backdrop-blur-none p-6 lg:p-0 border border-border/50 lg:border-none">
               {t.stats.map((stat, idx) => (
                 <div key={idx} className="lg:border-l-2 lg:border-secondary/30 lg:pl-8 lg:py-4 lg:rtl:border-l-0 lg:rtl:border-r-2 lg:rtl:pl-0 lg:rtl:pr-8 text-center lg:text-start">
                    <div className="text-4xl lg:text-5xl font-light text-foreground mb-2 font-serif-ar">{stat.value}</div>
                    <div className="text-sm text-muted-foreground uppercase tracking-wider">{stat.label}</div>
                 </div>
               ))}
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}