import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Menu, X, Globe } from "lucide-react";
import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";

interface NavbarProps {
  lang: "ar" | "en";
  onLangChange: (lang: "ar" | "en") => void;
}

export default function Navbar({ lang, onLangChange }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const isAr = lang === "ar";

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: isAr ? "عن الشركة" : "About", href: "#about" },
    { name: isAr ? "خدماتنا" : "Services", href: "#services" },
    { name: isAr ? "لماذا نحن" : "Why Us", href: "#why-us" },
    { name: isAr ? "أعمالنا" : "Portfolio", href: "#portfolio" },
    { name: isAr ? "اتصل بنا" : "Contact", href: "#contact" },
  ];

  const scrollToSection = (id: string) => {
    setIsOpen(false);
    const element = document.querySelector(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <nav
      className={cn(
        "fixed w-full z-50 transition-all duration-500",
        scrolled
          ? "bg-background/80 backdrop-blur-xl shadow-sm border-b border-white/10 py-4"
          : "bg-gradient-to-b from-black/60 to-transparent py-6"
      )}
    >
      <div className="container mx-auto px-4 md:px-6 flex justify-between items-center">
        <Link href="/" className="text-2xl font-serif font-bold text-primary flex items-center gap-3 cursor-pointer group">
          <div className="relative flex items-center justify-center w-12 h-12 rounded-xl bg-gradient-to-br from-primary to-tertiary overflow-hidden shadow-lg group-hover:shadow-primary/30 transition-all duration-300">
            <div className="absolute inset-0 bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity" />
            <span className="text-white font-bold text-lg relative z-10">AR</span>
          </div>
          <span className={cn(
            "transition-colors duration-300 tracking-tight", 
            scrolled ? "text-foreground" : "text-white drop-shadow-md"
          )}>
            {isAr ? "الريادة للتقنية" : "Al-Riyadah Tech"}
          </span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <button
              key={link.name}
              onClick={() => scrollToSection(link.href)}
              className={cn(
                "text-sm font-medium hover:text-secondary transition-colors",
                scrolled ? "text-foreground" : "text-white/90"
              )}
            >
              {link.name}
            </button>
          ))}
          
          <button 
            onClick={() => onLangChange(isAr ? "en" : "ar")}
            className={cn("flex items-center gap-1 text-sm font-medium", scrolled ? "text-foreground" : "text-white")}
          >
            <Globe className="w-4 h-4" />
            {isAr ? "English" : "العربية"}
          </button>

          <Button 
            variant="default" 
            className="bg-secondary hover:bg-secondary/90 text-secondary-foreground font-semibold rounded-full px-6 h-11 transition-transform hover:scale-105 shadow-[0_0_15px_-3px_rgba(250,204,21,0.3)]"
            onClick={() => scrollToSection("#contact")}
          >
            {isAr ? "ابدأ مشروعك" : "Get a Quote"}
          </Button>
        </div>

        {/* Mobile Nav Toggle */}
        <button
          className="md:hidden text-primary"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X /> : <Menu className={scrolled ? "text-foreground" : "text-white"} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-background/95 backdrop-blur-md border-t border-border p-4 flex flex-col gap-4 shadow-lg">
          {navLinks.map((link) => (
            <button
              key={link.name}
              onClick={() => scrollToSection(link.href)}
              className="text-right py-2 font-medium hover:text-primary"
            >
              {link.name}
            </button>
          ))}
          <button 
            onClick={() => {
              onLangChange(isAr ? "en" : "ar");
              setIsOpen(false);
            }}
            className="text-right py-2 font-medium flex items-center justify-end gap-2"
          >
            <Globe className="w-4 h-4" />
            {isAr ? "English" : "العربية"}
          </button>
          <Button 
            className="w-full bg-secondary text-secondary-foreground"
            onClick={() => scrollToSection("#contact")}
          >
            {isAr ? "ابدأ مشروعك" : "Get a Quote"}
          </Button>
        </div>
      )}
    </nav>
  );
}
