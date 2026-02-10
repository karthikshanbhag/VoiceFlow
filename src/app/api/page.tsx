"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Smartphone, Code, Copy, Check } from "lucide-react";
import { motion } from "framer-motion";

function HowItWorks() {
    return (
        <section className="py-24 bg-gray-50/50">
            <div className="max-w-6xl mx-auto px-6">
                <div className="text-center mb-16">
                    <h2 className="text-4xl font-extrabold tracking-tight mb-4">How it works</h2>
                    <p className="text-gray-500 font-medium">From thought to text in three simple steps.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {[
                        { step: "01", title: "Record", desc: "Tap the mic and speak naturally. Even whispers are captured with crystal clarity." },
                        { step: "02", title: "Transcribe", desc: "Our engine processes audio in real-time, converting speech to accurate text." },
                        { step: "03", title: "Export", desc: "Copy your transcript with one click or sync it directly to your favorite apps." }
                    ].map((item, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.2 }}
                            className="relative p-8 rounded-3xl bg-white border border-gray-100 shadow-sm hover:shadow-md transition-shadow"
                        >
                            <div className="text-6xl font-extrabold text-gray-100 absolute top-4 right-6 select-none opacity-50">
                                {item.step}
                            </div>
                            <div className="relative z-10">
                                <h3 className="text-xl font-bold mb-3 mt-4">{item.title}</h3>
                                <p className="text-gray-500 text-sm font-medium leading-relaxed">{item.desc}</p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}

function AppIntegration() {
    return (
        <section className="py-24 bg-black text-white overflow-hidden">
            <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
                <div className="order-2 md:order-1 space-y-8">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-xs font-bold tracking-widest uppercase border border-white/20">
                        <Smartphone size={14} /> Integration Showcase
                    </div>
                    <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight leading-tight">
                        Meet <span className="text-transparent bg-clip-text bg-gradient-to-r from-gray-200 to-gray-500">EchoLog.</span>
                    </h2>
                    <p className="text-gray-400 text-lg leading-relaxed font-medium">
                        The minimal journaling app that uses zhispr to turn your midnight ramblings into structured, tagged entries automatically.
                    </p>
                    <div className="bg-gray-900 rounded-xl p-6 border border-gray-800 font-mono text-sm overflow-x-auto">
                        <div className="flex items-center gap-2 mb-4 text-gray-500 border-b border-gray-800 pb-2">
                            <Code size={14} /> <span>api_integration.ts</span>
                        </div>
                        <code className="text-gray-300">
                            <span className="text-purple-400">const</span> transcript = <span className="text-purple-400">await</span> zhispr.transcribe({'{'}<br />
                            &nbsp;&nbsp;audio: recordingBlob,<br />
                            &nbsp;&nbsp;mode: <span className="text-green-400">'fast'</span>,<br />
                            &nbsp;&nbsp;detectLanguage: <span className="text-blue-400">true</span><br />
                            {'}'});
                        </code>
                    </div>
                </div>

                <div className="order-1 md:order-2 relative flex justify-center">
                    {/* Abstract Phone UI */}
                    <motion.div
                        initial={{ y: 20, opacity: 0 }}
                        whileInView={{ y: 0, opacity: 1 }}
                        transition={{ duration: 0.8 }}
                        className="w-72 h-[500px] bg-white rounded-[3rem] border-8 border-gray-800 shadow-2xl overflow-hidden relative"
                    >
                        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-6 bg-gray-800 rounded-b-2xl z-20"></div>
                        <div className="w-full h-full bg-gray-50 p-6 flex flex-col pt-12">
                            <div className="h-4 w-12 bg-gray-200 rounded mb-8"></div>
                            <div className="space-y-4">
                                <div className="p-4 bg-white rounded-2xl shadow-sm border border-gray-100">
                                    <div className="h-2 w-16 bg-gray-100 rounded mb-2"></div>
                                    <div className="text-xs text-gray-400">Just now</div>
                                    <p className="text-xs font-serif mt-2 text-gray-600">"The rain in Tokyo hits different..."</p>
                                </div>
                                <div className="p-4 bg-white rounded-2xl shadow-sm border border-gray-100 opacity-60">
                                    <div className="h-2 w-16 bg-gray-100 rounded mb-2"></div>
                                    <div className="text-xs text-gray-400">Yesterday</div>
                                </div>
                            </div>
                            <div className="mt-auto flex justify-center pb-4">
                                <div className="w-16 h-16 rounded-full bg-black flex items-center justify-center text-white shadow-lg">
                                    <div className="w-1 h-4 bg-white animate-pulse"></div>
                                    <div className="w-1 h-6 bg-white mx-1 animate-pulse delay-75"></div>
                                    <div className="w-1 h-3 bg-white animate-pulse delay-150"></div>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}

const apiDocs = {
    text: `curl -X 'POST' \\
  'https://notesonanything-api-233398182314.us-central1.run.app/talk/' \\
  -H 'accept: application/json' \\
  -H 'X-API-Key: <API-KEY>' \\
  -H 'Content-Type: application/json' \\
  -d '{
  "max_tokens": 120,
  "temperature": 0.1,
  "text": "Text"
}'`,
    voice: `curl -X 'POST' \\
  'https://notesonanything-api-233398182314.us-central1.run.app/voice-to-text/' \\
  -H 'accept: application/json' \\
  -H 'X-API-Key: <API-KEY>' \\
  -H 'Content-Type: multipart/form-data' \\
  -F 'file=@test-record.m4a;type=audio/x-m4a'`
};

function ApiDocumentation() {
    const [activeTab, setActiveTab] = useState<'text' | 'voice'>('text');
    const [copied, setCopied] = useState(false);

    const handleCopy = () => {
        navigator.clipboard.writeText(apiDocs[activeTab]);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <section className="py-24 bg-gray-900 text-white border-t border-gray-800">
            <div className="max-w-4xl mx-auto px-6">
                <div className="text-center mb-16">
                    <h2 className="text-3xl font-extrabold tracking-tight mb-4">Start Building.</h2>
                    <p className="text-gray-400 font-medium">Integrate zhispr into your application in minutes.</p>
                </div>

                <div className="bg-black rounded-2xl border border-gray-800 overflow-hidden shadow-2xl">
                    <div className="flex border-b border-gray-800">
                        <button
                            onClick={() => setActiveTab('text')}
                            className={`px-6 py-4 text-sm font-bold tracking-wide transition-colors ${activeTab === 'text' ? 'bg-gray-800 text-white' : 'text-gray-500 hover:text-white'
                                }`}
                        >
                            Text Generation
                        </button>
                        <button
                            onClick={() => setActiveTab('voice')}
                            className={`px-6 py-4 text-sm font-bold tracking-wide transition-colors ${activeTab === 'voice' ? 'bg-gray-800 text-white' : 'text-gray-500 hover:text-white'
                                }`}
                        >
                            Speech to Text
                        </button>
                    </div>

                    <div className="p-6 md:p-8 relative group">
                        <button
                            onClick={handleCopy}
                            className="absolute top-4 right-4 p-2 rounded-lg bg-gray-800 text-gray-400 hover:text-white hover:bg-gray-700 transition-all opacity-0 group-hover:opacity-100"
                        >
                            {copied ? <span className="text-xs font-bold text-green-400 flex items-center gap-1"><Check size={12} /> Copied!</span> : <Copy size={16} />}
                        </button>
                        <pre className="font-mono text-sm leading-relaxed overflow-x-auto text-gray-300">
                            <code>{apiDocs[activeTab]}</code>
                        </pre>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default function ApiPage() {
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

            <main className="flex-grow">
                <div className="pt-32 pb-16 text-center px-6">
                    <h1 className="text-5xl md:text-7xl font-extrabold tracking-tighter mb-6">
                        Build with <span className="text-transparent bg-clip-text bg-gradient-to-r from-gray-900 via-gray-500 to-gray-900 animate-text">zhispr.</span>
                    </h1>
                    <p className="text-xl text-gray-500 max-w-2xl mx-auto">
                        Power your applications with the world's most elegant whisper-to-text engine.
                    </p>
                </div>

                <HowItWorks />
                <AppIntegration />
                <ApiDocumentation />
            </main>

            {/* Footer */}
            <footer className="py-12 bg-white border-t border-gray-100 text-center">
                <p className="text-gray-400 font-medium text-sm">&copy; {new Date().getFullYear()} zhispr labs. All rights reserved.</p>
            </footer>
        </div>
    );
}
