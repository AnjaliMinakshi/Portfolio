'use client';

import { motion } from "framer-motion";
import { Mail, Linkedin, Github } from "lucide-react";
import { resume } from "@/data/resume";
import Link from "next/link";

export default function Contact() {
    return (
        <section id="contact" className="py-20 px-6 max-w-4xl mx-auto mb-20">
            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="bg-gradient-to-br from-zinc-900 to-black p-8 md:p-12 rounded-3xl border border-white/10 text-center relative overflow-hidden"
            >
                <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>

                <h2 className="text-4xl font-bold font-montserrat mb-6 relative z-10">
                    Get In <span className="text-primary">Touch</span>
                </h2>
                <p className="text-gray-400 mb-8 max-w-xl mx-auto relative z-10">
                    Whether you have a question, a project idea, or just want to say hi, feel free to reach out!
                </p>

                <div className="flex justify-center gap-8 mb-10 relative z-10">
                    <Link href={`mailto:${resume.personalInfo.email}`} className="flex flex-col items-center gap-2 group">
                        <div className="w-12 h-12 bg-zinc-800 rounded-full flex items-center justify-center group-hover:bg-primary group-hover:text-black transition-all">
                            <Mail size={24} />
                        </div>
                        <span className="text-sm text-gray-400 group-hover:text-primary transition-colors">Email</span>
                    </Link>
                    <Link href={resume.personalInfo.linkedin} target="_blank" className="flex flex-col items-center gap-2 group">
                        <div className="w-12 h-12 bg-zinc-800 rounded-full flex items-center justify-center group-hover:bg-[#0077b5] group-hover:text-white transition-all">
                            <Linkedin size={24} />
                        </div>
                        <span className="text-sm text-gray-400 group-hover:text-primary transition-colors">LinkedIn</span>
                    </Link>
                    <Link href={resume.personalInfo.github} target="_blank" className="flex flex-col items-center gap-2 group">
                        <div className="w-12 h-12 bg-zinc-800 rounded-full flex items-center justify-center group-hover:bg-white group-hover:text-black transition-all">
                            <Github size={24} />
                        </div>
                        <span className="text-sm text-gray-400 group-hover:text-primary transition-colors">GitHub</span>
                    </Link>
                </div>

                <a
                    href={`mailto:${resume.personalInfo.email}`}
                    className="inline-block bg-white text-black font-bold py-3 px-8 rounded-full hover:bg-primary hover:text-white transition-all duration-300 transform hover:scale-105 relative z-10 shadow-lg shadow-white/10"
                >
                    Say Hello
                </a>
            </motion.div>
        </section>
    );
}
