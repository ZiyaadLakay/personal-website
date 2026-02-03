import { motion } from "motion/react";
import { skills as skillsData } from "../../data/content";

export function Skills() {

  return (
    <section id="skills" className="py-16 md:py-24 px-6 relative overflow-hidden">
      {/* Floating gradient orbs - smaller on mobile */}
      <motion.div
        className="absolute top-0 left-1/4 w-48 h-48 md:w-72 md:h-72 bg-gradient-to-br from-cyan-300 to-blue-300 rounded-full blur-3xl opacity-20"
        animate={{
          y: [0, 100, 0],
          x: [0, 50, 0],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
      <motion.div
        className="absolute bottom-0 right-1/4 w-48 h-48 md:w-72 md:h-72 bg-gradient-to-br from-violet-300 to-purple-300 rounded-full blur-3xl opacity-20"
        animate={{
          y: [0, -100, 0],
          x: [0, -50, 0],
        }}
        transition={{
          duration: 15,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
      
      <div className="max-w-5xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <motion.h2
            className="text-4xl md:text-5xl mb-6 text-center"
            initial={{ opacity: 0, scale: 0.5 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, type: "spring" }}
          >
            {skillsData.heading}
          </motion.h2>
          <motion.p
            className="text-lg md:text-xl text-gray-600 text-center mb-12 md:mb-16 px-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            {skillsData.subheading}
          </motion.p>
          
          <div className="grid md:grid-cols-2 gap-6 md:gap-8">
            {skillsData.categories.map((category, categoryIndex) => (
              <motion.div
                key={category.category}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: categoryIndex * 0.1 }}
                whileHover={{ y: -5 }}
                className="bg-white p-6 md:p-8 rounded-2xl border border-gray-200 hover:border-black transition-all hover:shadow-lg relative overflow-hidden group"
              >
                <motion.div
                  className="absolute inset-0 bg-gradient-to-br from-violet-500/0 via-fuchsia-500/0 to-cyan-500/0 group-hover:from-violet-500/5 group-hover:via-fuchsia-500/5 group-hover:to-cyan-500/5 transition-all duration-300"
                />
                <motion.h3
                  className="text-xl md:text-2xl mb-4 md:mb-6 relative z-10"
                  initial={{ x: -20, opacity: 0 }}
                  whileInView={{ x: 0, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: categoryIndex * 0.1 + 0.2 }}
                >
                  {category.category}
                </motion.h3>
                <div className="flex flex-wrap gap-2 relative z-10">
                  {category.skills.map((skill, skillIndex) => (
                    <motion.span
                      key={skill}
                      initial={{ opacity: 0, scale: 0 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{
                        duration: 0.3,
                        delay: (categoryIndex * 0.1) + (skillIndex * 0.05),
                        type: "spring",
                        stiffness: 200,
                      }}
                      whileHover={{
                        scale: 1.1,
                        transition: { duration: 0.2 }
                      }}
                      className="px-3 md:px-4 py-1.5 md:py-2 bg-gray-100 hover:bg-black hover:text-white rounded-full text-sm cursor-default transition-colors"
                    >
                      {skill}
                    </motion.span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}