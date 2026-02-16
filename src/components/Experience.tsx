'use client';

import { motion } from "framer-motion";
import { resume } from "@/data/resume";

export default function Experience() {
    return (
        <section id="experience" className="py-20 px-6 max-w-4xl mx-auto">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-center mb-16"
            >
                <h2 className="text-4xl font-bold font-montserrat mb-4">
                    Experience & <span className="text-primary">Education</span>
                </h2>
            </motion.div>

            <div className="relative border-l-2 border-zinc-800 ml-4 md:ml-0 md:pl-8 space-y-12">
                {/* Experience */}
                <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-primary shadow-[0_0_10px_var(--primary)]"></div>

                {resume.experience.map((exp, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1 }}
                        viewport={{ once: true }}
                        className="relative pl-8 md:pl-0"
                    >
                        <div className="md:absolute md:-left-10 md:top-1 w-6 h-6 rounded-full bg-zinc-900 border-2 border-primary z-10 hidden md:block"></div>

                        <div className="bg-zinc-900/50 p-6 rounded-xl border border-white/5 hover:border-primary/30 transition-colors">
                            <span className="text-primary text-sm font-bold tracking-wider mb-2 block">{exp.duration}</span>
                            <h3 className="text-xl font-bold mb-1">{exp.role}</h3>
                            <h4 className="text-gray-400 mb-4">{exp.company}</h4>
                            <ul className="list-disc list-inside space-y-2 text-gray-300 text-sm">
                                {exp.description.map((desc, i) => (
                                    <li key={i}>{desc}</li>
                                ))}
                            </ul>
                        </div>
                    </motion.div>
                ))}

                {/* Education Separator */}
                <div className="py-8"></div>

                {resume.education.map((edu, index) => (
                    <motion.div
                        key={`edu-${index}`}
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.2 + (index * 0.1) }}
                        viewport={{ once: true }}
                        className="relative pl-8 md:pl-0"
                    >
                        <div className="md:absolute md:-left-10 md:top-1 w-6 h-6 rounded-full bg-zinc-900 border-2 border-secondary z-10 hidden md:block"></div>

                        <div className="bg-zinc-900/50 p-6 rounded-xl border border-white/5 hover:border-secondary/30 transition-colors">
                            <span className="text-secondary text-sm font-bold tracking-wider mb-2 block">{edu.year}</span>
                            <h3 className="text-xl font-bold mb-1">{edu.degree}</h3>
                            <h4 className="text-gray-400 mb-2">{edu.institution}</h4>
                            <p className="text-gray-500 text-sm">Percentage: {edu.score}</p>
                        </div>
                    </motion.div>
                ))}

            </div>
        </section>
    );
}
