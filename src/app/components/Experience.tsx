import { motion } from "motion/react";
import { Briefcase, GraduationCap, MapPin, Calendar, ExternalLink } from "lucide-react";
import { experience as experienceData } from "../../data/content";

export function Experience() {
  return (
    <section id="experience" className="py-16 md:py-24 px-6 relative overflow-hidden">
      {/* Animated background gradient */}
      <motion.div
        className="absolute top-1/4 right-0 w-64 h-64 md:w-96 md:h-96 bg-gradient-to-br from-violet-200 to-purple-200 rounded-full blur-3xl opacity-20"
        animate={{
          scale: [1, 1.2, 1],
          x: [0, 50, 0],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
      <motion.div
        className="absolute bottom-1/4 left-0 w-64 h-64 md:w-96 md:h-96 bg-gradient-to-br from-cyan-200 to-blue-200 rounded-full blur-3xl opacity-20"
        animate={{
          scale: [1, 1.3, 1],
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
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            {experienceData.heading}
          </motion.h2>
          <motion.p
            className="text-lg md:text-xl text-gray-600 text-center mb-12 md:mb-16 px-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            {experienceData.subheading}
          </motion.p>
          
          {/* Timeline */}
          <div className="relative">
            {/* Timeline line - hidden on mobile */}
            <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 w-0.5 h-full bg-gradient-to-b from-violet-300 via-cyan-300 to-emerald-300 opacity-30" />
            
            {experienceData.timeline.map((item, index) => {
              const isEducation = item.role.includes("BSc") || item.role.includes("Degree") || item.company.includes("University");
              const Icon = isEducation ? GraduationCap : Briefcase;
              const isLeft = index % 2 === 0;
              
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.2 }}
                  className={`relative mb-12 md:mb-16 ${
                    isLeft ? "md:pr-8 md:text-right" : "md:pl-8 md:text-left"
                  } md:w-1/2 ${isLeft ? "md:ml-0" : "md:ml-auto"}`}
                >
                  {/* Timeline dot */}
                  <motion.div
                    className="hidden md:block absolute top-0 w-4 h-4 bg-white border-4 border-violet-500 rounded-full"
                    style={{
                      [isLeft ? "right" : "left"]: "-8.5px",
                    }}
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.2 + 0.3 }}
                    whileHover={{ scale: 1.5 }}
                  />
                  
                  <motion.div
                    className="bg-white p-6 md:p-8 rounded-2xl border border-gray-200 hover:border-black transition-all hover:shadow-xl group relative overflow-hidden"
                    whileHover={{ y: -5 }}
                  >
                    {/* Gradient overlay on hover */}
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-br from-violet-500/0 via-cyan-500/0 to-emerald-500/0 group-hover:from-violet-500/5 group-hover:via-cyan-500/5 group-hover:to-emerald-500/5 transition-all duration-300"
                    />
                    
                    <div className="relative z-10">
                      {/* Header */}
                      <div className="flex items-start gap-3 mb-4">
                        <motion.div
                          className="p-2 bg-gray-100 rounded-lg group-hover:bg-black group-hover:text-white transition-colors"
                          whileHover={{ rotate: 360 }}
                          transition={{ duration: 0.5 }}
                        >
                          <Icon className="w-5 h-5" />
                        </motion.div>
                        <div className="flex-1">
                          <h3 className="text-xl md:text-2xl font-semibold mb-1">
                            {item.role}
                          </h3>
                          {item.companyUrl ? (
                            <motion.a
                              href={item.companyUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-lg text-gray-700 hover:text-black inline-flex items-center gap-1.5 mb-2 group/link"
                              whileHover={{ x: 2 }}
                            >
                              {item.company}
                              <ExternalLink className="w-4 h-4 opacity-0 group-hover/link:opacity-100 transition-opacity" />
                            </motion.a>
                          ) : (
                            <p className="text-lg text-gray-700 mb-2">{item.company}</p>
                          )}
                          <div className="flex flex-wrap gap-3 text-sm text-gray-500">
                            <span className="inline-flex items-center gap-1">
                              <Calendar className="w-4 h-4" />
                              {item.period}
                            </span>
                            <span className="inline-flex items-center gap-1">
                              <MapPin className="w-4 h-4" />
                              {item.location}
                            </span>
                          </div>
                        </div>
                      </div>
                      
                      {/* Description */}
                      <p className="text-gray-600 mb-4">{item.description}</p>
                      
                      {/* Achievements */}
                      {item.achievements && item.achievements.length > 0 && (
                        <div className="mb-4">
                          <h4 className="text-sm font-semibold mb-2 text-gray-700">Key Achievements:</h4>
                          <ul className="space-y-1">
                            {item.achievements.map((achievement, i) => (
                              <motion.li
                                key={i}
                                initial={{ opacity: 0, x: isLeft ? 20 : -20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.3, delay: index * 0.2 + i * 0.1 }}
                                className="text-sm text-gray-600 flex items-start gap-2"
                              >
                                <span className="text-violet-500 mt-1">▸</span>
                                <span>{achievement}</span>
                              </motion.li>
                            ))}
                          </ul>
                        </div>
                      )}
                      
                      {/* Technologies */}
                      <div className="flex flex-wrap gap-2">
                        {item.technologies.map((tech, techIndex) => (
                          <motion.span
                            key={tech}
                            initial={{ opacity: 0, scale: 0 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{
                              duration: 0.3,
                              delay: index * 0.2 + techIndex * 0.05,
                              type: "spring",
                            }}
                            whileHover={{ scale: 1.1 }}
                            className="px-3 py-1 bg-gray-100 hover:bg-black hover:text-white rounded-full text-xs cursor-default transition-colors"
                          >
                            {tech}
                          </motion.span>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

