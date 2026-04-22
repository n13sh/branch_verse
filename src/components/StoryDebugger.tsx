"use client";

import { useGame } from "@/context/GameContext";
import { useEffect } from "react";

export default function StoryDebugger() {
    const { currentStory, currentNode, loadStory, makeChoice, isLoading } = useGame();

    useEffect(() => {
        loadStory('core2090');
    }, []); // eslint-disable-line react-hooks/exhaustive-deps

    if (isLoading) return <div>Loading story...</div>;
    if (!currentNode) return <div>No story loaded.</div>;

    return (
        <div className="p-4 border rounded bg-zinc-900 text-white max-w-md mx-auto mt-10">
            <h2 className="text-xl font-bold mb-2">{currentStory?.title}</h2>
            <p className="mb-4">{currentNode.text}</p>

            <div className="flex flex-col gap-2">
                {currentNode.choices?.map((choice, index) => (
                    <button
                        key={index}
                        onClick={() => makeChoice(index)}
                        className="px-4 py-2 bg-blue-600 rounded hover:bg-blue-500 text-left"
                    >
                        {choice.text}
                    </button>
                ))}
            </div>

            {currentNode.isEnding && (
                <div className="mt-4 p-2 bg-green-800 rounded">
                    Ending Reached: {currentNode.endingType}
                </div>
            )}
        </div>
    );
}
