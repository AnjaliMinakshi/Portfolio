'use client';

import { motion } from "framer-motion";
import TypingEffect from "@/components/ui/TypingEffect";
import { Github, Linkedin, Mail, FileText } from "lucide-react";
import Link from "next/link";
import { resume } from "@/data/resume";

export default function Hero() {
    return (
        <section id="home" className="relative h-screen flex flex-col justify-center items-center text-center z-10 px-4">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
            >
                <h1 className="text-5xl md:text-7xl font-bold font-montserrat mb-4">
                    Hello, I'm <span className="text-primary">{resume.personalInfo.name}</span>
                </h1>

                <div className="text-2xl md:text-4xl font-light text-muted mb-8 h-12 flex items-center justify-center gap-2">
                    <span>I am a</span>
                    <TypingEffect words={["Full-Stack Developer", "Java Enthusiast", "UI/UX Designer", "Problem Solver"]} />
                </div>

                <div className="flex gap-6 justify-center mt-8">
                    <Link href={resume.personalInfo.github} target="_blank" className="hover:text-primary transition-colors hover:scale-110 transform duration-200">
                        <Github size={32} />
                    </Link>
                    <Link href={resume.personalInfo.linkedin} target="_blank" className="hover:text-primary transition-colors hover:scale-110 transform duration-200">
                        <Linkedin size={32} />
                    </Link>
                    <Link href={`mailto:${resume.personalInfo.email}`} className="hover:text-primary transition-colors hover:scale-110 transform duration-200">
                        <Mail size={32} />
                    </Link>
                    {/* Resume Download Placeholder */}
                    <a href="/resume.pdf" download="Anjali_Minakshi_Resume.pdf" className="hover:text-primary transition-colors hover:scale-110 transform duration-200" title="Download Resume">
                        <FileText size={32} />
                    </a>
                </div>

                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1, duration: 1 }}
                    className="mt-16"
                >
                    <Link href="#about" className="group border-2 border-primary text-primary px-8 py-3 rounded-full hover:bg-primary hover:text-black transition-all font-semibold uppercase tracking-wider">
                        View my work
                    </Link>
                </motion.div>

            </motion.div>
        </section>
    );
}
