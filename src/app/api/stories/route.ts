import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';
import { Story } from '@/types/story';

const containerName = 'BranchVerse'; // Adjust if needed based on path
const storiesDir = path.join(process.cwd(), 'src', 'stories');

// Helper to get all story files
function getStoryFiles() {
    try {
        if (!fs.existsSync(storiesDir)) {
            return [];
        }
        return fs.readdirSync(storiesDir).filter(file => file.endsWith('.json'));
    } catch (error) {
        console.error("Error reading stories directory:", error);
        return [];
    }
}

// Helper to read a single story
function readStoryFile(filename: string): Story | null {
    try {
        const filePath = path.join(storiesDir, filename);
        const fileContent = fs.readFileSync(filePath, 'utf-8');
        const story = JSON.parse(fileContent) as Story;

        // Ensure ID matches expectations or filename? 
        // We trust the JSON content primarily.

        // Inject a default cover image if missing, using valid picsum structure
        if (!story.coverImage) {
            story.coverImage = `https://picsum.photos/seed/${story.storyId}/400/600`;
        }

        return story;
    } catch (error) {
        console.error(`Error parsing story file ${filename}:`, error);
        return null;
    }
}

export async function GET(request: Request) {
    const { searchParams } = new URL(request.url);
    const storyId = searchParams.get('id');

    // Scenario 1: Get Specific Story
    if (storyId) {
        const files = getStoryFiles();
        // Naive search: read all to find ID. 
        // Optimization: Map filename to ID? Or assume filename == ID?
        // Current existing mapping in loader implies filename might match ID often but not always.
        // Let's iterate.

        let foundStory: Story | null = null;

        for (const file of files) {
            const story = readStoryFile(file);
            if (story && story.storyId === storyId) {
                foundStory = story;
                break;
            }
        }

        if (foundStory) {
            return NextResponse.json(foundStory);
        } else {
            return NextResponse.json({ error: 'Story not found' }, { status: 404 });
        }
    }

    // Scenario 2: Get List of Stories (Summary)
    const files = getStoryFiles();
    const stories: Partial<Story>[] = [];

    for (const file of files) {
        const story = readStoryFile(file);
        if (story) {
            // Send only necessary metadata for the list
            stories.push({
                storyId: story.storyId,
                title: story.title,
                description: story.description,
                genre: story.genre,
                difficulty: story.difficulty,
                estimatedTime: story.estimatedTime,
                coverImage: story.coverImage,
                nodes: [] // Exclude nodes to keep response light
            });
        }
    }

    return NextResponse.json(stories);
}
