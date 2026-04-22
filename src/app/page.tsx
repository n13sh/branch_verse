"use client";

import { GameProvider, useGame } from "@/context/GameContext";
import MainMenu from "@/components/MainMenu";
import GameView from "@/components/GameView";

function AppContent() {
  const { currentView } = useGame();

  return (
    <main className="min-h-screen bg-background text-foreground">
      {currentView === 'menu' ? <MainMenu /> : <GameView />}
    </main>
  );
}

import { AudioProvider } from "@/context/AudioContext";

export default function Home() {
  return (
    <AudioProvider>
      <GameProvider>
        <AppContent />
      </GameProvider>
    </AudioProvider>
  );
}
