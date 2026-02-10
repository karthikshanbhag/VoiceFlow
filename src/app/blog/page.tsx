"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { ArrowLeft, Music, BookOpen, Calendar, Server, Star } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

function TypewriterText({ text }: { text: string }) {
    const [displayedText, setDisplayedText] = useState("");
    const [currentIndex, setCurrentIndex] = useState(0);

    useEffect(() => {
        if (currentIndex < text.length) {
            const timeout = setTimeout(() => {
                setDisplayedText((prev) => prev + text[currentIndex]);
                setCurrentIndex((prev) => prev + 1);
            }, 100);
            return () => clearTimeout(timeout);
        }
    }, [currentIndex, text]);

    return (
        <span className="font-serif text-6xl md:text-8xl text-black tracking-tight leading-none">
            {displayedText}
            <motion.span
                animate={{ opacity: [0, 1, 0] }}
                transition={{ duration: 0.8, repeat: Infinity, ease: "linear" }}
                className="ml-1 inline-block w-1 h-12 md:h-20 bg-black align-middle"
            />
        </span>
    );
}

const personas = [
    {
        id: "songwriter",
        title: "The Songwriter",
        icon: Music,
        quote: "Melodies are fleeting. I catch them before they fade.",
        description: "Capture hummed melodies and whispered lyrics instantly. zhispr distinguishes between musical phrasing and spoken word, ensuring your creative spark is preserved exactly as it came to you."
    },
    {
        id: "novelist",
        title: "The Novelist",
        icon: BookOpen,
        quote: "Dialogue serves no one if it stays in my head.",
        description: "Dictate entire scenes while walking. Our engine handles character voices and rapid-fire dialogue with surprising accuracy, letting you write without being tethered to a desk."
    },
    {
        id: "planner",
        title: "The Event Planner",
        icon: Calendar,
        quote: "Chaos is my canvas, voice is my brush.",
        description: "Manage vendor lists, client requests, and timeline adjustments on the fly. Turn a chaotic stream of consciousness into a structured to-do list in seconds."
    },
    {
        id: "architect",
        title: "The IT Architect",
        icon: Server,
        quote: "Complex systems, explained simply.",
        description: "Document complex system flows and architectural decisions. Perfect for capturing the 'why' behind the code during whiteboard sessions or rubber-duck debugging."
    }
];

function UseCasesSection() {
    const [activePersona, setActivePersona] = useState(personas[0]);

    return (
        <section className="py-24 bg-gray-50">
            <div className="max-w-6xl mx-auto px-6">
                <h2 className="text-3xl font-extrabold mb-12 tracking-tight">Built for Visionaries.</h2>
                <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
                    {/* Tabs */}
                    <div className="md:col-span-4 space-y-2">
                        {personas.map((persona) => (
                            <button
                                key={persona.id}
                                onClick={() => setActivePersona(persona)}
                                className={`w-full text-left px-6 py-4 rounded-xl transition-all duration-300 flex items-center gap-4 ${activePersona.id === persona.id
                                    ? "bg-black text-white shadow-lg scale-105"
                                    : "bg-white text-gray-500 hover:bg-gray-100 hover:text-black"
                                    }`}
                            >
                                <persona.icon size={20} />
                                <span className="font-bold tracking-wide">{persona.title}</span>
                            </button>
                        ))}
                    </div>

                    {/* Content Area */}
                    <div className="md:col-span-8 bg-white p-12 rounded-3xl border border-gray-100 shadow-xl relative overflow-hidden flex flex-col justify-center min-h-[400px]">
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={activePersona.id}
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                                transition={{ duration: 0.4 }}
                                className="space-y-6 relative z-10"
                            >
                                <div className="text-6xl text-gray-100 absolute -top-8 -left-8 -z-10">
                                    <activePersona.icon size={120} strokeWidth={1} />
                                </div>
                                <h3 className="text-2xl font-serif italic text-gray-900">"{activePersona.quote}"</h3>
                                <p className="text-lg text-gray-500 leading-relaxed font-medium">
                                    {activePersona.description}
                                </p>
                            </motion.div>
                        </AnimatePresence>
                    </div>
                </div>
            </div>
        </section>
    );
}


const testimonials = [
    {
        name: "Elena R.",
        role: "Jazz Vocalist",
        text: "zhispr catches the nuances of my scatting that other engines miss completely. It's an essential part of my songwriting process now."
    },
    {
        name: "Marcus T.",
        role: "Senior DevOps",
        text: "I document my infrastructure changes by talking to myself. zhispr turns that into coherent documentation. It's like magic."
    },
    {
        name: "Sarah L.",
        role: "Bestselling Author",
        text: "My best ideas come when I'm walking my dog. zhispr is the only tool that reliably captures my whispers without making me feel self-conscious."
    }
];

function Testimonials() {
    return (
        <section className="py-32 bg-white">
            <div className="max-w-6xl mx-auto px-6">
                <div className="mb-16 text-center">
                    <h2 className="text-4xl font-extrabold tracking-tight mb-4">Trusted by the Obsessive.</h2>
                    <p className="text-gray-500">Join thousands of creators who refuse to compromise.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {testimonials.map((t, i) => (
                        <motion.div
                            key={i}
                            whileHover={{ y: -10 }}
                            className="p-8 bg-gray-50 rounded-2xl border border-gray-100 relative group"
                        >
                            <div className="absolute top-6 right-6 text-gray-200">
                                <Star size={24} fill="currentColor" />
                            </div>
                            <p className="text-lg font-medium text-gray-700 leading-relaxed mb-6 relative z-10">"{t.text}"</p>
                            <div>
                                <div className="font-bold text-black">{t.name}</div>
                                <div className="text-sm text-gray-400 font-medium uppercase tracking-wider">{t.role}</div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default function BlogPage() {
    return (
        <div className="min-h-screen bg-white text-black font-sans selection:bg-black selection:text-white flex flex-col">
            {/* Navigation */}
            <nav className="sticky top-0 w-full z-50 bg-white/90 backdrop-blur-lg border-b border-gray-100/50">
                <div className="max-w-6xl mx-auto px-6 h-20 flex items-center justify-between">
                    <Link href="/" className="text-2xl font-extrabold tracking-tight hover:opacity-80 transition-opacity">
                        zhispr.
                    </Link>
                    <div className="flex gap-8 text-sm font-semibold tracking-normal text-gray-500">
                        <Link href="/" className="hover:text-black transition-colors flex items-center gap-2">
                            <ArrowLeft size={16} /> Back to Home
                        </Link>
                    </div>
                </div>
            </nav>

            {/* Main Content */}
            <main className="flex-grow bg-white z-10 relative">
                <div className="max-w-4xl mx-auto text-center px-6 py-32 md:py-48">
                    <TypewriterText text="Hush to Text" />
                    <p className="mt-8 text-xl text-gray-500 max-w-2xl mx-auto">
                        Explore how creative professionals use zhispr to capture the ephemeral.
                    </p>
                </div>

                <UseCasesSection />
                <Testimonials />
            </main>

            {/* Footer */}
            <footer className="py-12 bg-white border-t border-gray-100 text-center">
                <p className="text-gray-400 font-medium text-sm">&copy; {new Date().getFullYear()} zhispr labs. All rights reserved.</p>
            </footer>
        </div>
    );
}
