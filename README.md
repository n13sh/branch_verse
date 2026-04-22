# BranchVerse 🌌

**BranchVerse** is an interactive story engine built with Next.js, featuring branching narratives, state management, and AI-simulated visuals.

## Features

- 📖 **Interactive Story Engine**: JSON-based story format with choices and multiple endings.
- 🎨 **AI Visuals**: Dynamic background generation based on story context (currently simulated).
- 🎒 **Inventory System**: Collect items to unlock special choices.
- 💾 **Persistence**: Auto-save and load functionality using LocalStorage.
- 💎 **Cyberpunk UI**: Glassmorphism design system with dark mode and neon aesthetics.

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

1.  Clone the repository:
    ```bash
    git clone https://github.com/yourusername/branch-verse.git
    cd branch-verse
    ```

2.  Install dependencies:
    ```bash
    npm install
    ```

3.  Run the development server:
    ```bash
    npm run dev
    ```

4.  Open [http://localhost:3000](http://localhost:3000) with your browser.

## Creating Stories

Stories are defined in JSON format located in `src/data/stories/`.

### Story Structure

```json
{
  "storyId": "unique_id",
  "title": "Story Title",
  "description": "Short description",
  "startNode": "start",
  "nodes": [
    {
      "id": "start",
      "text": "Scene description...",
      "imagePrompt": "AI image generation prompt...",
      "choices": [
        {
          "text": "Go Left",
          "next": "left_room",
          "effects": {
            "addItem": "Silver Key"
          }
        },
        {
          "text": "Open Door",
          "next": "secret_room",
          "requiredItems": ["Silver Key"]
        }
      ]
    }
  ]
}
```

## Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Styling**: Tailwind CSS v4
- **Language**: TypeScript
- **State**: React Context API
- **Motion**: Framer Motion

## License

MIT
