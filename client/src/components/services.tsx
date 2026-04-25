import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Smartphone, Globe, Cloud, BrainCircuit, Database, ShieldCheck } from "lucide-react";

interface ServicesProps {
  lang?: "ar" | "en";
}

const services = [
  {
    title: { ar: "تطوير الويب", en: "Web Development" },
    description: { 
      ar: "تطبيقات ويب مخصصة للمؤسسات مبنية بأحدث التقنيات لضمان الأداء والأمان.", 
      en: "Custom enterprise web applications built with modern frameworks to ensure performance and security." 
    },
    icon: Globe,
  },
  {
    title: { ar: "تطبيقات الجوال", en: "Mobile Apps" },
    description: { 
      ar: "حلول جوال متكاملة (iOS و Android) تقدم تجربة مستخدم استثنائية.", 
      en: "Integrated mobile solutions (iOS & Android) delivering exceptional user experiences." 
    },
    icon: Smartphone,
  },
  {
    title: { ar: "حلول الحوسبة السحابية", en: "Cloud Solutions" },
    description: { 
      ar: "تصميم وإدارة البنية التحتية السحابية القابلة للتوسع على منصات عالمية.", 
      en: "Design and management of scalable cloud infrastructure on global platforms." 
    },
    icon: Cloud,
  },
  {
    title: { ar: "الذكاء الاصطناعي", en: "AI & Machine Learning" },
    description: { 
      ar: "أنظمة ذكية وتحليلات متقدمة لدعم اتخاذ القرار القائم على البيانات.", 
      en: "Intelligent systems and advanced analytics to support data-driven decision making." 
    },
    icon: BrainCircuit,
  },
  {
    title: { ar: "أنظمة المؤسسات ERP", en: "Enterprise Systems" },
    description: { 
      ar: "أنظمة تخطيط موارد المؤسسات المتكاملة لتبسيط العمليات والمالية.", 
      en: "Integrated ERP systems to streamline operations and finance." 
    },
    icon: Database,
  },
  {
    title: { ar: "الحلول الحكومية", en: "GovTech Solutions" },
    description: { 
      ar: "منصات رقمية آمنة ومتوافقة مصممة لرفع كفاءة القطاع العام.", 
      en: "Secure and compliant digital platforms designed to enhance public sector efficiency." 
    },
    icon: ShieldCheck,
  },
];

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 }
};

export default function Services({ lang = "ar" }: ServicesProps) {
  const isAr = lang === "ar";
  
  return (
    <section id="services" className="py-16 md:py-24 lg:py-32 bg-muted/30 relative overflow-hidden">
      <div className="absolute top-1/4 -left-64 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[120px]" />
      <div className="absolute bottom-1/4 -right-64 w-[500px] h-[500px] bg-secondary/10 rounded-full blur-[120px]" />
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-12 md:mb-16 lg:mb-24">
          <span className="inline-flex items-center gap-2 text-lg md:text-xl font-bold text-primary uppercase tracking-[0.2em] mb-6">
            <span className="w-8 h-1 bg-secondary rounded-full" />
            {isAr ? "خبراتنا" : "Our Expertise"}
            <span className="w-8 h-1 bg-secondary rounded-full" />
          </span>
          <h3 className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold text-foreground mb-4 md:mb-6 leading-tight">
            {isAr ? "حلول رقمية شاملة" : "Comprehensive Digital Solutions"}
          </h3>
          <p className="text-muted-foreground text-lg">
            {isAr 
              ? "نقدم خدمات تكنولوجية متكاملة مصممة لمساعدة الشركات السعودية على الازدهار في الاقتصاد الرقمي."
              : "We deliver integrated technology services designed to help Saudi businesses thrive in the digital economy."}
          </p>
        </div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {services.map((service, index) => (
            <motion.div key={index} variants={item}>
              <Card className="h-full border border-border/50 bg-background/50 backdrop-blur-sm shadow-sm hover:shadow-[0_20px_40px_-15px_rgba(0,0,0,0.1)] transition-all duration-500 group hover:-translate-y-2 rounded-[2rem] overflow-hidden relative focus-within:ring-2 focus-within:ring-primary/20">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <CardHeader className="p-8 pb-4 relative z-10">
                  <div className="w-16 h-16 rounded-2xl bg-white shadow-sm border border-border/50 flex items-center justify-center mb-6 group-hover:scale-110 group-hover:border-primary/20 group-hover:shadow-primary/10 transition-all duration-500">
                    <service.icon className="w-8 h-8 text-primary" />
                  </div>
                  <CardTitle className="text-2xl font-bold mb-2">
                    {isAr ? service.title.ar : service.title.en}
                  </CardTitle>
                </CardHeader>
                <CardContent className="px-8 pb-8 relative z-10">
                  <CardDescription className="text-lg leading-relaxed text-muted-foreground group-hover:text-foreground/80 transition-colors">
                    {isAr ? service.description.ar : service.description.en}
                  </CardDescription>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
