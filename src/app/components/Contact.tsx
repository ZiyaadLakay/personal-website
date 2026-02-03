import { motion } from "motion/react";
import { Mail, Github, Linkedin, ArrowRight } from "lucide-react";
import { contact as contactData, socialLinks, personalInfo } from "../../data/content";

export function Contact() {
  return (
    <section id="contact" className="py-16 md:py-24 px-6 relative overflow-hidden">
      {/* Simplified floating animated shapes - hidden on mobile */}
      <div className="hidden md:block">
        {[...Array(8)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full bg-gradient-to-br from-violet-300 to-fuchsia-300 opacity-10"
            style={{
              width: `${Math.random() * 100 + 50}px`,
              height: `${Math.random() * 100 + 50}px`,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, Math.random() * 100 - 50, 0],
              x: [0, Math.random() * 100 - 50, 0],
              scale: [1, 1.2, 1],
            }}
            transition={{
              duration: 10 + Math.random() * 10,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>
      
      <div className="max-w-3xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <motion.h2
            className="text-4xl md:text-5xl mb-6"
            initial={{ opacity: 0, scale: 0.5 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, type: "spring" }}
          >
            {contactData.heading}
          </motion.h2>
          <motion.p
            className="text-lg md:text-xl text-gray-600 mb-12 px-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            {contactData.description}
          </motion.p>
          
          <motion.div
            className="bg-gradient-to-br from-violet-50 to-fuchsia-50 p-8 md:p-12 rounded-3xl border border-gray-200 mb-12 relative overflow-hidden"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4 }}
            whileHover={{ scale: 1.02 }}
          >
            <div className="space-y-6 relative z-10">
              <motion.a
                href={socialLinks.email}
                className="flex items-center justify-center gap-4 text-xl md:text-2xl hover:text-gray-600 transition-colors group"
                whileHover={{ x: 5 }}
                whileTap={{ scale: 0.95 }}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.6 }}
              >
                <motion.div
                  whileHover={{ rotate: 360, scale: 1.2 }}
                  transition={{ duration: 0.5 }}
                >
                  <Mail className="w-8 h-8" />
                </motion.div>
                <span className="break-all">{personalInfo.email}</span>
                <motion.div
                  initial={{ opacity: 0, x: -10 }}
                  whileHover={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.2 }}
                  className="hidden sm:block"
                >
                  <ArrowRight className="w-6 h-6" />
                </motion.div>
              </motion.a>
              
              <div className="flex flex-col sm:flex-row gap-6 sm:gap-8 justify-center pt-4">
                <motion.a
                  href={socialLinks.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 text-lg hover:text-gray-600 transition-colors"
                  whileHover={{ y: -5, scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.7 }}
                >
                  <motion.div
                    whileHover={{ rotate: [0, -10, 10, 0] }}
                    transition={{ duration: 0.3 }}
                  >
                    <Github className="w-6 h-6" />
                  </motion.div>
                  <span>GitHub</span>
                </motion.a>
                
                <motion.a
                  href={socialLinks.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 text-lg hover:text-gray-600 transition-colors"
                  whileHover={{ y: -5, scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.8 }}
                >
                  <motion.div
                    whileHover={{ rotate: [0, -10, 10, 0] }}
                    transition={{ duration: 0.3 }}
                  >
                    <Linkedin className="w-6 h-6" />
                  </motion.div>
                  <span>LinkedIn</span>
                </motion.a>
              </div>
            </div>
          </motion.div>
          
          <motion.p
            className="text-gray-500 italic px-4"
            animate={{
              opacity: [0.5, 1, 0.5],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            {contactData.footer}
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
}