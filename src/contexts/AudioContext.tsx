import React, { createContext, useContext, useState, useRef, ReactNode, useEffect } from 'react';
import { useWebSocket } from './WebSocketContext';

interface AudioContextType {
  isPlaying: boolean;
  isLoading: boolean;
  error: string | null;
  volume: number;
  isMuted: boolean;
  isStreamAvailable: boolean;
  currentStreamUrl: string | null;
  nowPlaying: { title?: string | null; artist?: string | null } | null;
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
  const [nowPlaying, setNowPlaying] = useState<{ title?: string | null; artist?: string | null } | null>(null);
  const audioRef = useRef<HTMLAudioElement>(null);

  // Get stream data from WebSocket
  const { radioStatus } = useWebSocket();
  const isStreamAvailable = radioStatus?.isStreamAvailable || false;
  const currentStreamUrl = radioStatus?.streamUrl || null;

  // Update nowPlaying from WebSocket
  useEffect(() => {
    if (radioStatus?.nowPlaying) {
      // Clean and validate the data
      const title = radioStatus.nowPlaying.title && typeof radioStatus.nowPlaying.title === 'string'
        ? radioStatus.nowPlaying.title.trim()
        : null;
      const artist = radioStatus.nowPlaying.artist && typeof radioStatus.nowPlaying.artist === 'string'
        ? radioStatus.nowPlaying.artist.trim()
        : null;

      // Only set if at least one field has content
      if (title || artist) {
        setNowPlaying({
          title: title && title.length > 0 ? title : null,
          artist: artist && artist.length > 0 ? artist : null,
        });
      } else {
        // Clear if both are empty/null
        setNowPlaying(null);
      }
    } else {
      // Clear when radioStatus.nowPlaying is null/undefined
      setNowPlaying(null);
    }
  }, [radioStatus?.nowPlaying]);


  // Update stream URL when WebSocket data changes
  useEffect(() => {
    if (currentStreamUrl && isStreamAvailable) {
      setError(null);
    } else if (!isStreamAvailable) {
      setError('Stream is currently unavailable');
    }
  }, [currentStreamUrl, isStreamAvailable]);

  const play = async () => {
    if (!audioRef.current) return;

    // Check if stream is available
    if (!isStreamAvailable || !currentStreamUrl) {
      setError('Stream is offline');
      return;
    }

    try {
      setIsLoading(true);
      setError(null);
      
      // Set the source to the stream URL
      if (audioRef.current.src !== currentStreamUrl) {
        audioRef.current.src = currentStreamUrl!;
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
      isStreamAvailable, 
      currentStreamUrl,
      nowPlaying,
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
        onLoadedMetadata={() => {
          // Try to extract metadata from the audio element
          // Audio element is ready
          // Metadata extraction is handled via WebSocket now
        }}
      />
      {children}
    </AudioContext.Provider>
  );
};
