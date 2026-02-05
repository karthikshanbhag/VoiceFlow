"use client";

import { useState } from "react";
import { Mic, Square, Loader2, RotateCcw } from "lucide-react";
import { useAudioRecorder } from "@/hooks/useAudioRecorder";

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
      console.log("Response data:", data); // Debugging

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
    <div className="min-h-screen bg-gray-900 text-white flex flex-col items-center justify-center p-6 relative font-sans">

      {/* Background Ambience */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-purple-600/20 blur-[100px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-blue-600/20 blur-[100px]" />
      </div>

      <div className="max-w-2xl w-full z-10 flex flex-col items-center gap-8">

        {/* Header */}
        <div className="text-center space-y-2">
          <h1 className="text-4xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">
            VoiceFlow
          </h1>
          <p className="text-gray-400">Capture your thoughts, instantly transcribed.</p>
        </div>

        {/* Main Control Area */}
        <div className="relative group">
          {/* Pulsing ring when recording */}
          {isRecording && (
            <div className="absolute inset-0 rounded-full animate-ping bg-red-500/30" />
          )}

          <button
            onClick={isRecording ? stopRecording : startRecording}
            disabled={isProcessing}
            className={`
                    relative w-24 h-24 rounded-full flex items-center justify-center transition-all duration-300 shadow-2xl
                    ${isRecording ? 'bg-red-500 hover:bg-red-600' : 'bg-gradient-to-br from-blue-500 to-purple-600 hover:scale-105 active:scale-95'}
                    ${isProcessing ? 'opacity-50 cursor-not-allowed' : ''}
                `}
          >
            {isProcessing ? (
              <Loader2 className="w-10 h-10 animate-spin text-white" />
            ) : isRecording ? (
              <Square className="w-10 h-10 text-white fill-current" />
            ) : (
              <Mic className="w-10 h-10 text-white" />
            )}
          </button>
        </div>

        {/* Status / Timer */}
        <div className="h-8 flex items-center justify-center">
          {isRecording && (
            <span className="text-red-400 font-mono tracking-widest text-lg animate-pulse">
              {formatTime(recordingTime)}
            </span>
          )}
        </div>

        {/* Action Buttons (once recorded) */}
        {!isRecording && audioBlob && !isProcessing && !transcript && (
          <div className="flex gap-4 animate-fade-in-up">
            <button
              onClick={resetRecording}
              className="p-2 rounded-full bg-gray-800 hover:bg-gray-700 text-gray-400 transition-colors"
              title="Reset"
            >
              <RotateCcw size={20} />
            </button>
            <button
              onClick={handleTranscribe}
              className="px-6 py-2 rounded-full bg-white text-gray-900 font-semibold hover:bg-gray-200 transition-colors shadow-lg"
            >
              Transcribe
            </button>
          </div>
        )}

        {/* Output Display */}
        {(transcript || error) && (
          <div className="w-full bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-2xl p-6 shadow-xl animate-fade-in">
            {error ? (
              <div className="text-red-400 text-center">
                <p>{error}</p>
                <button onClick={() => setError(null)} className="mt-4 text-sm underline hover:text-red-300">Dismiss</button>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="flex justify-between items-center text-xs text-gray-500 uppercase tracking-wider font-semibold">
                  <span>Transcript</span>
                  <button onClick={() => { navigator.clipboard.writeText(transcript || ""); alert("Copied!") }} className="hover:text-blue-400">Copy</button>
                </div>
                <p className="text-lg text-gray-200 leading-relaxed whitespace-pre-wrap">
                  {transcript}
                </p>
                <div className="flex justify-center pt-4">
                  <button
                    onClick={() => { setTranscript(null); resetRecording(); }}
                    className="text-sm text-gray-400 hover:text-white flex items-center gap-2 transition-colors"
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
  );
}
