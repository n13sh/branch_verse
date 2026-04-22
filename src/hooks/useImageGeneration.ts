import { useState, useCallback } from 'react';

interface UseImageGenerationResult {
    imageUrl: string | null;
    generateImage: (prompt: string) => void;
}

export function useImageGeneration(): UseImageGenerationResult {
    const [imageUrl, setImageUrl] = useState<string | null>(null);

    const generateImage = useCallback((prompt: string) => {
        if (!prompt) {
            setImageUrl(null);
            return;
        }

        // SANITIZATION:
        const cleanPrompt = prompt.slice(0, 300).replace(/[^\w\s,.-]/g, '');

        // ENHANCEMENT:
        const enhancedPrompt = `${cleanPrompt}, cinematic lighting, 8k resolution, highly detailed, atmospheric, photorealistic`;

        const encodedPrompt = encodeURIComponent(enhancedPrompt);

        // SEED:
        // switch from Math.random() to a deterministic hash of the prompt.
        // This ensures that if the user goes back to a previous node, the same image loads instantly from cache.
        let hash = 0;
        for (let i = 0; i < cleanPrompt.length; i++) {
            hash = ((hash << 5) - hash) + cleanPrompt.charCodeAt(i);
            hash |= 0;
        }
        const seed = Math.abs(hash);

        // URL CONSTRUCTION:
        // Using 'flux' model. Added 'nologo=true'.
        const url = `https://image.pollinations.ai/prompt/${encodedPrompt}?width=1920&height=1080&nologo=true&seed=${seed}&model=flux`;

        setImageUrl(url);
    }, []);

    return { imageUrl, generateImage };
}
