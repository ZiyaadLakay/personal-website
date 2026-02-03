import { motion } from "motion/react";
import { Coffee, Code, Sparkles } from "lucide-react";
import { about } from "../../data/content";

export function About() {
  // Map icons to the highlights
  const iconMap = [Code, Coffee, Sparkles];
  const highlights = about.highlights.map((highlight, index) => ({
    ...highlight,
    icon: iconMap[index] || Code,
  }));

  return (
    <section className="py-16 md:py-24 px-6 bg-gray-50 relative overflow-hidden">
      {/* Simplified animated background pattern - hidden on mobile */}
      <div className="absolute inset-0 opacity-5 hidden md:block">
        {[...Array(12)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-32 h-32 border border-black rounded-full"
            style={{
              left: `${(i % 4) * 25}%`,
              top: `${Math.floor(i / 4) * 33}%`,
            }}
            animate={{
              scale: [1, 1.2, 1],
              rotate: [0, 180, 360],
            }}
            transition={{
              duration: 10 + i,
              repeat: Infinity,
              ease: "linear",
            }}
          />
        ))}
      </div>
      
      <div className="max-w-5xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <motion.h2
            className="text-4xl md:text-5xl mb-6 text-center"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            {about.heading}
          </motion.h2>
          <motion.p
            className="text-lg md:text-xl text-gray-600 text-center mb-12 md:mb-16 max-w-3xl mx-auto px-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            {about.description}
          </motion.p>
          
          <div className="grid md:grid-cols-3 gap-6 md:gap-8">
            {highlights.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -5 }}
                className="bg-white p-6 md:p-8 rounded-2xl border border-gray-200 hover:border-black transition-all hover:shadow-lg relative overflow-hidden group"
              >
                <motion.div
                  className="absolute inset-0 bg-gradient-to-br from-violet-500/0 to-fuchsia-500/0 group-hover:from-violet-500/5 group-hover:to-fuchsia-500/5 transition-all duration-300"
                />
                <motion.div
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 + 0.3, type: "spring" }}
                  whileHover={{ rotate: 360, scale: 1.1 }}
                >
                  <item.icon className="w-10 h-10 mb-4 relative z-10" />
                </motion.div>
                <h3 className="text-xl mb-3 relative z-10">{item.title}</h3>
                <p className="text-gray-600 relative z-10">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}