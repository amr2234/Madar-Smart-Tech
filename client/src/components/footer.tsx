import { Link } from "wouter";
import { Facebook, Twitter, Linkedin, Instagram, Send } from "lucide-react";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";

interface FooterProps {
  lang: "ar" | "en";
}

export default function Footer({ lang }: FooterProps) {
  const isAr = lang === "ar";
  const { toast } = useToast();
  const [email, setEmail] = useState("");
  const [isSubscribing, setIsSubscribing] = useState(false);
  
  const handleNewsletterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!email || !email.includes('@')) {
      toast({
        title: isAr ? "خطأ" : "Error",
        description: isAr ? "الرجاء إدخال بريد إلكتروني صحيح" : "Please enter a valid email address",
        variant: "destructive",
      });
      return;
    }
    
    setIsSubscribing(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    toast({
      title: isAr ? "تم الاشتراك" : "Subscribed",
      description: isAr ? "شكراً لاشتراكك في نشرتنا البريدية!" : "Thank you for subscribing to our newsletter!",
    });
    
    setEmail("");
    setIsSubscribing(false);
  };
  
  const t = {
    ar: {
      brand: "مدار",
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
      rights: "مدار التقنيات الذكية. جميع الحقوق محفوظة.",
      privacy: "سياسة الخصوصية",
      terms: "شروط الخدمة",
      sitemap: "خريطة الموقع"
    },
    en: {
      brand: "Madar",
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
      rights: "Madar Smart Tech. All rights reserved.",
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
            <h4 className="text-lg font-bold mb-6 text-white">{t.quickLinks}</h4>
            <ul className="space-y-3">
              <li><a href="#about" className="text-white/70 hover:text-white transition-colors hover:translate-x-1 inline-block">{t.about}</a></li>
              <li><a href="#services" className="text-white/70 hover:text-white transition-colors hover:translate-x-1 inline-block">{t.services}</a></li>
              <li><a href="#portfolio" className="text-white/70 hover:text-white transition-colors hover:translate-x-1 inline-block">{t.portfolio}</a></li>
              <li><a href="#careers" className="text-white/70 hover:text-white transition-colors hover:translate-x-1 inline-block">{t.careers}</a></li>
              <li><a href="#contact" className="text-white/70 hover:text-white transition-colors hover:translate-x-1 inline-block">{t.contact}</a></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-bold mb-6 text-white">{t.servicesTitle}</h4>
            <ul className="space-y-3">
              <li><a href="#" className="text-white/70 hover:text-white transition-colors">{t.web}</a></li>
              <li><a href="#" className="text-white/70 hover:text-white transition-colors">{t.mobile}</a></li>
              <li><a href="#" className="text-white/70 hover:text-white transition-colors">{t.cloud}</a></li>
              <li><a href="#" className="text-white/70 hover:text-white transition-colors">{t.ai}</a></li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="text-lg font-bold mb-6 text-white">{t.newsletter}</h4>
            <p className="text-white/70 mb-4">{t.newsletterDesc}</p>
            <form onSubmit={handleNewsletterSubmit} className="flex gap-2">
              <input 
                type="email" 
                placeholder={t.placeholder} 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="bg-white/10 border border-white/20 rounded px-3 py-2 text-white placeholder:text-white/40 w-full focus:outline-none focus:border-secondary transition-colors" 
                aria-label={isAr ? "بريدك الإلكتروني" : "Your email address"}
                disabled={isSubscribing}
              />
              <button 
                type="submit"
                className="bg-secondary text-primary font-bold px-4 py-2 rounded hover:bg-secondary/90 transition-all hover:scale-105 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2" 
                disabled={isSubscribing}
                aria-label={isAr ? "اشترك" : "Subscribe"}
              >
                {isSubscribing ? (
                  <div className="w-5 h-5 border-2 border-primary border-t-transparent rounded-full animate-spin" />
                ) : (
                  <Send className="w-5 h-5" />
                )}
              </button>
            </form>
            <div className="flex gap-4 mt-6">
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-white/10 flex items-center justify-center rounded-full hover:bg-secondary hover:text-primary transition-all hover:scale-110 active:scale-95" aria-label="LinkedIn">
                <Linkedin className="w-5 h-5" />
              </a>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-white/10 flex items-center justify-center rounded-full hover:bg-secondary hover:text-primary transition-all hover:scale-110 active:scale-95" aria-label="Twitter">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-white/10 flex items-center justify-center rounded-full hover:bg-secondary hover:text-primary transition-all hover:scale-110 active:scale-95" aria-label="Facebook">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-white/10 flex items-center justify-center rounded-full hover:bg-secondary hover:text-primary transition-all hover:scale-110 active:scale-95" aria-label="Instagram">
                <Instagram className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center text-white/50 text-sm">
          <p>&copy; {new Date().getFullYear()} {t.rights}</p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-white transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-secondary rounded">{t.privacy}</a>
            <a href="#" className="hover:text-white transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-secondary rounded">{t.terms}</a>
            <a href="#" className="hover:text-white transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-secondary rounded">{t.sitemap}</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
