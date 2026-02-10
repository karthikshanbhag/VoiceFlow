import { useState, useRef } from "react";

export interface AudioRecorderState {
    isRecording: boolean;
    isProcessing: boolean;
    audioBlob: Blob | null;
    recordingTime: number;
}

export function useAudioRecorder() {
    const [recorderState, setRecorderState] = useState<AudioRecorderState>({
        isRecording: false,
        isProcessing: false,
        audioBlob: null,
        recordingTime: 0,
    });

    const mediaRecorderRef = useRef<MediaRecorder | null>(null);
    const chunksRef = useRef<Blob[]>([]);
    const timerRef = useRef<number | null>(null);

    const startRecording = async () => {
        try {
            const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
            const recorder = new MediaRecorder(stream);
            mediaRecorderRef.current = recorder;
            chunksRef.current = [];

            recorder.ondataavailable = (e) => {
                if (e.data.size > 0) chunksRef.current.push(e.data);
            };

            recorder.onstop = () => {
                const blob = new Blob(chunksRef.current, { type: "audio/webm" });
                setRecorderState((prev) => ({ ...prev, audioBlob: blob, isRecording: false }));
                // Stop all tracks to release microphone
                stream.getTracks().forEach((track) => track.stop());
            };

            recorder.start();
            setRecorderState((prev) => ({ ...prev, isRecording: true, audioBlob: null, recordingTime: 0 }));

            // Timer logic
            timerRef.current = window.setInterval(() => {
                setRecorderState((prev) => ({ ...prev, recordingTime: prev.recordingTime + 1 }));
            }, 1000);

        } catch (error) {
            console.error("Error accessing microphone:", error);
            alert("Microphone access denied or not available.");
        }
    };

    const stopRecording = () => {
        if (mediaRecorderRef.current && mediaRecorderRef.current.state !== "inactive") {
            mediaRecorderRef.current.stop();
            if (timerRef.current) clearInterval(timerRef.current);
        }
    };

    const resetRecording = () => {
        setRecorderState({
            isRecording: false,
            isProcessing: false,
            audioBlob: null,
            recordingTime: 0,
        });
    };

    return {
        ...recorderState,
        startRecording,
        stopRecording,
        resetRecording,
        setProcessing: (isProcessing: boolean) =>
            setRecorderState((prev) => ({ ...prev, isProcessing })),
    };
}
