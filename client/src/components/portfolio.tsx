import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import portfolio1 from "@/assets/portfolio-1.png";
import portfolio2 from "@/assets/portfolio-2.png";
import portfolio3 from "@/assets/portfolio-3.png";

interface PortfolioProps {
  lang: "ar" | "en";
}

export default function Portfolio({ lang }: PortfolioProps) {
  const isAr = lang === "ar";

  const t = {
    ar: {
      badge: "أعمالنا",
      title: "مشاريع مميزة",
      viewProject: "عرض دراسة الحالة"
    },
    en: {
      badge: "Our Portfolio",
      title: "Featured Projects",
      viewProject: "View Case Study"
    }
  }[lang];

  const projects = [
    {
      title: isAr ? "لوحة تحكم التقنية المالية" : "FinTech Dashboard",
      category: isAr ? "تطبيق ويب" : "Web Application",
      image: portfolio1,
      tags: ["React", "Finance", "Dashboard"]
    },
    {
      title: isAr ? "تطبيق توصيل الرياض" : "Riyadh Delivery App",
      category: isAr ? "تطبيق جوال" : "Mobile Application",
      image: portfolio2,
      tags: ["Flutter", "iOS", "Android"]
    },
    {
      title: isAr ? "بنية السحابة الحكومية" : "GovCloud Infrastructure",
      category: isAr ? "حلول سحابية" : "Cloud Solutions",
      image: portfolio3,
      tags: ["AWS", "Security", "Infrastructure"]
    }
  ];

  return (
    <section id="portfolio" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <div className="max-w-2xl">
            <h2 className="text-sm font-bold text-primary uppercase tracking-widest mb-2">{t.badge}</h2>
            <h3 className="text-3xl md:text-4xl font-serif font-bold text-foreground">{t.title}</h3>
          </div>
          <div className="flex gap-2">
            {/* Filter buttons could go here */}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className="group cursor-pointer"
            >
              <div className="relative overflow-hidden rounded-xl aspect-[4/3] mb-4 bg-muted">
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                   <span className="text-white font-medium border border-white/30 px-6 py-2 rounded-full backdrop-blur-sm">{t.viewProject}</span>
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex flex-wrap gap-2 mb-2">
                  {project.tags.map(tag => (
                    <Badge key={tag} variant="secondary" className="bg-secondary/10 text-secondary-foreground hover:bg-secondary/20 border-none font-normal">
                      {tag}
                    </Badge>
                  ))}
                </div>
                <h4 className="text-xl font-bold group-hover:text-primary transition-colors">{project.title}</h4>
                <p className="text-muted-foreground">{project.category}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
