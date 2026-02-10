"use client";

import { useState, useEffect } from "react";
import { Mic, Square, Loader2, RotateCcw, Copy, ArrowRight, Sparkles, Code2, PenTool, FileText } from "lucide-react";
import { useAudioRecorder } from "@/hooks/useAudioRecorder";
import { motion, AnimatePresence } from "framer-motion";

const features = [
  {
    title: "Zero Latency.",
    description: "Built on a lightning-fast stack to ensure your thoughts are captured the moment they occur.",
    icon: Sparkles
  },
  {
    title: "Whisper Engine.",
    description: "Advanced audio processing tuned specifically for low-volume and ambient speech patterns.",
    icon: Mic
  },
  {
    title: "Developer First.",
    description: "Seamlessly integrate our transcription accuracy into your own applications via robust API.",
    icon: Code2
  }
];

const useCases = [
  { title: "Journaling", icon: PenTool, text: "Capture your daily reflections without breaking flow." },
  { title: "Code Comments", icon: Code2, text: "Dictate complex logic explanations while you code." },
  { title: "Meeting Notes", icon: FileText, text: "Transcribe key takeaways instantly during calls." },
  { title: "Songwriting", icon: Mic, text: "Record melodies and lyrics before they fade away." },
];

function FlowingCodeStream({ isRecording }: { isRecording: boolean }) {
  // Generate distinct streams of "code" (dots/dashes) - using useEffect to avoid hydration issues
  const [streams, setStreams] = useState<Array<{
    id: number;
    y: number;
    duration: number;
    delay: number;
    opacity: number;
    size: number;
  }>>([]);

  useEffect(() => {
    // Only generate random values on client-side after mount
    setStreams(
      [...Array(12)].map((_, i) => ({
        id: i,
        y: Math.random() * 100,
        duration: 15 + Math.random() * 20,
        delay: Math.random() * -20,
        opacity: 0.1 + Math.random() * 0.3,
        size: Math.random() > 0.8 ? 3 : 2,
      }))
    );
  }, []);


  return (
    <div className="absolute inset-x-0 -top-20 -bottom-20 overflow-hidden pointer-events-none select-none">
      {streams.length > 0 && streams.map((stream) => (
        <motion.div
          key={stream.id}
          className="absolute left-0 right-0 flex gap-4"
          style={{ top: `${stream.y}%`, opacity: stream.opacity }}
          animate={{
            x: ["-100%", "100%"], // Move across screen continuously
          }}
          transition={{
            duration: isRecording ? stream.duration / 2 : stream.duration, // Speed up when recording
            repeat: Infinity,
            ease: "linear",
            delay: stream.delay,
          }}
        >
          {/* Repeated pattern of dots/dashes to form the stream */}
          {[...Array(30)].map((_, j) => (
            <div
              key={j}
              className={`rounded-full bg-gray-400 ${j % 3 === 0 ? 'w-2 h-1' : 'w-1 h-1'}`}
              style={{
                marginLeft: `${(j * 50) % 200}px`, // Deterministic spacing
              }}
            />
          ))}
        </motion.div>
      ))}

      {/* Central "Collector" Ring - pulses when recording */}
      <div className="absolute inset-0 flex items-center justify-center">
        <motion.div
          className="w-64 h-64 rounded-full border border-gray-200/50"
          animate={isRecording ? { scale: [1, 1.1, 1], opacity: [0.5, 0.8, 0.5] } : { scale: 1, opacity: 0.3 }}
          transition={{ duration: 2, repeat: Infinity }}
        />
      </div>
    </div>
  );
}

function InteractiveFeatureGrid() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-12 max-w-6xl mx-auto py-32 border-t border-gray-100">
      {features.map((feature, index) => (
        <motion.div
          key={index}
          whileHover={{ y: -5 }}
          className="space-y-4 p-6 rounded-2xl hover:bg-gray-50 transition-colors cursor-default group"
        >
          <div className="w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center group-hover:bg-black group-hover:text-white transition-colors duration-300">
            <feature.icon size={24} />
          </div>
          <h3 className="text-xl font-bold tracking-tight">{feature.title}</h3>
          <p className="text-gray-500 leading-relaxed font-medium">
            {feature.description}
          </p>
        </motion.div>
      ))}
    </div>
  );
}


