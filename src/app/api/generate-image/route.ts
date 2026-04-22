import { NextResponse } from 'next/server';

export async function POST(request: Request) {
    try {
        const { prompt } = await request.json();

        if (!prompt) {
            return NextResponse.json({ error: 'Prompt is required' }, { status: 400 });
        }

        // Use Pollinations.ai for real, free AI image generation
        // Format: https://image.pollinations.ai/prompt/{prompt}
        // We encode the prompt to ensure URL safety
        const encodedPrompt = encodeURIComponent(prompt);

        // Add some style keywords to ensure consistent good looks
        const enhancedPrompt = encodeURIComponent(`${prompt}, cinematic lighting, highly detailed, 8k, atmospheric`);

        const imageUrl = `https://image.pollinations.ai/prompt/${enhancedPrompt}?width=1920&height=1080&nologo=true`;

        return NextResponse.json({ imageUrl });
    } catch (error) {
        console.error('Image generation error:', error);
        return NextResponse.json(
            { error: 'Failed to generate image' },
            { status: 500 }
        );
    }
}
