import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage, FormDescription } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { MapPin, Phone, Mail, Clock, Loader2, Send } from "lucide-react";
import { useState } from "react";

interface ContactProps {
  lang: "ar" | "en";
}

export default function Contact({ lang }: ContactProps) {
  const isAr = lang === "ar";
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  
  const formSchema = z.object({
    name: z.string().min(2, isAr ? "الاسم يجب أن يكون حرفين على الأقل." : "Name must be at least 2 characters."),
    email: z.string().email(isAr ? "بريد إلكتروني غير صالح." : "Invalid email address."),
    company: z.string().optional(),
    message: z.string().min(10, isAr ? "الرسالة يجب أن تكون 10 أحرف على الأقل." : "Message must be at least 10 characters."),
  });
  const { toast } = useToast();
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      company: "",
      message: "",
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsSubmitting(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500));
      console.log(values);
      
      setIsSuccess(true);
      toast({
        title: isAr ? "تم إرسال الرسالة" : "Message Sent",
        description: isAr ? "شكراً لتواصلك معنا. سنقوم بالرد عليك قريباً." : "Thank you for contacting us. We will get back to you shortly.",
      });
      form.reset();
      
      // Reset success state after 3 seconds
      setTimeout(() => setIsSuccess(false), 3000);
    } catch (error) {
      toast({
        title: isAr ? "خطأ" : "Error",
        description: isAr ? "حدث خطأ أثناء الإرسال. حاول مرة أخرى." : "An error occurred. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  const t = {
    ar: {
      badge: "اتصل بنا",
      title: "دعنا نناقش مشروعك",
      desc: "هل أنت مستعد لبدء رحلة التحول الرقمي؟ تواصل مع فريق الخبراء لدينا في مدار التقنيات الذكية.",
      office: "قم بزيارة مكتبنا",
      address: "طريق الملك فهد، حي العليا\nالرياض ١٢٢١١، المملكة العربية السعودية",
      emailTitle: "راسلنا",
      callTitle: "اتصل بنا",
      hoursTitle: "ساعات العمل",
      hours: "الأحد - الخميس: ٩:٠٠ صباحاً - ٦:٠٠ مساءً",
      formName: "الاسم الكامل",
      formNamePlaceholder: "محمد عبدالله",
      formCompany: "الشركة (اختياري)",
      formCompanyPlaceholder: "شركتك المحدودة",
      formEmail: "البريد الإلكتروني",
      formEmailPlaceholder: "mohammed@example.com",
      formMessage: "الرسالة",
      formMessagePlaceholder: "أخبرنا عن متطلبات مشروعك...",
      formSubmit: "إرسال الرسالة"
    },
    en: {
      badge: "Contact Us",
      title: "Let's Discuss Your Project",
      desc: "Ready to start your digital transformation journey? Reach out to our team of experts at Madar Smart Tech.",
      office: "Visit Our Office",
      address: "King Fahd Road, Olaya District\nRiyadh 12211, Saudi Arabia",
      emailTitle: "Email Us",
      callTitle: "Call Us",
      hoursTitle: "Working Hours",
      hours: "Sun - Thu: 9:00 AM - 6:00 PM",
      formName: "Full Name",
      formNamePlaceholder: "John Doe",
      formCompany: "Company (Optional)",
      formCompanyPlaceholder: "Your Company Ltd.",
      formEmail: "Email Address",
      formEmailPlaceholder: "john@example.com",
      formMessage: "Message",
      formMessagePlaceholder: "Tell us about your project requirements...",
      formSubmit: "Send Message"
    }
  }[lang];

  return (
    <section id="contact" className="py-16 md:py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 lg:gap-16">
          <div>
            <h2 className="text-sm font-bold text-primary uppercase tracking-widest mb-2">{t.badge}</h2>
            <h3 className="text-2xl md:text-3xl lg:text-4xl font-serif font-bold text-foreground mb-4 md:mb-6">{t.title}</h3>
            <p className="text-muted-foreground text-lg mb-8">
              {t.desc}
            </p>

            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="bg-white p-3 rounded-lg shadow-sm text-primary">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-foreground">{t.office}</h4>
                  <p className="text-muted-foreground whitespace-pre-line">{t.address}</p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="bg-white p-3 rounded-lg shadow-sm text-primary">
                  <Mail className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-foreground">{t.emailTitle}</h4>
                  <p className="text-muted-foreground">hello@alriyadahtech.sa</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-white p-3 rounded-lg shadow-sm text-primary">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-foreground">{t.callTitle}</h4>
                  <p className="text-muted-foreground">+966 11 234 5678</p>
                </div>
              </div>

               <div className="flex items-start gap-4">
                <div className="bg-white p-3 rounded-lg shadow-sm text-primary">
                  <Clock className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-foreground">{t.hoursTitle}</h4>
                  <p className="text-muted-foreground">{t.hours}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-background p-6 md:p-8 rounded-2xl shadow-lg border border-border">
            {isSuccess && (
              <div className="mb-6 p-4 bg-primary/10 border border-primary/30 rounded-lg text-primary text-center font-medium">
                {isAr ? "✓ تم إرسال رسالتك بنجاح!" : "✓ Your message was sent successfully!"}
              </div>
            )}
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>{t.formName}</FormLabel>
                        <FormControl>
                          <Input placeholder={t.formNamePlaceholder} {...field} aria-label={t.formName} />
                        </FormControl>
                        <FormDescription className="sr-only">{isAr ? "أدخل اسمك الكامل" : "Enter your full name"}</FormDescription>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                   <FormField
                    control={form.control}
                    name="company"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>{t.formCompany}</FormLabel>
                        <FormControl>
                          <Input placeholder={t.formCompanyPlaceholder} {...field} aria-label={t.formCompany} />
                        </FormControl>
                        <FormDescription className="sr-only">{isAr ? "أدخل اسم الشركة (اختياري)" : "Enter your company name (optional)"}</FormDescription>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
                
                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>{t.formEmail}</FormLabel>
                      <FormControl>
                        <Input placeholder={t.formEmailPlaceholder} {...field} aria-label={t.formEmail} />
                      </FormControl>
                      <FormDescription className="sr-only">{isAr ? "أدخل بريدك الإلكتروني" : "Enter your email address"}</FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                
                <FormField
                  control={form.control}
                  name="message"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>{t.formMessage}</FormLabel>
                      <FormControl>
                        <Textarea 
                          placeholder={t.formMessagePlaceholder} 
                          className="min-h-[120px] resize-none" 
                          {...field} 
                          aria-label={t.formMessage}
                        />
                      </FormControl>
                      <FormDescription className="sr-only">{isAr ? "اكتب رسالتك هنا" : "Write your message here"}</FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                
                <Button 
                  type="submit" 
                  className="w-full bg-primary hover:bg-primary/90 text-white font-bold h-12 text-lg transition-all active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed" 
                  disabled={isSubmitting}
                  aria-label={t.formSubmit}
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin mr-2" />
                      {isAr ? "جاري الإرسال..." : "Sending..."}
                    </>
                  ) : (
                    <>
                      <Send className="w-5 h-5 mr-2" />
                      {t.formSubmit}
                    </>
                  )}
                </Button>
              </form>
            </Form>
          </div>
        </div>
      </div>
    </section>
  );
}
