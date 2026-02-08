import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";

export default function About() {
  return (
    <section id="about" className="py-24 bg-background overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:w-1/2"
          >
            <div className="relative">
              <div className="absolute -top-4 -left-4 w-24 h-24 bg-secondary/20 rounded-full blur-xl" />
              <div className="relative z-10 bg-gradient-to-br from-primary to-primary/80 p-1 rounded-2xl">
                <div className="bg-background rounded-xl p-8 md:p-12 shadow-2xl">
                   <h3 className="text-8xl font-serif font-bold text-primary/10 absolute top-4 right-8 select-none">AR</h3>
                   <div className="space-y-6 relative z-10">
                      <div className="flex items-start gap-4">
                        <div className="mt-1 bg-secondary/10 p-2 rounded-lg">
                          <span className="text-3xl font-bold text-secondary">10+</span>
                        </div>
                        <div>
                          <h4 className="text-xl font-bold">Years of Excellence</h4>
                          <p className="text-muted-foreground">Serving the Kingdom with pride.</p>
                        </div>
                      </div>
                      <div className="w-full h-[1px] bg-border" />
                      <div className="flex items-start gap-4">
                        <div className="mt-1 bg-secondary/10 p-2 rounded-lg">
                          <span className="text-3xl font-bold text-secondary">500+</span>
                        </div>
                        <div>
                          <h4 className="text-xl font-bold">Projects Delivered</h4>
                          <p className="text-muted-foreground">Across government & private sectors.</p>
                        </div>
                      </div>
                   </div>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:w-1/2"
          >
            <h2 className="text-sm font-bold text-primary uppercase tracking-widest mb-2">About Al-Riyadah Tech</h2>
            <h3 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-6">Pioneering the Future of Technology in Saudi Arabia</h3>
            <p className="text-muted-foreground text-lg mb-6 leading-relaxed">
              Founded in Riyadh, Al-Riyadah Tech is committed to accelerating the Kingdom's digital transformation. We combine local market understanding with global technology standards to deliver innovative software solutions.
            </p>
            <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
              Our mission aligns perfectly with Vision 2030: to build a thriving digital economy through innovation, expertise, and unwavering dedication to quality.
            </p>

            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                "100% Saudi Owned & Operated",
                "Agile Development Methodology",
                "Enterprise-Grade Security",
                "24/7 Local Support Support"
              ].map((item, i) => (
                <li key={i} className="flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-secondary" />
                  <span className="font-medium text-foreground">{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
