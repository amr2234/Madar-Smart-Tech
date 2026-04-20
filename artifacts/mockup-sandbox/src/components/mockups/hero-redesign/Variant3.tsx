import './_group.css';
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowLeft, ArrowRight, Play, CheckCircle2, Activity, Shield } from "lucide-react";
import heroVideo from "@/assets/saudi-tech-hero.mp4";

interface HeroProps {
  lang?: "ar" | "en";
}

export function Variant3({ lang = "ar" }: HeroProps) {
  const isAr = lang === "ar";

  const content = {
    ar: {
      badge: "الحل الأمثل لقطاع الأعمال",
      title: "أداء استثنائي لنتائج غير مسبوقة",
      description: "صُممت منصتنا لتلبية احتياجات الشركات الكبرى والجهات الحكومية في المملكة، مع تركيز تام على الأمان والسرعة والاستقرار.",
      primaryCta: "ابدأ الآن",
      secondaryCta: "كيف نعمل",
      benefits: [
        "بنية تحتية سحابية متطورة",
        "دعم فني على مدار الساعة",
        "توافق كامل مع سياسات الأمن السيبراني"
      ]
    },
    en: {
      badge: "The Ultimate Enterprise Solution",
      title: "Exceptional Performance for Unprecedented Results",
      description: "Our platform is designed to meet the needs of large enterprises and government entities in the Kingdom, focusing on security, speed, and stability.",
      primaryCta: "Get Started",
      secondaryCta: "How It Works",
      benefits: [
        "Advanced cloud infrastructure",
        "24/7 technical support",
        "Full compliance with cybersecurity policies"
      ]
    }
  };

  const t = content[lang];

  return (
    <section className="relative min-h-[90vh] flex items-center bg-zinc-50 dark:bg-zinc-950 overflow-hidden" dir={isAr ? "rtl" : "ltr"}>
      <div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Content Side */}
          <motion.div 
            initial={{ opacity: 0, x: isAr ? 50 : -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-2xl"
          >
            <div className="inline-flex items-center px-4 py-2 rounded-full bg-emerald-100 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-300 text-sm font-medium mb-8">
               <span className="w-2 h-2 rounded-full bg-emerald-500 mr-2 rtl:ml-2 rtl:mr-0 animate-pulse"></span>
               {t.badge}
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-zinc-900 dark:text-zinc-50 leading-[1.15] mb-6">
              {t.title}
            </h1>

            <p className="text-lg md:text-xl text-zinc-600 dark:text-zinc-400 mb-8 leading-relaxed">
              {t.description}
            </p>

            <ul className="space-y-4 mb-10">
              {t.benefits.map((benefit, idx) => (
                <li key={idx} className="flex items-center text-zinc-700 dark:text-zinc-300 font-medium">
                  <CheckCircle2 className="w-5 h-5 text-emerald-500 mr-3 rtl:ml-3 rtl:mr-0 shrink-0" />
                  <span>{benefit}</span>
                </li>
              ))}
            </ul>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="bg-emerald-600 hover:bg-emerald-700 text-white h-14 px-8 rounded-xl shadow-lg shadow-emerald-600/20 transition-all hover:-translate-y-1 text-base">
                {t.primaryCta}
                {isAr ? <ArrowLeft className="mr-2 h-5 w-5" /> : <ArrowRight className="ml-2 h-5 w-5" />}
              </Button>
              <Button size="lg" variant="outline" className="h-14 px-8 rounded-xl border-zinc-300 dark:border-zinc-700 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-all text-zinc-700 dark:text-zinc-300 text-base bg-white dark:bg-zinc-900 shadow-sm">
                <Play className={`w-5 h-5 ${isAr ? 'ml-2' : 'mr-2'} text-emerald-600 dark:text-emerald-400`} />
                {t.secondaryCta}
              </Button>
            </div>
          </motion.div>

          {/* Visual Side: App Window Mockup */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative lg:ml-8 rtl:lg:mr-8 rtl:lg:ml-0"
          >
            {/* Soft glow behind the window */}
            <div className="absolute -inset-4 bg-gradient-to-tr from-emerald-500/30 to-blue-500/20 blur-3xl rounded-[3rem] -z-10" />
            
            {/* The Window Container mimicking an App UI */}
            <div className="relative rounded-3xl overflow-hidden border border-zinc-200 dark:border-zinc-800 shadow-2xl shadow-emerald-900/10 dark:shadow-black/40 bg-white dark:bg-black aspect-[4/3] flex flex-col">
               
               {/* App Window Header */}
               <div className="h-12 bg-zinc-100 dark:bg-zinc-900 border-b border-zinc-200 dark:border-zinc-800 flex items-center px-4 shrink-0">
                  <div className="flex gap-2">
                     <div className="w-3 h-3 rounded-full bg-red-400/80"></div>
                     <div className="w-3 h-3 rounded-full bg-amber-400/80"></div>
                     <div className="w-3 h-3 rounded-full bg-emerald-400/80"></div>
                  </div>
                  <div className="flex-1 text-center text-xs font-medium text-zinc-400">al-riyadah-platform.sa</div>
               </div>

               {/* Video Content inside App Window */}
               <div className="relative flex-1 bg-black">
                 <video
                   autoPlay
                   muted
                   loop
                   playsInline
                   className="absolute inset-0 w-full h-full object-cover opacity-80 mix-blend-screen"
                 >
                   <source src={heroVideo} type="video/mp4" />
                 </video>
                 
                 {/* UI Overlay mockup inside the video player */}
                 <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent flex flex-col justify-end p-6">
                    <div className="flex items-center justify-between backdrop-blur-xl bg-white/10 border border-white/20 p-4 rounded-2xl shadow-xl">
                       <div className="flex items-center gap-4">
                         <div className="w-10 h-10 rounded-full bg-emerald-500/20 flex items-center justify-center border border-emerald-500/30">
                           <Activity className="w-5 h-5 text-emerald-400" />
                         </div>
                         <div>
                           <div className="text-white font-bold text-sm">نظام المراقبة المباشر</div>
                           <div className="text-emerald-400 text-xs flex items-center mt-1">متصل ومحمي</div>
                         </div>
                       </div>
                       <div className="text-white/80 text-xs bg-white/10 px-3 py-1.5 rounded-lg border border-white/5">v2.4.1</div>
                    </div>
                 </div>
               </div>
            </div>
            
            {/* Decorative floating element */}
            <motion.div 
              animate={{ y: [0, -12, 0] }}
              transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }}
              className="absolute -bottom-6 -left-6 rtl:-left-auto rtl:-right-6 bg-white dark:bg-zinc-900 p-5 rounded-2xl shadow-2xl border border-zinc-100 dark:border-zinc-800 flex items-center gap-4 z-20"
            >
              <div className="w-12 h-12 rounded-xl bg-blue-50 dark:bg-blue-900/30 flex items-center justify-center shrink-0">
                <Shield className="w-6 h-6 text-blue-600 dark:text-blue-400" />
              </div>
              <div>
                <div className="text-xs text-zinc-500 dark:text-zinc-400 font-medium mb-1">حماية البيانات</div>
                <div className="font-bold text-zinc-900 dark:text-zinc-100 text-sm">تشفير من الدرجة العسكرية</div>
              </div>
            </motion.div>
            
          </motion.div>

        </div>
      </div>
    </section>
  );
}