function UseCasesCarousel() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % useCases.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="py-24 overflow-hidden">
      <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <div>
          <h2 className="text-4xl font-extrabold font-serif tracking-tight mb-6">Built for every workflow.</h2>
          <p className="text-gray-500 font-medium text-lg leading-relaxed">
            Whether you're a developer, writer, or dreamer, zhispr adapts to your needs.
          </p>
        </div>

        <div className="relative h-64 bg-black rounded-3xl p-8 md:p-12 flex items-center shadow-2xl overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={index}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.5 }}
              className="space-y-4 md:space-y-6 w-full"
            >
              <div className="flex items-center gap-4 text-white/50">
                {(() => {
                  const Icon = useCases[index].icon;
                  return <Icon size={24} />;
                })()}
                <span className="text-sm font-bold tracking-widest uppercase">{useCases[index].title}</span>
              </div>
              <p className="text-2xl md:text-3xl font-bold text-white leading-snug">
                "{useCases[index].text}"
              </p>
            </motion.div>
          </AnimatePresence>

          <div className="absolute bottom-6 right-8 flex gap-2">
            {useCases.map((_, i) => (
              <div
                key={i}
                className={`w-2 h-2 rounded-full transition-all duration-300 ${i === index ? 'bg-white w-6' : 'bg-white/20'}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  const {
    isRecording,
    isProcessing,
    audioBlob,
    recordingTime,
    startRecording,
    stopRecording,
    resetRecording,
    setProcessing,
  } = useAudioRecorder();

  const [transcript, setTranscript] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  };

  const handleTranscribe = async () => {
    if (!audioBlob) return;

    setProcessing(true);
    setError(null);

    const formData = new FormData();
    formData.append("audio_file", audioBlob, "recording.webm");

    try {
      const response = await fetch("/api/transcribe", {
        method: "POST",
        body: formData,
      });

      if (!response.ok) {
        throw new Error(`Upload failed: ${response.statusText}`);
      }

      const data = await response.json();

      if (data.status === "error") {
        throw new Error(data.error || "Transcription failed");
      }

      setTranscript(data.text || data.transcript);
    } catch (err) {
      setError(err instanceof Error ? err.message : "An error occurred");
      console.error(err);
    } finally {
      setProcessing(false);
    }
  };

  return (
    <div className="min-h-screen bg-white text-black font-sans selection:bg-black selection:text-white flex flex-col">

      {/* Navigation */}
      <nav className="sticky top-0 w-full z-50 bg-white/90 backdrop-blur-lg border-b border-gray-100/50">
        <div className="max-w-6xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="text-2xl font-extrabold tracking-tight">zhispr.</div>
          <div className="flex gap-8 text-sm font-semibold tracking-normal text-gray-500">
            <a href="/blog" className="hover:text-black transition-colors">Blog</a>
            <a href="/api" className="hover:text-black transition-colors">API</a>
            <a href="#pricing" className="hover:text-black transition-colors">Pricing</a>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="flex-grow pt-24 pb-24 px-6 bg-white z-10 relative">
        <div className="max-w-4xl mx-auto text-center space-y-12">
          <div className="space-y-6">
            <div className="inline-block px-4 py-1.5 rounded-full bg-gray-100 text-xs font-bold tracking-wide text-gray-600 uppercase">
              v1.0.0 Public Beta
            </div>
            <h1 className="text-6xl md:text-9xl font-extrabold font-serif leading-tight tracking-tighter">
              Whispered<br />
              <span className="text-gray-300">Into Text</span>
            </h1>
            <p className="text-xl md:text-2xl max-w-2xl mx-auto text-gray-500 font-medium leading-relaxed">
              An elegant, low-latency transcription engine designed for voice memos, quick notes, and whispered thoughts.
            </p>
          </div>

          {/* Recorder Interface */}
          <div className="py-16 flex flex-col items-center gap-10">
            <div className="relative group">
              {/* Digital Flow Animation */}
              <FlowingCodeStream isRecording={isRecording} />

              <button
                onClick={isRecording ? stopRecording : startRecording}
                disabled={isProcessing}
                className={`
                  relative w-32 h-32 rounded-full flex items-center justify-center 
                  transition-all duration-300 transform
                  ${isRecording ? 'bg-black text-white hover:scale-95' : 'bg-white text-black border-2 border-gray-100 hover:border-black shadow-lg hover:shadow-xl'}
                  ${isProcessing ? 'opacity-50 cursor-not-allowed' : ''}
                `}
              >
                {isProcessing ? (
                  <Loader2 className="w-10 h-10 animate-spin opacity-50" />
                ) : isRecording ? (
                  <Square className="w-10 h-10 fill-current" />
                ) : (
                  <Mic className="w-10 h-10 stroke-2" />
                )}
              </button>
            </div>

            <div className="h-8 font-bold text-2xl text-gray-300 tracking-tight">
              {isRecording ? formatTime(recordingTime) : "Tap to record"}
            </div>

            {/* Actions */}
            {!isRecording && audioBlob && !isProcessing && !transcript && (
              <div className="flex gap-4 animate-fade-in-up">
                <button
                  onClick={resetRecording}
                  className="px-8 py-3 rounded-xl bg-gray-100 text-gray-600 hover:bg-gray-200 hover:text-black transition-all text-sm font-bold tracking-wide"
                >
                  Reset
                </button>
                <button
                  onClick={handleTranscribe}
                  className="px-8 py-3 rounded-xl bg-black text-white hover:bg-gray-800 transition-all shadow-lg hover:shadow-xl text-sm font-bold tracking-wide flex items-center gap-2"
                >
                  Transcribe <ArrowRight size={16} />
                </button>
              </div>
            )}

            {/* Output */}
            {(transcript || error) && (
              <div className="w-full max-w-3xl bg-white border border-gray-100 shadow-2xl rounded-3xl p-8 md:p-12 text-left animate-fade-in relative">

                {error ? (
                  <div className="text-red-500 text-center font-bold bg-red-50 p-4 rounded-xl">
                    {error}
                    <button onClick={() => setError(null)} className="block mx-auto mt-2 text-sm text-red-400 hover:text-red-600 underline">Dismiss</button>
                  </div>
                ) : (
                  <div className="space-y-8">
                    <div className="flex justify-between items-center text-xs font-bold tracking-widest text-gray-400 uppercase">
                      <span>Transcript Output</span>
                      <button
                        onClick={() => { navigator.clipboard.writeText(transcript || ""); alert("Copied to clipboard") }}
                        className="hover:text-black transition-colors flex items-center gap-2 bg-gray-50 px-3 py-1 rounded-full hover:bg-gray-100"
                      >
                        <Copy size={14} /> Copy
                      </button>
                    </div>
                    <p className="text-2xl md:text-4xl leading-snug font-bold text-gray-900 tracking-tight">
                      {transcript}
                    </p>
                    <div className="flex justify-center pt-8 border-t border-gray-100">
                      <button
                        onClick={() => { setTranscript(null); resetRecording(); }}
                        className="text-sm text-gray-500 hover:text-black transition-colors flex items-center gap-2 px-6 py-2 rounded-full hover:bg-gray-50"
                      >
                        <RotateCcw size={14} /> Start New Recording
                      </button>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        {/* New Interactive Sections */}
        <UseCasesCarousel />
        <InteractiveFeatureGrid />

        {/* Pricing Section */}
        <div id="pricing" className="max-w-6xl mx-auto py-24">
          <div className="text-center mb-20 space-y-4">
            <h2 className="text-4xl font-extrabold font-serif tracking-tight">Pricing Plans</h2>
            <p className="text-gray-500 font-medium text-lg">Transparent pricing for every need.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Free Tier */}
            <div className="p-10 rounded-3xl border border-gray-100 hover:border-gray-200 transition-all hover:shadow-xl bg-white flex flex-col justify-between">
              <div>
                <h3 className="text-lg font-bold mb-2 text-gray-900">Starter</h3>
                <div className="mb-8 flex items-baseline gap-1">
                  <span className="text-5xl font-extrabold tracking-tight">$0</span>
                  <span className="text-gray-400 font-medium">/mo</span>
                </div>
                <ul className="space-y-4 text-gray-500 font-medium text-sm">
                  <li className="flex items-center gap-3"><div className="w-2 h-2 rounded-full bg-gray-200" /> 15 mins / month</li>
                  <li className="flex items-center gap-3"><div className="w-2 h-2 rounded-full bg-gray-200" /> Standard quality</li>
                  <li className="flex items-center gap-3"><div className="w-2 h-2 rounded-full bg-gray-200" /> Web access only</li>
                </ul>
              </div>
              <button className="mt-10 w-full py-4 rounded-xl bg-gray-50 text-black hover:bg-black hover:text-white transition-all text-sm font-bold">
                Get Started
              </button>
            </div>

            {/* Pro Tier */}
            <div className="p-10 rounded-3xl bg-black text-white shadow-2xl relative overflow-hidden transform md:-translate-y-4 flex flex-col justify-between">
              <div className="absolute top-0 right-0 bg-white/10 backdrop-blur text-xs font-bold px-4 py-2 rounded-bl-2xl">POPULAR</div>
              <div>
                <h3 className="text-lg font-bold mb-2">Pro</h3>
                <div className="mb-8 flex items-baseline gap-1">
                  <span className="text-5xl font-extrabold tracking-tight">$29</span>
                  <span className="text-gray-400 font-medium">/mo</span>
                </div>
                <ul className="space-y-4 text-gray-300 font-medium text-sm">
                  <li className="flex items-center gap-3"><div className="w-2 h-2 rounded-full bg-white" /> Unlimited processing</li>
                  <li className="flex items-center gap-3"><div className="w-2 h-2 rounded-full bg-white" /> Highest accuracy</li>
                  <li className="flex items-center gap-3"><div className="w-2 h-2 rounded-full bg-white" /> Priority support</li>
                </ul>
              </div>
              <button className="mt-10 w-full py-4 rounded-xl bg-white text-black hover:bg-gray-200 transition-all text-sm font-bold">
                Upgrade Now
              </button>
            </div>

            {/* Enterprise Tier */}
            <div className="p-10 rounded-3xl border border-gray-100 hover:border-gray-200 transition-all hover:shadow-xl bg-white flex flex-col justify-between">
              <div>
                <h3 className="text-lg font-bold mb-2 text-gray-900">API</h3>
                <div className="mb-8 flex items-baseline gap-1">
                  <span className="text-5xl font-extrabold tracking-tight">Custom</span>
                </div>
                <ul className="space-y-4 text-gray-500 font-medium text-sm">
                  <li className="flex items-center gap-3"><div className="w-2 h-2 rounded-full bg-gray-200" /> High rate limits</li>
                  <li className="flex items-center gap-3"><div className="w-2 h-2 rounded-full bg-gray-200" /> Dedicated support</li>
                  <li className="flex items-center gap-3"><div className="w-2 h-2 rounded-full bg-gray-200" /> Custom model training</li>
                </ul>
              </div>
              <button className="mt-10 w-full py-4 rounded-xl border-2 border-gray-100 hover:border-black hover:bg-black hover:text-white transition-all text-sm font-bold">
                Contact Sales
              </button>
            </div>
          </div>
        </div>
      </main >

      {/* Footer */}
      < footer className="py-12 bg-white border-t border-gray-100 text-center" >
        <p className="text-gray-400 font-medium text-sm">&copy; {new Date().getFullYear()} zhispr labs. All rights reserved.</p>
      </footer >
    </div >
  );
}
