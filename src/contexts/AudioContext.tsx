import React, { createContext, useContext, useState, useRef, ReactNode } from 'react';

interface AudioContextType {
  isPlaying: boolean;
  isLoading: boolean;
  error: string | null;
  volume: number;
  isMuted: boolean;
  play: () => Promise<void>;
  pause: () => void;
  togglePlay: () => Promise<void>;
  setVolume: (volume: number) => void;
  toggleMute: () => void;
}

const AudioContext = createContext<AudioContextType | undefined>(undefined);

export const useAudio = () => {
  const context = useContext(AudioContext);
  if (context === undefined) {
    throw new Error('useAudio must be used within an AudioProvider');
  }
  return context;
};

interface AudioProviderProps {
  children: ReactNode;
}

export const AudioProvider: React.FC<AudioProviderProps> = ({ children }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [volume, setVolumeState] = useState(50);
  const [isMuted, setIsMuted] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  // Stream URL (configurable via env)
  const STREAM_URL = process.env.NEXT_PUBLIC_STREAM_URL;

  const play = async () => {
    if (!audioRef.current) return;

    try {
      setIsLoading(true);
      setError(null);
      
      // Set the source if not already set
      if (!audioRef.current.src) {
        audioRef.current.src = STREAM_URL ?? '';
      }
      
      await audioRef.current.play();
      setIsPlaying(true);
      setIsLoading(false);
    } catch (err) {
      console.error('Error playing audio:', err);
      setError('Failed to connect to stream');
      setIsLoading(false);
      setIsPlaying(false);
    }
  };

  const pause = () => {
    if (!audioRef.current) return;
    
    audioRef.current.pause();
    setIsPlaying(false);
  };

  const togglePlay = async () => {
    if (isPlaying) {
      pause();
    } else {
      await play();
    }
  };

  const setVolume = (newVolume: number) => {
    if (!audioRef.current) return;
    
    const clampedVolume = Math.max(0, Math.min(100, newVolume));
    setVolumeState(clampedVolume);
    
    if (clampedVolume === 0) {
      setIsMuted(true);
      audioRef.current.muted = true;
    } else {
      if (isMuted) {
        setIsMuted(false);
        audioRef.current.muted = false;
      }
      audioRef.current.volume = clampedVolume / 100;
    }
  };

  const toggleMute = () => {
    if (!audioRef.current) return;
    
    const newMutedState = !isMuted;
    setIsMuted(newMutedState);
    audioRef.current.muted = newMutedState;
  };

  return (
    <AudioContext.Provider value={{ 
      isPlaying, 
      isLoading, 
      error, 
      volume, 
      isMuted, 
      play, 
      pause, 
      togglePlay, 
      setVolume, 
      toggleMute 
    }}>
      {/* Hidden audio element */}
      <audio
        ref={audioRef}
        preload="none"
        onError={() => {
          setError('Stream connection failed');
          setIsPlaying(false);
          setIsLoading(false);
        }}
        onLoadStart={() => setIsLoading(true)}
        onCanPlay={() => setIsLoading(false)}
      />
      {children}
    </AudioContext.Provider>
  );
};
