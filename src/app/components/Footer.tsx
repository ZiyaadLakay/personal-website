import { motion } from "motion/react";
import { footer as footerData, personalInfo } from "../../data/content";

export function Footer() {
  return (
    <footer className="py-8 md:py-12 px-6 border-t border-gray-200 relative overflow-hidden">
      {/* Subtle animated background */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-r from-violet-50 via-transparent to-fuchsia-50 opacity-30"
        animate={{
          x: ["-100%", "100%"],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "linear",
        }}
      />
      
      <div className="max-w-5xl mx-auto relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <motion.p
            className="text-gray-600 text-sm md:text-base text-center md:text-left"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            {footerData.copyright}
          </motion.p>
          <div className="flex gap-6 text-sm text-gray-500">
            <motion.button 
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="hover:text-black transition-colors"
              whileHover={{ y: -3 }}
              whileTap={{ scale: 0.95 }}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              Back to top ↑
            </motion.button>
          </div>
        </div>
        <motion.p
          className="text-center text-xs md:text-sm text-gray-400 mt-6 px-4"
          animate={{
            opacity: [0.3, 0.6, 0.3],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          {footerData.disclaimer}
        </motion.p>
      </div>
    </footer>
  );
}