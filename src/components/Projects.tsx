'use client';

import { motion } from "framer-motion";
import { resume } from "@/data/resume";
import { ExternalLink, Github } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

export default function Projects() {
    return (
        <section id="projects" className="py-20 px-6 max-w-7xl mx-auto">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-center mb-16"
            >
                <h2 className="text-4xl font-bold font-montserrat mb-4">
                    My <span className="text-primary">Projects</span>
                </h2>
                <p className="text-gray-400 max-w-2xl mx-auto">
                    Here are some of the projects I've worked on, ranging from web development to AI integration.
                </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {resume.projects.map((project, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                        viewport={{ once: true }}
                        className="group relative bg-zinc-900 rounded-xl overflow-hidden border border-white/5 hover:border-primary/50 transition-all duration-300 hover:shadow-2xl hover:shadow-primary/10 flex flex-col h-full"
                    >
                        <div className="relative h-48 bg-zinc-800 overflow-hidden">
                            {project.image ? (
                                <Image
                                    src={project.image}
                                    alt={project.title}
                                    fill
                                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                                />
                            ) : (
                                <div className="flex items-center justify-center h-full group-hover:bg-zinc-700 transition-colors">
                                    <span className="text-4xl font-bold text-zinc-600 group-hover:text-primary/50">{project.title.charAt(0)}</span>
                                </div>
                            )}
                        </div>

                        <div className="p-6 flex flex-col flex-grow">
                            <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors flex items-center justify-between">
                                {project.title}
                                <div className="flex gap-2">
                                    <Link href={project.link} target="_blank" className="text-gray-400 hover:text-white"><Github size={18} /></Link>
                                </div>
                            </h3>
                            <p className="text-gray-400 text-sm mb-4 line-clamp-3 flex-grow">
                                {project.description}
                            </p>
                            <div className="flex flex-wrap gap-2 mt-auto">
                                {project.techStack.map((tech, i) => (
                                    <span key={i} className="text-xs px-2 py-1 bg-black rounded text-zinc-300 border border-zinc-800">
                                        {tech}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>
        </section>
    );
}
