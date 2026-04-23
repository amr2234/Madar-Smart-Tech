import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

interface TestimonialsProps {
  lang: "ar" | "en";
}

export default function Testimonials({ lang }: TestimonialsProps) {
  const isAr = lang === "ar";

  const content = {
    ar: {
      badge: "آراء العملاء",
      title: "قصص نجاح شركائنا",
      description: "نفخر بالثقة التي يضعها عملاؤنا في حلولنا التقنية. إليك ما يقولونه عن تجربتهم معنا.",
      testimonials: [
        {
          name: "أحمد العبدالله",
          role: "مدير تقنية المعلومات، جهة حكومية",
          text: "لقد ساهمت الريادة للتقنية في تحويل بنيتنا التحتية بالكامل. سرعتهم في التنفيذ واهتمامهم بالأمان السيبراني يتوافق تماماً مع متطلباتنا.",
        },
        {
          name: "سارة خالد",
          role: "الرئيس التنفيذي، شركة مالية",
          text: "منظومة رقمية متكاملة حقاً. واجهة المستخدم سهلة والأنظمة مستقرة جداً مما ساعدنا في رفع كفاءة فريقنا بنسبة ٤٠٪.",
        },
        {
          name: "محمد الفهد",
          role: "مدير العمليات، قطاع التجزئة",
          text: "الاعتماد على الذكاء الاصطناعي في حلولهم قدم لنا تحليلات دقيقة جداً لسلوك العملاء. فريق دعم استثنائي متواجد على مدار الساعة.",
        }
      ]
    },
    en: {
      badge: "Testimonials",
      title: "Client Success Stories",
      description: "We take pride in the trust our clients place in our technical solutions. Here is what they have to say about their experience.",
      testimonials: [
        {
          name: "Ahmed Al-Abdullah",
          role: "IT Director, Government Entity",
          text: "Al-Riyadah Tech completely transformed our infrastructure. Their execution speed and focus on cybersecurity perfectly match our requirements.",
        },
        {
          name: "Sarah Khalid",
          role: "CEO, Financial Firm",
          text: "A truly integrated digital ecosystem. The user interface is intuitive and systems are highly stable, increasing our team's efficiency by 40%.",
        },
        {
          name: "Mohammed Al-Fahad",
          role: "Operations Manager, Retail Sector",
          text: "Relying on AI in their solutions provided us with highly accurate customer behavior analytics. An exceptional support team available 24/7.",
        }
      ]
    }
  };

  const t = content[lang];

  return (
    <section className="py-24 bg-zinc-50 dark:bg-zinc-900/50" dir={isAr ? "rtl" : "ltr"}>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-2 space-x-reverse px-3 py-1 rounded-full bg-primary/10 text-primary mb-6">
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            <span className="text-sm font-medium tracking-wide">{t.badge}</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6 font-serif-ar">{t.title}</h2>
          <p className="text-lg text-muted-foreground">{t.description}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {t.testimonials.map((testimonial, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="bg-background p-8 rounded-3xl border border-border shadow-sm hover:shadow-md transition-shadow relative"
            >
              <Quote className={`absolute top-6 ${isAr ? 'left-6' : 'right-6'} w-10 h-10 text-primary/10`} />
              <div className="flex gap-1 mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-secondary text-secondary" />
                ))}
              </div>
              <p className="text-muted-foreground leading-relaxed mb-8 italic">
                "{testimonial.text}"
              </p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-xl">
                  {testimonial.name.charAt(0)}
                </div>
                <div>
                  <div className="font-bold text-foreground">{testimonial.name}</div>
                  <div className="text-sm text-primary">{testimonial.role}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}