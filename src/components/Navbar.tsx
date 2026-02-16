'use client';

import { useState, useEffect } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils"; // Wait, I need to create utils first if I use it. I'll just keep it inline or create utils.

// Creating a simple clsx wrapper since I might not have lib/utils yet
function classNames(...classes: (string | undefined | null | false)[]) {
    return classes.filter(Boolean).join(' ');
}

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const navLinks = [
        { name: "Home", href: "#home" },
        { name: "About", href: "#about" },
        { name: "Experience", href: "#experience" },
        { name: "Achievements", href: "#achievements" },
        { name: "Projects", href: "#projects" },
        { name: "Contact", href: "#contact" },
    ];

    return (
        <header
            className={classNames(
                "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
                scrolled ? "bg-black/90 backdrop-blur-md shadow-lg py-4 border-b border-white/10" : "bg-transparent py-6"
            )}
        >
            <nav className="max-w-7xl mx-auto px-6 flex justify-between items-center">
                <Link href="#home" className="text-2xl font-bold font-montserrat group">
                    Anjali<span className="text-primary">.</span>
                </Link>

                {/* Desktop Nav */}
                <ul className="hidden md:flex gap-8">
                    {navLinks.map((link) => (
                        <li key={link.name}>
                            <Link
                                href={link.href}
                                className="text-gray-300 hover:text-primary transition-colors text-sm uppercase tracking-wide font-medium relative group"
                            >
                                {link.name}
                                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full"></span>
                            </Link>
                        </li>
                    ))}
                </ul>

                {/* Mobile Menu Button - Placeholder for brevity, can enhance later */}
                <div className="md:hidden text-white">
                    Menu
                </div>
            </nav>
        </header>
    );
}
