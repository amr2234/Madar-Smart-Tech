import { Link } from "wouter";
import { Facebook, Twitter, Linkedin, Instagram } from "lucide-react";

interface FooterProps {
  lang: "ar" | "en";
}

export default function Footer({ lang }: FooterProps) {
  const isAr = lang === "ar";
  
  const t = {
    ar: {
      brand: "الريادة",
      desc: "تمكين الشركات بحلول تقنية متطورة متجذرة في القيم السعودية والمعايير العالمية.",
      quickLinks: "روابط سريعة",
      about: "عن الشركة",
      services: "الخدمات",
      portfolio: "أعمالنا",
      careers: "الوظائف",
      contact: "اتصل بنا",
      servicesTitle: "الخدمات",
      web: "تطوير الويب",
      mobile: "تطبيقات الجوال",
      cloud: "الحلول السحابية",
      ai: "الذكاء الاصطناعي والبيانات",
      newsletter: "ابق على اطلاع",
      newsletterDesc: "اشترك في نشرتنا البريدية للحصول على أحدث التقنيات.",
      placeholder: "أدخل بريدك الإلكتروني",
      go: "اشترك",
      rights: "الريادة للتقنية. جميع الحقوق محفوظة.",
      privacy: "سياسة الخصوصية",
      terms: "شروط الخدمة",
      sitemap: "خريطة الموقع"
    },
    en: {
      brand: "Al-Riyadah",
      desc: "Empowering businesses with cutting-edge technology solutions rooted in Saudi values and global standards.",
      quickLinks: "Quick Links",
      about: "About Us",
      services: "Services",
      portfolio: "Portfolio",
      careers: "Careers",
      contact: "Contact",
      servicesTitle: "Services",
      web: "Web Development",
      mobile: "Mobile Apps",
      cloud: "Cloud Solutions",
      ai: "AI & Data Analytics",
      newsletter: "Stay Updated",
      newsletterDesc: "Subscribe to our newsletter for the latest tech insights.",
      placeholder: "Enter your email",
      go: "Go",
      rights: "Al-Riyadah Tech. All rights reserved.",
      privacy: "Privacy Policy",
      terms: "Terms of Service",
      sitemap: "Sitemap"
    }
  }[lang];

  return (
    <footer className="bg-primary text-white pt-16 pb-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="space-y-4">
            <Link href="/" className="text-2xl font-serif font-bold flex items-center gap-2 mb-4 cursor-pointer hover:opacity-90 transition-opacity">
              <span className="bg-white text-primary w-10 h-10 flex items-center justify-center rounded-lg">AR</span>
              <span>{t.brand}</span>
            </Link>
            <p className="text-white/70 leading-relaxed">
              {t.desc}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-bold mb-6 text-secondary">{t.quickLinks}</h4>
            <ul className="space-y-3">
              <li><a href="#about" className="text-white/70 hover:text-white transition-colors">{t.about}</a></li>
              <li><a href="#services" className="text-white/70 hover:text-white transition-colors">{t.services}</a></li>
              <li><a href="#portfolio" className="text-white/70 hover:text-white transition-colors">{t.portfolio}</a></li>
              <li><a href="#careers" className="text-white/70 hover:text-white transition-colors">{t.careers}</a></li>
              <li><a href="#contact" className="text-white/70 hover:text-white transition-colors">{t.contact}</a></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-bold mb-6 text-secondary">{t.servicesTitle}</h4>
            <ul className="space-y-3">
              <li><a href="#" className="text-white/70 hover:text-white transition-colors">{t.web}</a></li>
              <li><a href="#" className="text-white/70 hover:text-white transition-colors">{t.mobile}</a></li>
              <li><a href="#" className="text-white/70 hover:text-white transition-colors">{t.cloud}</a></li>
              <li><a href="#" className="text-white/70 hover:text-white transition-colors">{t.ai}</a></li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="text-lg font-bold mb-6 text-secondary">{t.newsletter}</h4>
            <p className="text-white/70 mb-4">{t.newsletterDesc}</p>
            <div className="flex gap-2">
              <input 
                type="email" 
                placeholder={t.placeholder} 
                className="bg-white/10 border border-white/20 rounded px-3 py-2 text-white placeholder:text-white/40 w-full focus:outline-none focus:border-secondary"
              />
              <button className="bg-secondary text-primary font-bold px-4 py-2 rounded hover:bg-secondary/90 transition-colors">
                {t.go}
              </button>
            </div>
            <div className="flex gap-4 mt-6">
              <a href="#" className="w-10 h-10 bg-white/10 flex items-center justify-center rounded-full hover:bg-secondary hover:text-primary transition-all">
                <Linkedin className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-white/10 flex items-center justify-center rounded-full hover:bg-secondary hover:text-primary transition-all">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-white/10 flex items-center justify-center rounded-full hover:bg-secondary hover:text-primary transition-all">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-white/10 flex items-center justify-center rounded-full hover:bg-secondary hover:text-primary transition-all">
                <Instagram className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center text-white/50 text-sm">
          <p>&copy; {new Date().getFullYear()} {t.rights}</p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-white transition-colors">{t.privacy}</a>
            <a href="#" className="hover:text-white transition-colors">{t.terms}</a>
            <a href="#" className="hover:text-white transition-colors">{t.sitemap}</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
