import ParticlesBackground from "@/components/ui/ParticlesBackground";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Experience from "@/components/Experience";
import Achievements from "@/components/Achievements";
import Projects from "@/components/Projects";
import Contact from "@/components/Contact";

export default function Home() {
    return (
        <main className="relative min-h-screen">
            <ParticlesBackground />
            <Navbar />
            <Hero />
            <About />
            <Experience />
            <Achievements />
            <Projects />
            <Contact />

            <footer className="py-6 text-center text-gray-500 text-sm">
                <p>© {new Date().getFullYear()} Anjali Minakshi. All rights reserved.</p>
            </footer>
        </main>
    );
}
