'use client';

import { motion } from "framer-motion";
import { resume } from "@/data/resume";
import Image from "next/image";

export default function About() {
    return (
        <section id="about" className="py-20 px-6 max-w-7xl mx-auto min-h-screen flex items-center">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                {/* Left Side - Image/Profile */}
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                    className="relative group"
                >
                    <div className="absolute inset-0 bg-gradient-to-tr from-primary to-secondary rounded-2xl blur-lg opacity-50 group-hover:opacity-80 transition-opacity duration-300"></div>
                    {/* Using a placeholder div since I don't have the user's photo file name handy yet using what I have or generic placeholder */}
                    <div className="relative bg-zinc-900 rounded-2xl p-2 md:p-4 overflow-hidden border border-white/10 group-hover:scale-[1.02] transition-transform duration-300">
                        <div className="aspect-square bg-zinc-800 rounded-xl flex items-center justify-center overflow-hidden relative">
                            <Image
                                src="/me.png"
                                alt="Anjali Minakshi"
                                fill
                                className="object-cover"
                                onError={(e) => {
                                    // Fallback if image not found - this logic is tricky in SSR but valid in client component
                                    // actually standard next/image doesn't have simple error fallback prop that replaces src efficiently
                                    // so I'll trust the user places the file.
                                }}
                            />
                            {/* Fallback text if image fails to load (visible only if image is broken/missing) is hard with next/image without state */}
                        </div>
                    </div>
                </motion.div>

                {/* Right Side - Bio */}
                <motion.div
                    initial={{ opacity: 0, x: 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    viewport={{ once: true }}
                >
                    <h2 className="text-4xl font-bold font-montserrat mb-6">
                        About <span className="text-primary">Me</span>
                    </h2>
                    <p className="text-lg text-gray-300 leading-relaxed mb-6">
                        {resume.personalInfo.about}
                    </p>
                    <p className="text-gray-400 mb-8">
                        I specialize in building scalable, high-performance web applications using the MERN stack.
                        With a strong foundation in Java and DSA, I enjoy solving complex problems and optimizing code for efficiency.
                    </p>

                    <div className="flex flex-wrap gap-3 mb-8">
                        {resume.skills.slice(0, 8).map((skill, index) => (
                            <span key={index} className="px-4 py-2 bg-zinc-900 border border-zinc-700 rounded-full text-sm hover:border-primary hover:text-primary transition-colors cursor-default">
                                {skill}
                            </span>
                        ))}
                    </div>

                    <a href="/resume.pdf" download="Anjali_Minakshi_Resume.pdf" className="inline-block bg-primary text-black font-bold py-3 px-8 rounded-full hover:bg-white transition-colors duration-300">
                        Download Resume
                    </a>
                </motion.div>
            </div>
        </section>
    );
}
