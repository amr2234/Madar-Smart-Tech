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
        "fixed w-full z-50 transition-all duration-300",
        scrolled
          ? "bg-background/90 backdrop-blur-md shadow-md py-4"
          : "bg-transparent py-6"
      )}
    >
      <div className="container mx-auto px-4 md:px-6 flex justify-between items-center">
        <Link href="/" className="text-2xl font-serif font-bold text-primary flex items-center gap-2 cursor-pointer">
          <span className="bg-primary text-white w-10 h-10 flex items-center justify-center rounded-lg">AR</span>
          <span className={cn("transition-colors", scrolled ? "text-foreground" : "text-white")}>
            {isAr ? "الريادة" : "Al-Riyadah"}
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
            className="bg-secondary hover:bg-secondary/90 text-secondary-foreground font-semibold"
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
