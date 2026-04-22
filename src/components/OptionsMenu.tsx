import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Volume2, Type, Trash2, ArrowLeft, Check, Music, Speaker } from 'lucide-react';
import { useAudio } from '@/context/AudioContext';

interface OptionsMenuProps {
    onBack: () => void;
}

export default function OptionsMenu({ onBack }: OptionsMenuProps) {
    const { masterVolume, setMasterVolume, musicVolume, setMusicVolume, sfxVolume, setSfxVolume, playSFX, mood, setMood } = useAudio();

    const [textSpeed, setTextSpeed] = useState(2);
    const [deleteConfirm, setDeleteConfirm] = useState(false);
    const [deleted, setDeleted] = useState(false);

    // Initial load for text speed (Audio is handled by context)
    useEffect(() => {
        const savedSpeed = localStorage.getItem('bv_textSpeed');
        if (savedSpeed) setTextSpeed(parseInt(savedSpeed));
    }, []);

    const handleClearData = () => {
        if (!deleteConfirm) {
            setDeleteConfirm(true);
            playSFX('error');
            return;
        }

        playSFX('success');
        localStorage.removeItem('branchverse_save');
        setDeleted(true);
        setTimeout(() => {
            setDeleteConfirm(false);
            setDeleted(false);
        }, 2000);
    };

    const saveSettings = () => {
        playSFX('click');
        localStorage.setItem('bv_textSpeed', textSpeed.toString());
        onBack();
    };

    return (
        <div className="w-full max-w-2xl mx-auto p-4 flex flex-col items-center">
            <h2 className="text-3xl font-bold mb-8 text-transparent bg-clip-text bg-gradient-to-r from-neon-blue to-neon-purple">
                SYSTEM SETTINGS
            </h2>

            <Card className="w-full space-y-8 p-8 bg-black/50 border-neon-blue/20">
                {/* Audio Settings */}
                <div className="space-y-6">
                    {/* Mood Selector */}
                    <div className="space-y-4 border-b border-neon-blue/20 pb-6">
                        <div className="flex items-center gap-3 text-neon-blue mb-2">
                            <span className="text-lg font-bold tracking-widest uppercase">Ambience Mood</span>
                        </div>
                        <div className="grid grid-cols-3 gap-3">
                            {(['night', 'rain', 'sunny'] as const).map((m) => (
                                <Button
                                    key={m}
                                    variant={mood === m ? 'primary' : 'secondary'}
                                    onClick={() => {
                                        playSFX('click');
                                        setMood(m);
                                    }}
                                    className={`capitalize ${mood === m ? 'ring-2 ring-white' : 'opacity-80'}`}
                                >
                                    {m === 'night' ? '🌙 Night' : m === 'rain' ? '⛈️ Rain' : '☀️ Sunny'}
                                </Button>
                            ))}
                        </div>
                    </div>

                    <div className="flex items-center gap-3 text-neon-blue mb-2 border-b border-neon-blue/20 pb-2">
                        <Volume2 className="w-5 h-5" />
                        <h3 className="text-lg font-bold tracking-widest uppercase">Audio Levels</h3>
                    </div>

                    {/* Master Volume */}
                    <div className="space-y-2">
                        <div className="flex justify-between text-xs uppercase tracking-wider text-zinc-400">
                            <span>Master Volume</span>
                            <span>{Math.round(masterVolume * 100)}%</span>
                        </div>
                        <input
                            type="range"
                            min="0"
                            max="1"
                            step="0.01"
                            value={masterVolume}
                            onChange={(e) => setMasterVolume(parseFloat(e.target.value))}
                            className="w-full h-2 bg-zinc-700 rounded-lg appearance-none cursor-pointer accent-neon-blue hover:accent-neon-blue/80"
                        />
                    </div>

                    {/* Music Volume */}
                    <div className="space-y-2">
                        <div className="flex justify-between text-xs uppercase tracking-wider text-zinc-400">
                            <div className="flex items-center gap-2"><Music className="w-3 h-3" /> Music</div>
                            <span>{Math.round(musicVolume * 100)}%</span>
                        </div>
                        <input
                            type="range"
                            min="0"
                            max="1"
                            step="0.01"
                            value={musicVolume}
                            onChange={(e) => setMusicVolume(parseFloat(e.target.value))}
                            className="w-full h-2 bg-zinc-700 rounded-lg appearance-none cursor-pointer accent-purple-500 hover:accent-purple-400"
                        />
                    </div>

                    {/* SFX Volume */}
                    <div className="space-y-2">
                        <div className="flex justify-between text-xs uppercase tracking-wider text-zinc-400">
                            <div className="flex items-center gap-2"><Speaker className="w-3 h-3" /> SFX</div>
                            <span>{Math.round(sfxVolume * 100)}%</span>
                        </div>
                        <input
                            type="range"
                            min="0"
                            max="1"
                            step="0.01"
                            value={sfxVolume}
                            onChange={(e) => {
                                setSfxVolume(parseFloat(e.target.value));
                                if (Math.random() > 0.8) playSFX('hover'); // Preview sound occasionally
                            }}
                            className="w-full h-2 bg-zinc-700 rounded-lg appearance-none cursor-pointer accent-green-500 hover:accent-green-400"
                        />
                    </div>
                </div>

                {/* Text Speed */}
                <div className="space-y-4">
                    <div className="flex items-center gap-3 text-neon-purple mb-2 border-b border-neon-purple/20 pb-2">
                        <Type className="w-5 h-5" />
                        <h3 className="text-lg font-bold tracking-widest uppercase">Text Speed</h3>
                    </div>
                    <div className="flex justify-between gap-2">
                        {[1, 2, 3].map((speed) => (
                            <Button
                                key={speed}
                                variant={textSpeed === speed ? 'primary' : 'secondary'}
                                onClick={() => { setTextSpeed(speed); playSFX('click'); }}
                                className="flex-1"
                            >
                                {speed === 1 ? 'Slow' : speed === 2 ? 'Normal' : 'Fast'}
                            </Button>
                        ))}
                    </div>
                </div>

                {/* Data Management */}
                <div className="pt-8 border-t border-white/10 space-y-4">
                    <div className="flex items-center gap-3 text-red-500 mb-2">
                        <Trash2 className="w-5 h-5" />
                        <h3 className="text-lg font-bold tracking-widest uppercase">Data Management</h3>
                    </div>

                    <div className="flex items-center justify-between bg-red-950/20 p-4 rounded-lg border border-red-900/30">
                        <div className="text-sm text-zinc-400">
                            Delete all saved progress and reset story history.
                        </div>
                        <Button
                            variant="ghost"
                            onClick={handleClearData}
                            className={`text-red-400 hover:bg-red-900/30 hover:text-red-300 ${deleteConfirm ? 'bg-red-900/50 text-white' : ''}`}
                        >
                            {deleted ? <span className="flex items-center gap-2"><Check className="w-4 h-4" /> Cleared</span> :
                                deleteConfirm ? 'Are you sure?' : 'Clear Data'}
                        </Button>
                    </div>
                </div>
            </Card>

            <div className="flex gap-4 mt-8 w-full">
                <Button variant="secondary" onClick={() => { playSFX('click'); onBack(); }} className="flex-1">
                    Cancel
                </Button>
                <Button variant="primary" onClick={saveSettings} className="flex-1">
                    Save Changes
                </Button>
            </div>
        </div>
    );
}
