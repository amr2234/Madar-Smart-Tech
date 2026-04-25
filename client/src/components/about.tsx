import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";

interface AboutProps {
  lang?: "ar" | "en";
}

export default function About({ lang = "ar" }: AboutProps) {
  const isAr = lang === "ar";
  
  const content = {
    ar: {
      tag: "عن مدار التقنيات الذكية",
      title: "نصنع مستقبل التقنية في المملكة",
      p1: "تأسست مدار التقنيات الذكية في قلب الرياض، وهي ملتزمة بتسريع التحول الرقمي في المملكة العربية السعودية. نحن نجمع بين فهمنا العميق للسوق المحلي وأعلى المعايير التكنولوجية العالمية.",
      p2: "مهمتنا تتماشى تماماً مع رؤية 2030: بناء اقتصاد رقمي مزدهر من خلال الابتكار والخبرة والالتزام الراسخ بالجودة.",
      features: [
        "شركة سعودية 100% مطورة محلياً",
        "منهجية تطوير رشيقة (Agile)",
        "أمن معلومات بمستوى المؤسسات الكبرى",
        "دعم فني محلي على مدار الساعة"
      ],
      stats: {
        years: "10+",
        yearsLabel: "سنوات من التميز",
        projects: "500+",
        projectsLabel: "مشروع مكتمل"
      }
    },
    en: {
      tag: "About Madar Smart Tech",
      title: "Pioneering the Future of Tech in the Kingdom",
      p1: "Founded in the heart of Riyadh, Madar Smart Tech is committed to accelerating Saudi Arabia's digital transformation. We blend deep local market insights with global technology standards.",
      p2: "Our mission aligns perfectly with Vision 2030: building a thriving digital economy through innovation, expertise, and unwavering dedication to quality.",
      features: [
        "100% Saudi Owned & Operated",
        "Agile Development Methodology",
        "Enterprise-Grade Security",
        "24/7 Local Expert Support"
      ],
      stats: {
        years: "10+",
        yearsLabel: "Years of Excellence",
        projects: "500+",
        projectsLabel: "Projects Delivered"
      }
    }
  };

  const t = content[lang];

  return (
    <section id="about" className="py-16 md:py-24 lg:py-32 bg-background overflow-hidden relative">
      {/* Decorative background elements */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-primary/[0.02] -skew-x-12 transform origin-top-right" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-secondary/5 rounded-full blur-[100px]" />
      
      <div className="container mx-auto px-4 md:px-8 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
          <motion.div 
            initial={{ opacity: 0, x: isAr ? 50 : -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="lg:w-1/2"
          >
            <div className="relative p-2">
              <div className="absolute -top-10 -left-10 w-40 h-40 bg-primary/5 rounded-full blur-3xl" />
              <div className="relative z-10 glass-card p-10 md:p-16 rounded-[2rem] shadow-2xl overflow-hidden group">
                 <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full -mr-16 -mt-16 transition-transform duration-700 group-hover:scale-150" />
                 <h3 className="text-[12rem] font-serif font-bold text-primary/[0.03] absolute -bottom-10 right-0 select-none">AR</h3>
                 <div className="space-y-8 md:space-y-12 relative z-10">
                    <div className="flex items-center gap-6">
                      <div className="bg-secondary/10 p-3 md:p-4 rounded-2xl">
                        <span className="text-3xl md:text-4xl font-bold text-secondary">{t.stats.years}</span>
                      </div>
                      <div>
                        <h4 className="text-xl font-bold">{t.stats.yearsLabel}</h4>
                        <p className="text-muted-foreground text-sm italic">{isAr ? "نخدم المملكة بكل فخر" : "Serving the Kingdom with pride"}</p>
                      </div>
                    </div>
                    <div className="w-full h-[1px] bg-border/50" />
                    <div className="flex items-center gap-6">
                      <div className="bg-secondary/10 p-3 md:p-4 rounded-2xl">
                        <span className="text-3xl md:text-4xl font-bold text-secondary">{t.stats.projects}</span>
                      </div>
                      <div>
                        <h4 className="text-xl font-bold">{t.stats.projectsLabel}</h4>
                        <p className="text-muted-foreground text-sm italic">{isAr ? "عبر القطاعين الحكومي والخاص" : "Across government & private sectors"}</p>
                      </div>
                    </div>
                 </div>
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: isAr ? -50 : 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="lg:w-1/2"
          >
            <span className="inline-flex items-center gap-2 text-lg md:text-xl font-bold text-primary uppercase tracking-[0.2em] mb-6">
              <span className="w-8 h-1 bg-secondary rounded-full" />
              {t.tag}
            </span>
            <h2 className="text-4xl md:text-6xl font-serif font-bold text-foreground mb-8 leading-[1.1]">
              {t.title}
            </h2>
            <p className="text-muted-foreground text-xl mb-6 leading-relaxed font-light">
              {t.p1}
            </p>
            <p className="text-muted-foreground text-xl mb-10 leading-relaxed font-light">
              {t.p2}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {t.features.map((item, i) => (
                <motion.div 
                  key={i} 
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="flex items-center gap-3 group focus-within:ring-2 focus-within:ring-primary/20 rounded-lg p-2 -m-2"
                >
                  <div className="bg-primary/5 p-1 rounded-full group-hover:bg-primary/10 transition-colors">
                    <CheckCircle2 className="w-5 h-5 text-secondary" />
                  </div>
                  <span className="font-medium text-foreground/80">{item}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
