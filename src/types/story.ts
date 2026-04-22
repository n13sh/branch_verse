export type Genre = 'scifi' | 'horror' | 'noir' | 'fantasy' | 'strategy' | 'romance';

export interface StoryAttribute {
    id: string;
    label: string;
    defaultValue: number | string | boolean;
    hidden?: boolean;
    type?: 'number' | 'bar' | 'text';
    min?: number;
    max?: number;
    color?: string;
}

export interface ChoiceEffect {
    [key: string]: number | string | boolean | undefined;
    addItem?: string;
    removeItem?: string;
}

export interface Choice {
    text: string;
    next?: string; // Offline target node ID (legacy)
    nextNodeId?: string; // Alias for next? Let's use 'next' as primary for offline
    effects?: ChoiceEffect;
    requiredItems?: string[];
    action?: string; // AI action keyword
}

export interface StoryNode {
    id: string;
    text: string;
    imagePrompt?: string; // Optional for offline/AI
    choices?: Choice[];
    isEnding?: boolean;
    endingType?: 'Good' | 'Bad' | 'Neutral' | 'To Be Continued' | 'good' | 'bad' | 'neutral' | 'death';
}

export interface Story {
    storyId: string;
    title: string;
    genre: Genre; // e.g. 'scifi', 'horror'
    description: string;
    startNode: string;
    nodes: StoryNode[];
    attributesConfig: StoryAttribute[];
    coverImage?: string;
    difficulty?: number;
    estimatedTime?: string;
}

export interface GameState {
    currentNodeId: string;
    history: string[]; // Array of node IDs visited
    variables: Record<string, number | string | boolean>;
    inventory: string[];
}

// AI Specific Types
export interface AIStoryContext {
    premise: string;
    genre: string;
    history: { text: string; choice: string }[];
    currentNode: StoryNode;
}
