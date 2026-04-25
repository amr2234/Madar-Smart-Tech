import { motion } from "framer-motion";
import { Shield, TrendingUp, Users, Zap } from "lucide-react";

interface WhyProps {
  lang?: "ar" | "en";
}

export default function WhyChooseUs({ lang = "ar" }: WhyProps) {
  const isAr = lang === "ar";

  const content = {
    ar: {
      tag: "لماذا تختارنا",
      title: "شريكك الاستراتيجي في النجاح",
      subtext: "نحن لا نكتب الكود فحسب، بل نبني شراكات تدفع القيمة التجارية الحقيقية والتقدم الوطني.",
      reasons: [
        {
          icon: TrendingUp,
          title: "متوافقون مع رؤية 2030",
          description: "استراتيجياتنا مرتبطة مباشرة بأهداف المملكة للتنويع الرقمي والنمو الاقتصادي."
        },
        {
          icon: Shield,
          title: "سيادة وأمن البيانات",
          description: "نعطي الأولوية لاستضافة البيانات محلياً ونطبق معايير الأمن السيبراني المتوافقة مع NCA."
        },
        {
          icon: Zap,
          title: "بنية تحتية قابلة للتوسع",
          description: "أنظمة صممت للمستقبل لتنمو مع أعمالك، وتتعامل مع ملايين المستخدمين دون تأثر الأداء."
        },
        {
          icon: Users,
          title: "خبرة محلية، معايير عالمية",
          description: "فريق يفهم ثقافة السوق السعودي ويقدم كوداً بجودة وادي السيليكون."
        }
      ]
    },
    en: {
      tag: "Why Choose Us",
      title: "Your Strategic Partner in Success",
      subtext: "We don't just write code; we build partnerships that drive real business value and national progress.",
      reasons: [
        {
          icon: TrendingUp,
          title: "Vision 2030 Aligned",
          description: "Our strategies are directly mapped to the Kingdom's goals for digital diversification and economic growth."
        },
        {
          icon: Shield,
          title: "Data Sovereignty & Security",
          description: "We prioritize local data hosting and implement cybersecurity standards compliant with NCA regulations."
        },
        {
          icon: Zap,
          title: "Scalable Architecture",
          description: "Future-proof systems built to grow with your business, handling millions of users without compromising performance."
        },
        {
          icon: Users,
          title: "Local Expertise, Global Standards",
          description: "A team that understands the Saudi market culture while delivering Silicon Valley quality code."
        }
      ]
    }
  };

  const t = content[lang];

  return (
    <section id="why-us" className="py-16 md:py-24 lg:py-32 bg-gradient-to-b from-primary to-tertiary text-white relative overflow-hidden">
      <div className="absolute inset-0 opacity-[0.03]" 
        style={{ 
          backgroundImage: "radial-gradient(circle at 2px 2px, white 1px, transparent 0)", 
          backgroundSize: "60px 60px" 
        }} 
      />
      
      {/* Decorative gradient blob */}
      <div className="absolute -top-1/4 -right-1/4 w-[600px] h-[600px] bg-secondary/10 rounded-full blur-[120px]" />
      
      <div className="container mx-auto px-4 md:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-12 md:mb-16 lg:mb-20">
          <span className="inline-block text-xs font-bold text-secondary uppercase tracking-[0.2em] mb-4">
            {t.tag}
          </span>
          <h3 className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold mb-4 md:mb-6">{t.title}</h3>
          <p className="text-white/70 text-xl font-light leading-relaxed">
            {t.subtext}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8 lg:gap-10">
          {t.reasons.map((reason, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              className="group bg-white/[0.03] backdrop-blur-md border border-white/10 p-10 rounded-3xl hover:bg-white/[0.08] hover:border-white/20 transition-all duration-500 hover:-translate-y-2"
            >
              <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center mb-8 text-primary shadow-lg group-hover:scale-110 group-hover:shadow-xl transition-all duration-300">
                <reason.icon className="w-8 h-8" />
              </div>
              <h4 className="text-xl md:text-2xl font-bold mb-4 text-white">{reason.title}</h4>
              <p className="text-white/60 leading-relaxed font-light">
                {reason.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
