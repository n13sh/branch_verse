"use client";

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Story, StoryNode, GameState } from '@/types/story';
import { getStory } from '@/lib/storyLoader';
import { AIStoryService } from '@/services/AIStoryService';

type GameView = 'menu' | 'game';

export interface GameNotification {
    id: string;
    message: string;
    type: 'default' | 'item' | 'stat' | 'health' | 'gold';
}


interface GameContextType {
    currentStory: Story | null;
    currentNode: StoryNode | null;
    gameState: GameState;
    isLoading: boolean;
    currentView: GameView;
    isAI: boolean;
    notifications: GameNotification[];
    loadStory: (id: string) => Promise<void>;
    startCustomStory: (story: Story) => Promise<void>;
    importStory: (story: Story) => void;
    deleteImportedStory: (storyId: string) => void;
    importedStories: Story[];
    startAIStory: (genre: string, premise: string) => Promise<void>;
    makeChoice: (choiceIndex: number) => Promise<void>;
    resetGame: () => void;
    startGame: () => void;
    returnToMenu: () => void;
    saveGame: () => void;
    loadGame: () => Promise<boolean>;
    hasSaveGame: boolean;
}

const GameContext = createContext<GameContextType | undefined>(undefined);

export function GameProvider({ children }: { children: ReactNode }) {
    const [currentStory, setCurrentStory] = useState<Story | null>(null);
    const [currentNode, setCurrentNode] = useState<StoryNode | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const [currentView, setCurrentView] = useState<GameView>('menu');
    const [importedStories, setImportedStories] = useState<Story[]>([]);
    const [hasSaveGame, setHasSaveGame] = useState(false);
    const [isAI, setIsAI] = useState(false);
    const [aiContext, setAiContext] = useState<{ genre: string; premise: string } | null>(null);
    const [notifications, setNotifications] = useState<GameNotification[]>([]);

    const [gameState, setGameState] = useState<GameState>({
        currentNodeId: '',
        history: [],
        variables: {},
        inventory: []
    });

    useEffect(() => {
        const saved = localStorage.getItem('branchverse_save');
        setHasSaveGame(!!saved);

        const savedStories = localStorage.getItem('branchverse_imported_stories');
        if (savedStories) {
            try {
                setImportedStories(JSON.parse(savedStories));
            } catch (e) {
                console.error("Failed to load imported stories", e);
            }
        }
    }, []);

    const addNotification = (message: string, type: GameNotification['type'] = 'default') => {
        const id = Math.random().toString(36).substr(2, 9);
        setNotifications(prev => [...prev, { id, message, type }]);
        setTimeout(() => {
            setNotifications(prev => prev.filter(n => n.id !== id));
        }, 3000);
    };

    const importStory = (story: Story) => {
        // Validation basic
        if (!story || !story.storyId || !story.nodes) {
            addNotification("Invalid story format", 'default');
            return;
        }

        // Prevent duplicates by ID
        if (importedStories.some(s => s.storyId === story.storyId)) {
            addNotification("Story already imported", 'default');
            return;
        }

        const newStories = [...importedStories, story];
        setImportedStories(newStories);
        localStorage.setItem('branchverse_imported_stories', JSON.stringify(newStories));
        addNotification(`Imported: ${story.title}`, 'default');
    };

    const deleteImportedStory = (storyId: string) => {
        const newStories = importedStories.filter(s => s.storyId !== storyId);
        setImportedStories(newStories);
        localStorage.setItem('branchverse_imported_stories', JSON.stringify(newStories));
        addNotification("Story removed", 'default');
    };

    const startCustomStory = async (story: Story) => {
        setIsLoading(true);
        setIsAI(false);
        try {
            if (story && story.nodes && story.startNode) {
                setCurrentStory(story);
                const startNode = story.nodes.find(n => n.id === story.startNode);
                const initialVariables: Record<string, number | string | boolean> = {};
                if (story.attributesConfig) {
                    story.attributesConfig.forEach(attr => initialVariables[attr.id] = attr.defaultValue);
                }

                if (startNode) {
                    setCurrentNode(startNode);
                    setGameState({
                        currentNodeId: startNode.id,
                        history: [startNode.id],
                        variables: initialVariables,
                        inventory: []
                    });
                    setCurrentView('game');
                } else {
                    addNotification("Custom story missing start node", 'default');
                    console.error("Custom story missing start node");
                }
            } else {
                addNotification("Invalid custom story structure", 'default');
                console.error("Invalid custom story structure");
            }
        } catch (error) {
            console.error("Failed to load custom story", error);
            addNotification("Failed to load story", 'default');
        } finally {
            setIsLoading(false);
        }
    };

    const loadStory = async (id: string) => {
        setIsLoading(true);
        setIsAI(false);
        try {
            const story = await getStory(id);
            if (story) {
                setCurrentStory(story);
                const startNode = story.nodes.find(n => n.id === story.startNode);
                const initialVariables: Record<string, number | string | boolean> = {};
                if (story.attributesConfig) {
                    story.attributesConfig.forEach(attr => initialVariables[attr.id] = attr.defaultValue);
                }

                if (startNode) {
                    setCurrentNode(startNode);
                    setGameState({
                        currentNodeId: startNode.id,
                        history: [startNode.id],
                        variables: initialVariables,
                        inventory: []
                    });
                }
            }
        } catch (error) {
            console.error("Failed to load story", error);
        } finally {
            setIsLoading(false);
        }
    };

    const startAIStory = async (genre: string, premise: string) => {
        setIsLoading(true);
        setIsAI(true);
        setAiContext({ genre, premise });

        try {
            const startNode = await AIStoryService.startStory(premise, genre);

            // Create a Dynamic Story Object
            const aiStory: Story = {
                storyId: `ai_${Date.now()}`,
                title: premise.length > 30 ? premise.substring(0, 30) + '...' : premise,
                genre: genre as any, // Cast to any to avoid importing Genre if not available, or import Genre
                description: premise,
                startNode: startNode.id,
                nodes: [startNode],
                attributesConfig: [] // Could generate these too later
            };

            setCurrentStory(aiStory);
            setCurrentNode(startNode);
            setGameState({
                currentNodeId: startNode.id,
                history: [startNode.id],
                variables: {},
                inventory: []
            });
            setCurrentView('game');

        } catch (e) {
            console.error("AI Start Failed", e);
        } finally {
            setIsLoading(false);
        }
    };

    const makeChoice = async (choiceIndex: number) => {
        if (!currentStory || !currentNode || !currentNode.choices) return;
        const choice = currentNode.choices[choiceIndex];

        // OFFLINE LOGIC
        if (!isAI) {
            if (choice.requiredItems) {
                const missing = choice.requiredItems.filter(item => !gameState.inventory.includes(item));
                if (missing.length > 0) return;
            }

            const nextNodeId = choice.next;
            const nextNode = currentStory.nodes.find(n => n.id === nextNodeId);

            if (nextNode) {
                const newVariables = { ...gameState.variables };
                let newInventory = [...gameState.inventory];

                if (choice.effects) {
                    if (choice.effects.addItem && !newInventory.includes(choice.effects.addItem)) {
                        newInventory.push(choice.effects.addItem);
                        addNotification(`Gained: ${choice.effects.addItem}`, 'item');
                    }
                    if (choice.effects.removeItem) {
                        newInventory = newInventory.filter(i => i !== choice.effects?.removeItem);
                        addNotification(`Lost: ${choice.effects.removeItem}`, 'item');
                    }
                    Object.entries(choice.effects).forEach(([key, value]) => {
                        if (key !== 'addItem' && key !== 'removeItem') {
                            if (typeof value === 'number' && typeof newVariables[key] === 'number') {
                                (newVariables[key] as number) += value;
                                const diff = value > 0 ? `+${value}` : `${value}`;
                                // Guess type based on key
                                let type: GameNotification['type'] = 'stat';
                                if (key.includes('health') || key === 'hp') type = 'health';
                                if (key.includes('gold') || key === 'treasury') type = 'gold';

                                addNotification(`${key} ${diff}`, type);
                            } else if (value !== undefined) {
                                newVariables[key] = value;
                            }
                        }
                    });
                }

                setGameState(prev => {
                    const nextId = nextNodeId || ''; // Ensure string
                    return {
                        currentNodeId: nextId,
                        history: [...prev.history, nextId],
                        variables: newVariables,
                        inventory: newInventory
                    };
                });
                setCurrentNode(nextNode);
                saveToLocalStorage({
                    currentNodeId: nextNodeId || '',
                    history: [...gameState.history, nextNodeId || ''],
                    variables: newVariables,
                    inventory: newInventory
                }, currentStory.storyId);
            }
            return;
        }

        // AI LOGIC
        if (isAI && aiContext) {
            setIsLoading(true);
            try {
                // Construct history context
                const historyEvents = gameState.history.map(id => {
                    const node = currentStory.nodes.find(n => n.id === id);
                    if (!node) return null;
                    // Find which choice led here? Hard to track without storing choice in history
                    // Simplified: We provide the current node and the choice just made
                    return { text: node.text, choice: '' };
                }).filter(Boolean) as any[];

                // Actually we just need recent context
                const nextNode = await AIStoryService.nextNode({
                    premise: aiContext.premise,
                    genre: aiContext.genre,
                    history: [], // TODO: Improve history tracking if needed
                    currentNode: currentNode
                }, choice.text);

                // Append new node to story
                const updatedNodes = [...currentStory.nodes, nextNode];
                setCurrentStory({ ...currentStory, nodes: updatedNodes });

                // Move Game State
                setGameState(prev => ({
                    currentNodeId: nextNode.id,
                    history: [...prev.history, nextNode.id],
                    variables: prev.variables,
                    inventory: prev.inventory
                }));
                setCurrentNode(nextNode);

            } catch (e) {
                console.error("AI Next Node Failed", e);
            } finally {
                setIsLoading(false);
            }
        }
    };

    const saveToLocalStorage = (state: GameState, storyId: string) => {
        const data = {
            state,
            storyId,
            timestamp: Date.now()
        };
        localStorage.setItem('branchverse_save', JSON.stringify(data));
        setHasSaveGame(true);
    };

    const saveGame = () => {
        if (currentStory) {
            saveToLocalStorage(gameState, currentStory.storyId);
        }
    };

    const loadGame = async (): Promise<boolean> => {
        const saved = localStorage.getItem('branchverse_save');
        if (!saved) return false;

        setIsLoading(true);
        try {
            const data = JSON.parse(saved);
            const { state, storyId } = data;

            // Handle AI Saves? Not yet implemented fully
            if (storyId.startsWith('ai_')) {
                // For AI, we can't load unless we saved the whole story object
                // Future feature
                return false;
            }

            const story = await getStory(storyId);
            if (!story) throw new Error("Saved story not found");
            const node = story.nodes.find(n => n.id === state.currentNodeId);
            if (!node) throw new Error("Saved node not found");

            setCurrentStory(story);
            setCurrentNode(node);
            setGameState(state);
            setCurrentView('game');
            setIsAI(false);
            return true;

        } catch (err) {
            console.error("Failed to load save", err);
            return false;
        } finally {
            setIsLoading(false);
        }
    }

    const resetGame = () => {
        if (currentStory) {
            const startNode = currentStory.nodes.find(n => n.id === currentStory.startNode);
            if (startNode) {
                setCurrentNode(startNode);
                setGameState({
                    currentNodeId: startNode.id,
                    history: [startNode.id],
                    variables: {},
                    inventory: []
                });
            }
        }
    }

    const startGame = () => {
        setCurrentView('game');
    }

    const returnToMenu = () => {
        setCurrentView('menu');
        setCurrentStory(null);
        setCurrentNode(null);
        setIsAI(false);
    }

    return (
        <GameContext.Provider value={{
            currentStory,
            currentNode,
            gameState,
            isLoading,
            currentView,
            isAI,
            loadStory,
            startCustomStory,
            importStory,
            deleteImportedStory,
            importedStories,
            startAIStory,
            makeChoice,
            resetGame,
            startGame,
            returnToMenu,
            saveGame,
            loadGame,
            hasSaveGame,
            notifications
        }}>
            {children}
        </GameContext.Provider>
    );
}

export function useGame() {
    const context = useContext(GameContext);
    if (context === undefined) {
        throw new Error('useGame must be used within a GameProvider');
    }
    return context;
}
