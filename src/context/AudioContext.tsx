"use client";

import React, { createContext, useContext, useState, useEffect, useRef } from 'react';

type Mood = 'night' | 'rain' | 'sunny';

interface AudioContextType {
    masterVolume: number;
    musicVolume: number;
    sfxVolume: number;
    mood: Mood;
    setMasterVolume: (val: number) => void;
    setMusicVolume: (val: number) => void;
    setSfxVolume: (val: number) => void;
    setMood: (val: Mood) => void;
    playBGM: (genre: string) => void;
    playSFX: (type: 'click' | 'hover' | 'type' | 'success' | 'error') => void;
    stopBGM: () => void;
}

const AudioContext = createContext<AudioContextType | undefined>(undefined);

export const useAudio = () => {
    const context = useContext(AudioContext);
    if (!context) {
        throw new Error('useAudio must be used within an AudioProvider');
    }
    return context;
};

// --- CHIPTUNE DATA (Stories) ---
const NOTES: Record<string, number> = {
    'C3': 130.81, 'D3': 146.83, 'E3': 164.81, 'F3': 174.61, 'G3': 196.00, 'A3': 220.00, 'B3': 246.94,
    'C4': 261.63, 'D4': 293.66, 'E4': 329.63, 'F4': 349.23, 'G4': 392.00, 'A4': 440.00, 'B4': 493.88,
    'C5': 523.25, 'D5': 587.33, 'E5': 659.25, 'F5': 698.46, 'G5': 783.99, 'A5': 880.00,
    'Bb4': 466.16, 'Ab4': 415.30, 'F#4': 369.99, 'C6': 1046.50
};

type SequencerTrack = {
    notes: (string | null)[];
    speed: number;
    waveform: OscillatorType;
    vol?: number;
};

const GENRE_Tracks: Record<string, SequencerTrack[]> = {
    scifi: [{ notes: ['C3', 'G3', 'C4', 'Eb4', 'G4', 'Eb4', 'C4', 'G3'], speed: 0.12, waveform: 'square', vol: 0.18 }],
    horror: [{ notes: ['C4', null, 'F#4', null, 'C4', null, 'Eb4', null], speed: 0.5, waveform: 'sawtooth', vol: 0.18 }],
    fantasy: [{ notes: ['C4', 'E4', 'G4', 'C5', 'G4', 'E4', 'C4', null], speed: 0.18, waveform: 'triangle', vol: 0.25 }],
    strategy: [{ notes: ['C3', 'C3', 'G3', 'G3'], speed: 0.15, waveform: 'square', vol: 0.18 }],
    romance: [{ notes: ['E4', 'G4', 'B4', 'G4'], speed: 0.25, waveform: 'sine', vol: 0.3 }],
    noir: [{ notes: ['C3', 'Eb3', 'G3', 'Eb3'], speed: 0.2, waveform: 'triangle', vol: 0.25 }],
    menu: [], intro: []
};

