import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Smartphone, Globe, Cloud, BrainCircuit, Database, ShieldCheck } from "lucide-react";

const services = [
  {
    title: "Web Development",
    description: "Custom enterprise web applications built with React, Node.js, and modern frameworks tailored to your business needs.",
    icon: Globe,
  },
  {
    title: "Mobile Apps",
    description: "Native and cross-platform mobile solutions (iOS & Android) that deliver seamless user experiences.",
    icon: Smartphone,
  },
  {
    title: "Cloud Solutions",
    description: "Scalable cloud infrastructure design, migration, and management on AWS, Azure, and Google Cloud.",
    icon: Cloud,
  },
  {
    title: "AI & Machine Learning",
    description: "Intelligent systems, predictive analytics, and automation tools to drive data-backed decision making.",
    icon: BrainCircuit,
  },
  {
    title: "ERP Systems",
    description: "Integrated Enterprise Resource Planning solutions to streamline operations, finance, and HR.",
    icon: Database,
  },
  {
    title: "Government Systems",
    description: "Secure, compliant, and accessible digital platforms designed for public sector excellence.",
    icon: ShieldCheck,
  },
];

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 }
};

export default function Services() {
  return (
    <section id="services" className="py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-sm font-bold text-primary uppercase tracking-widest mb-2">Our Expertise</h2>
          <h3 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-4">Comprehensive Digital Solutions</h3>
          <p className="text-muted-foreground text-lg">
            We deliver end-to-end technology services designed to help Saudi businesses thrive in the digital economy.
          </p>
        </div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {services.map((service, index) => (
            <motion.div key={index} variants={item}>
              <Card className="h-full border-none shadow-lg hover:shadow-xl transition-shadow duration-300 group hover:-translate-y-1">
                <CardHeader>
                  <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary transition-colors duration-300">
                    <service.icon className="w-7 h-7 text-primary group-hover:text-white transition-colors duration-300" />
                  </div>
                  <CardTitle className="text-xl font-bold mb-2">{service.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base leading-relaxed">
                    {service.description}
                  </CardDescription>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
