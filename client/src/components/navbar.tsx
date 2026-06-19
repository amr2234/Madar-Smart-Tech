import { Button } from "@/components/ui/button";
import { Menu, X, Globe2 } from "lucide-react";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

interface Props { lang: "ar" | "en"; onLangChange: (lang: "ar" | "en") => void; }

export default function Navbar({ lang, onLangChange }: Props) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const ar = lang === "ar";
  useEffect(() => { const fn = () => setScrolled(scrollY > 24); fn(); addEventListener("scroll", fn); return () => removeEventListener("scroll", fn); }, []);
  useEffect(() => { setOpen(false); }, [lang]);
  const links = [
    [ar ? "عن مدار" : "About", "#about"], [ar ? "خدماتنا" : "Services", "#services"],
    [ar ? "لماذا مدار" : "Why Madar", "#why-us"], [ar ? "أعمالنا" : "Work", "#portfolio"], [ar ? "تواصل معنا" : "Contact", "#contact"],
  ];
  const go = (href: string) => { document.querySelector(href)?.scrollIntoView({ behavior: "smooth" }); setOpen(false); };
  return <nav aria-label={ar ? "التنقل الرئيسي" : "Main navigation"} className={cn("fixed inset-x-0 top-0 z-50 transition-all duration-300", scrolled ? "border-b border-black/5 bg-white/90 py-3 shadow-sm backdrop-blur-xl" : "bg-gradient-to-b from-black/70 to-transparent py-5")}>
    <div className="container mx-auto flex items-center justify-between px-4 md:px-6">
      <button onClick={() => scrollTo({top:0,behavior:"smooth"})} className="flex items-center gap-3 rounded-xl" aria-label={ar ? "الرئيسية" : "Home"}>
        <span className="grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br from-emerald-500 to-emerald-800 font-bold text-white shadow-lg">M</span>
        <span className={cn("text-lg font-bold transition-colors", scrolled ? "text-slate-900" : "text-white")}>{ar ? "مدار للتقنية" : "Madar Smart Tech"}</span>
      </button>
      <div className="hidden items-center gap-6 lg:flex">
        {links.map(([label, href]) => <button key={href} onClick={() => go(href)} className={cn("rounded text-sm font-medium transition-colors hover:text-emerald-500", scrolled ? "text-slate-700" : "text-white/85")}>{label}</button>)}
        <button onClick={() => onLangChange(ar ? "en" : "ar")} className={cn("flex items-center gap-2 rounded text-sm", scrolled ? "text-slate-700" : "text-white")}><Globe2 className="h-4 w-4" />{ar ? "English" : "العربية"}</button>
        <Button onClick={() => go("#contact")} className="rounded-full bg-emerald-600 px-6 text-white hover:bg-emerald-500">{ar ? "ابدأ مشروعك" : "Start a project"}</Button>
      </div>
      <button className={cn("rounded-lg p-2 lg:hidden", scrolled ? "text-slate-900" : "text-white")} onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="mobile-nav" aria-label={open ? (ar ? "إغلاق القائمة" : "Close menu") : (ar ? "فتح القائمة" : "Open menu")}>{open ? <X /> : <Menu />}</button>
    </div>
    {open && <div id="mobile-nav" className="mx-3 mt-3 flex flex-col gap-1 rounded-2xl border bg-white p-3 shadow-xl lg:hidden">
      {links.map(([label, href]) => <button key={href} onClick={() => go(href)} className={cn("rounded-xl px-4 py-3 font-medium hover:bg-emerald-50", ar ? "text-right" : "text-left")}>{label}</button>)}
      <button onClick={() => onLangChange(ar ? "en" : "ar")} className="flex items-center gap-2 rounded-xl px-4 py-3 font-medium hover:bg-emerald-50"><Globe2 className="h-4 w-4" />{ar ? "English" : "العربية"}</button>
    </div>}
  </nav>;
}
