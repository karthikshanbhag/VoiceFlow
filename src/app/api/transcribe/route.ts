import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
    try {
        const formData = await req.formData();
        const file = formData.get("audio_file") as Blob | null;

        if (!file) {
            return NextResponse.json(
                { status: "error", error: "No audio file provided" },
                { status: 400 }
            );
        }

        const apiKey = process.env.VOICE_API_KEY;
        if (!apiKey) {
            return NextResponse.json(
                { status: "error", error: "API Key not configured" },
                { status: 500 }
            );
        }

        // Construct FormData for the external API
        const externalFormData = new FormData();
        externalFormData.append("file", file, "recording.webm");

        const externalApiUrl = "https://notesonanything-api-233398182314.us-central1.run.app/voice-to-text/";

        const response = await fetch(externalApiUrl, {
            method: "POST",
            headers: {
                "X-API-Key": apiKey,
                "Accept": "application/json",
            },
            body: externalFormData,
        });

        if (!response.ok) {
            const errorText = await response.text();
            console.error("External API error:", response.status, errorText);
            return NextResponse.json(
                { status: "error", error: `External API error: ${response.statusText}`, details: errorText },
                { status: response.status }
            );
        }

        const data = await response.json();
        return NextResponse.json(data);

    } catch (error) {
        console.error("Transcription error:", error);
        return NextResponse.json(
            { status: "error", error: "Internal server error" },
            { status: 500 }
        );
    }
}
