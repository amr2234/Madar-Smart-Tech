import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Menu, X, Globe } from "lucide-react";
import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "About", href: "#about" },
    { name: "Services", href: "#services" },
    { name: "Why Us", href: "#why-us" },
    { name: "Portfolio", href: "#portfolio" },
    { name: "Contact", href: "#contact" },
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
            Al-Riyadah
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
          <Button 
            variant="default" 
            className="bg-secondary hover:bg-secondary/90 text-secondary-foreground font-semibold"
            onClick={() => scrollToSection("#contact")}
          >
            Get a Quote
          </Button>
          <button className={cn("ml-2", scrolled ? "text-foreground" : "text-white")}>
            <Globe className="w-5 h-5" />
          </button>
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
              className="text-left py-2 font-medium hover:text-primary"
            >
              {link.name}
            </button>
          ))}
          <Button 
            className="w-full bg-secondary text-secondary-foreground"
            onClick={() => scrollToSection("#contact")}
          >
            Get a Quote
          </Button>
        </div>
      )}
    </nav>
  );
}
