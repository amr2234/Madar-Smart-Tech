import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowLeft, ArrowRight, Play, Shield, Globe, Cpu } from "lucide-react";
import heroVideo from "@/assets/new-hero-video.mp4";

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
      cards: [
        { title: "أمان سيبراني", icon: <Shield className="w-6 h-6 text-emerald-400" />, desc: "حماية متقدمة للبيانات" },
        { title: "توسع عالمي", icon: <Globe className="w-6 h-6 text-blue-400" />, desc: "بنية تحتية سحابية" },
        { title: "ذكاء اصطناعي", icon: <Cpu className="w-6 h-6 text-purple-400" />, desc: "أتمتة العمليات المعقدة" }
      ]
    },
    en: {
      badge: "Sustainable Tech",
      title: "Integrated Digital Ecosystem",
      description: "Delivering innovative software solutions powered by AI and big data analytics to support Vision 2030 and empower enterprises.",
      primaryCta: "Talk to Experts",
      secondaryCta: "Watch Demo",
      cards: [
        { title: "Cybersecurity", icon: <Shield className="w-6 h-6 text-emerald-400" />, desc: "Advanced data protection" },
        { title: "Global Scale", icon: <Globe className="w-6 h-6 text-blue-400" />, desc: "Cloud infrastructure" },
        { title: "AI Powered", icon: <Cpu className="w-6 h-6 text-purple-400" />, desc: "Complex process automation" }
      ]
    }
  };

  const t = content[lang];

  return (
    <section className="relative min-h-[90vh] flex flex-col justify-center py-20 overflow-hidden bg-[#0A0F0D] text-white" dir={isAr ? "rtl" : "ltr"}>
      {/* Background Video with abstract grid and glowing orbs overlay */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover opacity-40 mix-blend-screen"
        >
          <source src={heroVideo} type="video/mp4" />
        </video>
        
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff0a_1px,transparent_1px),linear-gradient(to_bottom,#ffffff0a_1px,transparent_1px)] bg-[size:24px_24px]" />
        <div className="absolute left-1/4 top-1/4 w-[30rem] h-[30rem] bg-emerald-500/20 rounded-full mix-blend-screen filter blur-[100px] animate-pulse" />
        <div className="absolute right-1/4 bottom-1/4 w-[30rem] h-[30rem] bg-blue-500/10 rounded-full mix-blend-screen filter blur-[100px] animate-pulse" style={{ animationDelay: '2s' }} />
        
        {/* Radial gradient overlay to dim the edges and blend video into background */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,#0A0F0D_80%)]" />
      </div>

      <div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8 mt-16">
        <div className="flex flex-col items-center text-center max-w-4xl mx-auto mb-16">
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center space-x-2 space-x-reverse px-4 py-1.5 rounded-full border border-secondary/30 bg-secondary/10 text-secondary mb-8 backdrop-blur-sm"
          >
            <span className="relative flex h-2 w-2 mr-2 rtl:ml-2 rtl:mr-0">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-secondary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-secondary"></span>
            </span>
            <span className="text-sm font-medium tracking-wide">{t.badge}</span>
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl md:text-5xl lg:text-7xl font-bold tracking-tight mb-6 font-serif-ar leading-[1.2]"
          >
            {t.title}
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg md:text-xl text-zinc-300 mb-10 max-w-2xl leading-relaxed font-light"
          >
            {t.description}
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-4 justify-center w-full sm:w-auto"
          >
            <Button size="lg" className="rounded-full bg-emerald-500 hover:bg-emerald-400 text-black h-14 px-8 text-base shadow-[0_0_30px_rgba(16,185,129,0.3)] transition-all font-bold">
              {t.primaryCta}
            </Button>
            <Button size="lg" variant="outline" className="rounded-full border-zinc-600 bg-zinc-900/50 hover:bg-zinc-800 hover:text-white text-white h-14 px-8 text-base backdrop-blur-md transition-all">
              <Play className={`w-5 h-5 ${isAr ? 'ml-2' : 'mr-2'} text-emerald-400`} />
              {t.secondaryCta}
            </Button>
          </motion.div>
        </div>

        {/* Bento Grid / Interactive Elements Display */}
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto mt-12"
        >
          {t.cards.map((card, idx) => (
            <div key={idx} className="p-8 rounded-3xl border border-white/5 hover:border-emerald-500/30 transition-all duration-300 group cursor-pointer relative overflow-hidden bg-black/40 backdrop-blur-xl shadow-2xl">
               <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
               <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full blur-3xl group-hover:bg-emerald-500/10 transition-colors duration-500" />
               
               <div className="w-14 h-14 rounded-2xl bg-zinc-900 border border-white/10 flex items-center justify-center mb-6 group-hover:scale-110 group-hover:rotate-3 transition-transform duration-300 relative z-10">
                 {card.icon}
               </div>
               <h3 className="text-xl font-bold text-white mb-3 relative z-10">{card.title}</h3>
               <p className="text-zinc-400 text-sm leading-relaxed relative z-10">{card.desc}</p>
            </div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
