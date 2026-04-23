import Navbar from "@/components/navbar";
import Hero from "@/components/hero";
import About from "@/components/about";
import Services from "@/components/services";
import WhyChooseUs from "@/components/why-choose-us";
import Portfolio from "@/components/portfolio";
import Testimonials from "@/components/testimonials";
import Contact from "@/components/contact";
import Footer from "@/components/footer";
import { useState, useEffect } from "react";

export default function Home() {
  const [lang, setLang] = useState<"ar" | "en">("ar");

  useEffect(() => {
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    document.documentElement.lang = lang;
  }, [lang]);

  return (
    <div className="min-h-screen bg-background overflow-x-hidden selection:bg-primary/20">
      <Navbar lang={lang} onLangChange={setLang} />
      <Hero lang={lang} />
      <div className="relative z-10">
        <About lang={lang} />
        <Services lang={lang} />
        <WhyChooseUs lang={lang} />
        <Portfolio lang={lang} />
        <Testimonials lang={lang} />
        <Contact lang={lang} />
      </div>
      <Footer lang={lang} />
    </div>
  );
}
