'use client';

import { motion } from "framer-motion";
import { resume } from "@/data/resume";
import { Award } from "lucide-react";

export default function Achievements() {
    return (
        <section id="achievements" className="py-20 px-6 max-w-4xl mx-auto">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-center mb-16"
            >
                <h2 className="text-4xl font-bold font-montserrat mb-4">
                    Certifications & <span className="text-primary">Achievements</span>
                </h2>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {resume.achievements.map((achievement, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ delay: index * 0.1 }}
                        viewport={{ once: true }}
                        className="bg-zinc-900/50 p-6 rounded-xl border border-white/5 hover:border-primary/30 transition-all hover:bg-zinc-900 group"
                    >
                        <div className="flex items-start gap-4">
                            <div className="bg-primary/10 p-3 rounded-full text-primary group-hover:bg-primary group-hover:text-black transition-colors">
                                <Award size={24} />
                            </div>
                            <div>
                                <h3 className="text-lg font-bold mb-1 group-hover:text-primary transition-colors">{achievement.title}</h3>
                                <p className="text-gray-400 text-sm mb-2">{achievement.organization}</p>
                                <div className="text-xs text-gray-500 font-mono mb-2">{achievement.date}</div>
                                <p className="text-gray-400 text-sm leading-relaxed">
                                    {achievement.description}
                                </p>
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>
        </section>
    );
}
