import { Story } from '@/types/story';

export async function getStory(id: string): Promise<Story | null> {
    try {
        const response = await fetch(`/api/stories?id=${id}`);
        if (!response.ok) return null;
        return await response.json();
    } catch (error) {
        console.error("Failed to fetch story:", error);
        return null;
    }
}

export async function getStoryList(): Promise<Partial<Story>[]> {
    try {
        const response = await fetch('/api/stories');
        if (!response.ok) return [];
        return await response.json();
    } catch (error) {
        console.error("Failed to fetch story list:", error);
        return [];
    }
}
