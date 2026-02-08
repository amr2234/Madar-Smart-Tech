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
    <section id="services" className="py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-sm font-bold text-primary uppercase tracking-widest mb-2">
            {isAr ? "خبراتنا" : "Our Expertise"}
          </h2>
          <h3 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-4">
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
              <Card className="h-full border-none shadow-lg hover:shadow-xl transition-shadow duration-300 group hover:-translate-y-1">
                <CardHeader>
                  <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary transition-colors duration-300">
                    <service.icon className="w-7 h-7 text-primary group-hover:text-white transition-colors duration-300" />
                  </div>
                  <CardTitle className="text-xl font-bold mb-2">
                    {isAr ? service.title.ar : service.title.en}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base leading-relaxed">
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
