# zhispr_

> Minimalist. Accurate. API Access.

**zhispr** is a minimalist web application designed to transcribe whispered audio into text with high accuracy. Featuring a retro-futuristic dot matrix aesthetic, it focuses on clarity and speed.

## Features

- **Dot Matrix Aesthetic**: Clean, high-contrast monochrome design using the VT323 font.
- **Whisper Engine**: Specialized audio processing for low-volume speech.
- **API Access**: Developer-friendly API for integration.
- **Pricing**: Transparent tiers for every use case.

## Tech Stack

- **Next.js 16**: App Router & Server Actions.
- **Tailwind CSS v4**: Utility-first styling.
- **Lucide React**: Minimal icons.
- **VT323**: Google Font for the signature terminal look.

## Getting Started

1.  **Clone the repository**:
    ```bash
    git clone https://github.com/yourusername/zhispr.git
    cd zhispr
    ```

2.  **Install dependencies**:
    ```bash
    npm install
    ```

3.  **Run the development server**:
    ```bash
    npm run dev
    ```

4.  **Open in browser**:
    Navigate to [http://localhost:3000](http://localhost:3000).

## Environment Variables

Make sure to create a `.env.local` file with your API keys:

```bash
VOICE_API_KEY=your_api_key_here
```

## License

MIT
