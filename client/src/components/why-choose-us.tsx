import { motion } from "framer-motion";
import { Shield, TrendingUp, Users, Zap } from "lucide-react";

const reasons = [
  {
    icon: TrendingUp,
    title: "Vision 2030 Aligned",
    description: "Our strategies are directly mapped to the Kingdom's goals for digital diversification and economic growth."
  },
  {
    icon: Shield,
    title: "Data Sovereignty & Security",
    description: "We prioritize local data hosting and implement cybersecurity standards compliant with NCA regulations."
  },
  {
    icon: Zap,
    title: "Scalable Architecture",
    description: "Future-proof systems built to grow with your business, handling millions of users without compromising performance."
  },
  {
    icon: Users,
    title: "Local Expertise, Global Standards",
    description: "A team that understands the Saudi market culture while delivering Silicon Valley quality code."
  }
];

export default function WhyChooseUs() {
  return (
    <section id="why-us" className="py-24 bg-primary text-white relative overflow-hidden">
      {/* Pattern Overlay */}
      <div className="absolute inset-0 opacity-10" 
        style={{ 
          backgroundImage: "radial-gradient(circle at 2px 2px, white 1px, transparent 0)", 
          backgroundSize: "40px 40px" 
        }} 
      />
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-sm font-bold text-secondary uppercase tracking-widest mb-2">Why Choose Us</h2>
          <h3 className="text-3xl md:text-4xl font-serif font-bold mb-4">Your Partner in Success</h3>
          <p className="text-white/80 text-lg">
            We don't just write code; we build partnerships that drive real business value and national progress.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {reasons.map((reason, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="bg-white/5 backdrop-blur-sm border border-white/10 p-6 rounded-xl hover:bg-white/10 transition-colors"
            >
              <div className="w-12 h-12 bg-secondary rounded-lg flex items-center justify-center mb-4 text-primary font-bold">
                <reason.icon className="w-6 h-6" />
              </div>
              <h4 className="text-xl font-bold mb-3">{reason.title}</h4>
              <p className="text-white/70 leading-relaxed text-sm">
                {reason.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