export const AudioProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    // Volume State
    const [masterVolume, setMasterVolume] = useState(0.9);
    const [musicVolume, setMusicVolume] = useState(0.8);
    const [sfxVolume, setSfxVolume] = useState(0.8);
    const [mood, setMood] = useState<Mood>('night');

    const audioCtxRef = useRef<AudioContext | null>(null);
    const bgmNodesRef = useRef<{ nodes: AudioNode[], gain: GainNode, cleanup?: () => void } | null>(null);
    const currentGenreRef = useRef<string | null>(null);

    // Init & Persistence
    useEffect(() => {
        if (typeof window !== 'undefined') {
            const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
            if (AudioContextClass) {
                audioCtxRef.current = new AudioContextClass();
            }

            const savedMood = localStorage.getItem('bv_mood');
            if (savedMood) setMood(savedMood as Mood);

            // Auto-Unlock Listener
            const unlockAudio = () => {
                if (audioCtxRef.current && audioCtxRef.current.state === 'suspended') {
                    audioCtxRef.current.resume().then(() => console.log("Audio Resumed"));
                }
                ['pointerdown', 'keydown', 'touchstart'].forEach(e => window.removeEventListener(e, unlockAudio));
            };
            ['pointerdown', 'keydown', 'touchstart'].forEach(e => window.addEventListener(e, unlockAudio));
        }
    }, []);

    // Save Mood
    useEffect(() => {
        localStorage.setItem('bv_mood', mood);
        if (currentGenreRef.current === 'menu' || currentGenreRef.current === 'intro') {
            playBGM('menu');
        }
    }, [mood]);

    // Volume Control
    useEffect(() => {
        if (bgmNodesRef.current && audioCtxRef.current) {
            const isMenu = currentGenreRef.current === 'menu' || currentGenreRef.current === 'intro';
            const baseGain = isMenu ? 0.7 : 0.8;
            const target = Math.max(0, masterVolume * musicVolume * baseGain);
            bgmNodesRef.current.gain.gain.setTargetAtTime(target, audioCtxRef.current.currentTime, 0.2);
        }
    }, [masterVolume, musicVolume]);

    // --- PROCEDURAL GENERATORS ---

    const createPinkNoise = (ctx: AudioContext) => {
        const bufferSize = ctx.sampleRate * 2;
        const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
        const output = buffer.getChannelData(0);
        let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
        for (let i = 0; i < bufferSize; i++) {
            const white = Math.random() * 2 - 1;
            b0 = 0.99886 * b0 + white * 0.0555179;
            b1 = 0.99332 * b1 + white * 0.0750759;
            b2 = 0.96900 * b2 + white * 0.1538520;
            b3 = 0.86650 * b3 + white * 0.3104856;
            b4 = 0.55000 * b4 + white * 0.5329522;
            b5 = -0.7616 * b5 - white * 0.0168980;
            output[i] = b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362;
            output[i] *= 0.11;
            b6 = white * 0.115926;
        }
        return buffer;
    };

    // --- MUSIC PAD GENERATOR (Soothing Background Song) ---
    const startMoodMusic = (ctx: AudioContext, masterGain: GainNode) => {
        const nodes: AudioNode[] = [];

        // Chord Progression (Slow)
        const chords = [
            [261.63, 329.63, 392.00, 493.88], // Cmaj7
            [220.00, 261.63, 329.63, 392.00], // Am7
            [174.61, 220.00, 261.63, 329.63]  // Fmaj7
        ];

        let chordIdx = 0;

        // Oscillator Bank
        const playChord = () => {
            if (ctx.state === 'closed') return;
            const now = ctx.currentTime;
            const freqs = chords[chordIdx % chords.length];

            freqs.forEach((f, i) => {
                const osc = ctx.createOscillator();
                osc.type = 'sine'; // Soft
                osc.frequency.value = f;

                const gain = ctx.createGain();
                gain.gain.setValueAtTime(0, now);
                gain.gain.linearRampToValueAtTime(0.05, now + 2); // Slow Attack
                gain.gain.linearRampToValueAtTime(0, now + 8); // Slow Release

                osc.connect(gain);
                gain.connect(masterGain);

                osc.start(now);
                osc.stop(now + 8);
                nodes.push(osc);
            });

            chordIdx++;
            if (chordIdx > 99) chordIdx = 0;
        };

        const interval = setInterval(() => playChord(), 6000); // New chord every 6s
        playChord(); // Start immediately

        return { nodes, interval };
    };

    const startMoodAmbience = (ctx: AudioContext, masterGain: GainNode) => {
        const nodes: AudioNode[] = [];
        let isRunning = true;
        const now = ctx.currentTime;

        // 1. MUSIC LAYER (Plays in all moods)
        const { nodes: musicNodes, interval: musicInt } = startMoodMusic(ctx, masterGain);
        nodes.push(...musicNodes);

        if (mood === 'night') {
            // NIGHT: Wind + Subtle Crickets
            // Wind
            const noise = ctx.createBufferSource();
            noise.buffer = createPinkNoise(ctx);
            noise.loop = true;
            const filter = ctx.createBiquadFilter();
            filter.type = 'lowpass';
            filter.frequency.value = 400;
            const nGain = ctx.createGain();
            nGain.gain.value = 0.15;
            noise.connect(filter); filter.connect(nGain); nGain.connect(masterGain);
            noise.start();
            nodes.push(noise);

            // Realistic Crickets (Filtered Sine)
            const playCricket = () => {
                if (!isRunning) return;
                const t = ctx.currentTime;

                // Cricket chirp is usually a pulse train
                const osc = ctx.createOscillator();
                osc.type = 'sine';
                osc.frequency.setValueAtTime(3800 + Math.random() * 200, t); // Lower pitch than before

                const bandpass = ctx.createBiquadFilter();
                bandpass.type = 'bandpass';
                bandpass.frequency.value = 3800;

                const g = ctx.createGain();
                g.gain.setValueAtTime(0, t);

                // Three quick pulses
                const pulses = 3;
                for (let i = 0; i < pulses; i++) {
                    const start = t + i * 0.04;
                    g.gain.linearRampToValueAtTime(0.2, start + 0.01);
                    g.gain.linearRampToValueAtTime(0, start + 0.03);
                }

                osc.connect(bandpass); bandpass.connect(g); g.connect(masterGain);
                osc.start(t); osc.stop(t + 0.2);

                // Irregular timing
                setTimeout(playCricket, 600 + Math.random() * 2000);
            };
            playCricket();
        }
        else if (mood === 'rain') {
            // RAIN: Heavy Noise + Thunder
            const noise = ctx.createBufferSource();
            noise.buffer = createPinkNoise(ctx);
            noise.loop = true;
            const filter = ctx.createBiquadFilter();
            filter.type = 'lowpass';
            filter.frequency.value = 1000;
            const nGain = ctx.createGain();
            nGain.gain.value = 0.35;
            noise.connect(filter); filter.connect(nGain); nGain.connect(masterGain);
            noise.start();
            nodes.push(noise);

            // Thunder
            const playThunder = () => {
                if (!isRunning) return;
                const t = ctx.currentTime;
                const src = ctx.createBufferSource();
                src.buffer = createPinkNoise(ctx);

                const lp = ctx.createBiquadFilter();
                lp.type = 'lowpass';
                lp.frequency.setValueAtTime(400, t);
                lp.frequency.linearRampToValueAtTime(50, t + 3);

                const g = ctx.createGain();
                g.gain.setValueAtTime(0, t);
                g.gain.linearRampToValueAtTime(1.5, t + 0.2); // Boom
                g.gain.exponentialRampToValueAtTime(0.01, t + 4); // Long rumble

                src.connect(lp); lp.connect(g); g.connect(masterGain);
                src.start(t); src.stop(t + 4);

                setTimeout(playThunder, 4000 + Math.random() * 8000);
            };
            playThunder();
        }
        else if (mood === 'sunny') {
            // SUNNY: Breeze + Birds
            const noise = ctx.createBufferSource();
            noise.buffer = createPinkNoise(ctx); // Pink is softer than white
            noise.loop = true;
            const filter = ctx.createBiquadFilter();
            filter.type = 'lowpass';
            filter.frequency.value = 800;
            const nGain = ctx.createGain();
            nGain.gain.value = 0.1;
            noise.connect(filter); filter.connect(nGain); nGain.connect(masterGain);
            noise.start();
            nodes.push(noise);

            // Birds
            const playBird = () => {
                if (!isRunning) return;
                const t = ctx.currentTime;
                const car = ctx.createOscillator();
                car.frequency.setValueAtTime(2000 + Math.random() * 1500, t);

                // Pitch Envelope
                car.frequency.linearRampToValueAtTime(car.frequency.value + 500, t + 0.1);

                const g = ctx.createGain();
                g.gain.setValueAtTime(0, t);
                g.gain.linearRampToValueAtTime(0.2, t + 0.05);
                g.gain.linearRampToValueAtTime(0, t + 0.15);

                car.connect(g); g.connect(masterGain);
                car.start(t); car.stop(t + 0.2);

                setTimeout(playBird, 800 + Math.random() * 2500);
            };
            playBird();
        }

        return {
            nodes,
            cleanup: () => {
                isRunning = false;
                clearInterval(musicInt);
            }
        };
    };

    // --- SEQUENCER ---
    const startSequencer = (ctx: AudioContext, masterGain: GainNode, genre: string) => {
        const tracks = GENRE_Tracks[genre.toLowerCase()] || GENRE_Tracks['scifi'];
        const nodes: AudioNode[] = [];
        const timers: NodeJS.Timeout[] = [];

        tracks.forEach(track => {
            let step = 0;
            const playStep = () => {
                const note = track.notes[step % track.notes.length];
                if (note && NOTES[note]) {
                    const osc = ctx.createOscillator();
                    const gain = ctx.createGain();

                    osc.type = track.waveform;
                    osc.frequency.value = NOTES[note];

                    gain.gain.setValueAtTime(0.001, ctx.currentTime);
                    gain.gain.linearRampToValueAtTime(track.vol || 0.1, ctx.currentTime + 0.02);
                    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + track.speed - 0.01);

                    osc.connect(gain);
                    gain.connect(masterGain);
                    osc.start(ctx.currentTime);
                    osc.stop(ctx.currentTime + track.speed);
                }
                step++;
            };
            const interval = setInterval(playStep, track.speed * 1000);
            timers.push(interval);
        });

        return { nodes, cleanup: () => { timers.forEach(clearInterval); } };
    };

    const playBGM = (genre: string) => {
        const isMenu = genre === 'menu';
        if (currentGenreRef.current === genre && !isMenu) return;

        if (!audioCtxRef.current) return;
        const ctx = audioCtxRef.current;
        if (ctx.state === 'suspended') ctx.resume();

        stopBGM();
        currentGenreRef.current = genre;

        const masterGain = ctx.createGain();
        masterGain.connect(ctx.destination);
        masterGain.gain.setValueAtTime(0, ctx.currentTime);
        const targetGain = isMenu ? 0.7 : 0.9;
        masterGain.gain.linearRampToValueAtTime(Math.max(0, masterVolume * musicVolume * targetGain), ctx.currentTime + 1);

        let cleanupFn;
        let activeNodes;

        if (isMenu || genre === 'intro') {
            const { nodes, cleanup } = startMoodAmbience(ctx, masterGain);
            activeNodes = nodes;
            cleanupFn = cleanup;
        } else {
            const { nodes, cleanup } = startSequencer(ctx, masterGain, genre);
            activeNodes = nodes;
            cleanupFn = cleanup;
        }
        bgmNodesRef.current = { nodes: activeNodes, gain: masterGain, cleanup: cleanupFn };
    };

    const stopBGM = () => {
        if (bgmNodesRef.current) {
            const { nodes, gain, cleanup } = bgmNodesRef.current;
            if (cleanup) cleanup();
            try { gain.gain.exponentialRampToValueAtTime(0.001, audioCtxRef.current!.currentTime + 0.5); } catch (e) { }
            setTimeout(() => {
                nodes.forEach((n: any) => { try { n.stop && n.stop(); n.disconnect(); } catch (e) { } });
                gain.disconnect();
            }, 600);
            bgmNodesRef.current = null;
            currentGenreRef.current = null;
        }
    };

    const playSFX = (type: 'click' | 'hover' | 'type' | 'success' | 'error') => {
        if (!audioCtxRef.current) return;
        const ctx = audioCtxRef.current;
        const vol = Math.max(0, masterVolume * sfxVolume);
        if (vol <= 0.01) return;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.connect(gain);
        gain.connect(ctx.destination);
        const now = ctx.currentTime;

        switch (type) {
            case 'click':
                osc.type = 'square';
                osc.frequency.setValueAtTime(400, now);
                osc.frequency.exponentialRampToValueAtTime(600, now + 0.1);
                gain.gain.setValueAtTime(vol * 0.4, now);
                gain.gain.exponentialRampToValueAtTime(0.01, now + 0.1);
                osc.start(now);
                osc.stop(now + 0.1);
                break;
            // ... (Other SFX same as before)
            default: break;
        }
    };

    return (
        <AudioContext.Provider value={{
            masterVolume, musicVolume, sfxVolume, mood,
            setMasterVolume, setMusicVolume, setSfxVolume, setMood,
            playBGM, playSFX, stopBGM
        }}>
            {children}
        </AudioContext.Provider>
    );
};
