import React, { useState, useEffect } from "react";
import { Play, Pause, Volume2, VolumeX, Volume1, AlertCircle, Music } from "lucide-react";
import Slider from "rc-slider";
import "rc-slider/assets/index.css";
import { useAudio } from "../contexts/AudioContext";
import { useWebSocket } from "../contexts/WebSocketContext";

// Define Program type locally since we removed the import
interface Program {
  _id: string;
  title: string;
  description?: string;
  bannerImage?: string;
  presenters?: Array<{
    _id: string;
    firstName?: string;
    lastName?: string;
    fullName?: string;
    role?: string;
  }>;
  schedule: {
    days: string[];
    time: string;
  };
  category: string;
  isActive: boolean;
  isLive: boolean;
}



const LiveRadioPlayer: React.FC = () => {
  const { 
    isPlaying, 
    isLoading, 
    volume, 
    isMuted, 
    nowPlaying,
    togglePlay, 
    setVolume, 
    toggleMute
  } = useAudio();

  const { 
    radioStatus, 
    isRadioStatusLoading, 
    isConnected, 
    error: wsError 
  } = useWebSocket();

  const [error, setError] = useState<string | null>(null);

  // Handle websocket errors
  useEffect(() => {
    if (wsError) {
      setError(wsError);
    } else {
      setError(null);
    }
  }, [wsError]);

  // Update error state based on connection status
  useEffect(() => {
    if (!isConnected && !isRadioStatusLoading) {
      setError("Connection lost - trying to reconnect...");
    } else if (isConnected && error === "Connection lost - trying to reconnect...") {
      setError(null);
    }
  }, [isConnected, isRadioStatusLoading, error]);

  // Helper function to get presenter names
  const getPresenterNames = (program: Program | null): string => {
    if (!program?.presenters || program.presenters.length === 0) {
      return "No presenters assigned";
    }
    
    return program.presenters
      .map(p => p.fullName || `${p.firstName || ''} ${p.lastName || ''}`.trim())
      .filter(name => name)
      .join(', ');
  };

  // Helper function to get program display info
  const getProgramDisplay = (program: Program | null, isCurrent: boolean = true) => {
    if (!program) {
      return {
        title: isCurrent ? "No Live Program" : "No Upcoming Program",
        presenters: isCurrent 
          ? (radioStatus?.isStreamAvailable ? "Stream available" : "Stream offline") 
          : "Check back later",
        bannerImage: null,
        isFallback: true,
      };
    }

    return {
      title: program.title,
      presenters: getPresenterNames(program),
      bannerImage: program.bannerImage,
      isFallback: false,
    };
  };

  const currentDisplay = getProgramDisplay(radioStatus?.currentProgram || null, true);
  const nextDisplay = getProgramDisplay(radioStatus?.nextProgram || null, false);

  const handleVolumeChange = (value: number | number[]) => {
    const newVolume = Array.isArray(value) ? value[0] : value;
    setVolume(newVolume);
  };

  const getVolumeIcon = () => {
    if (isMuted || volume === 0) return VolumeX;
    if (volume < 30) return Volume1;
    return Volume2;
  };


  return (
    <div className="bg-gradient-to-r from-isano-blue via-isano-blue-dark to-gray-900 border-b border-white/10 shadow-xl relative z-50" role="region" aria-label="Live radio player">
      <div className="max-w-6xl mx-auto">
        <div className="px-4 sm:px-6 lg:px-8 py-3">
          
          {/* Mobile Layout - Compact Design */}
          <div className="sm:hidden">
            <div className="bg-white/10 backdrop-blur-xl rounded-xl p-2.5 shadow-2xl border border-white/20 relative z-10">
              {/* Top Row: Status, Program & Now Playing - Single Line */}
              <div className="flex items-center justify-between mb-2 gap-2">
                {/* Left: Status & Program */}
                <div className="flex items-center gap-2 flex-1 min-w-0">
                  <div className="flex items-center gap-1.5 flex-shrink-0">
                    <div className={`w-1.5 h-1.5 rounded-full ${radioStatus?.isStreamAvailable ? 'bg-isano-gold animate-pulse shadow-lg shadow-isano-gold/50' : 'bg-gray-500'}`}></div>
                    <span className="text-isano-gold text-xs font-bold uppercase tracking-wider">LIVE</span>
                  </div>
                  <div className="min-w-0 flex-1">
                    {!currentDisplay.isFallback ? (
                      <div className="text-white font-semibold text-xs truncate">
                        {isRadioStatusLoading ? "Loading..." : currentDisplay.title}
                      </div>
                    ) : (!nowPlaying || (!nowPlaying.title && !nowPlaying.artist)) ? (
                      <div className="text-white font-semibold text-xs truncate">
                        {isRadioStatusLoading ? "Loading..." : currentDisplay.title}
                      </div>
                    ) : null}
                  </div>
                </div>

                {/* Right: Now Playing (compact) - Only show if BOTH title AND artist have content */}
                {nowPlaying && 
                 (nowPlaying.title && nowPlaying.title.trim().length > 0) && 
                 (nowPlaying.artist && nowPlaying.artist.trim().length > 0) ? (
                  <div className="flex items-center gap-1.5 flex-shrink-0 text-right">
                    <Music size={10} className="text-isano-gold flex-shrink-0" />
                    <div className="min-w-0">
                      <div className="text-white font-medium text-xs truncate max-w-[120px]">
                        {nowPlaying.title.trim()}
                      </div>
                    </div>
                  </div>
                ) : null}
              </div>

              {/* Bottom Row: Controls */}
              <div className="flex items-center justify-between gap-2">
                {/* Play Button */}
                <button
                  onClick={togglePlay}
                  disabled={isLoading || !radioStatus?.isStreamAvailable}
                  className={`w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 shadow-xl flex-shrink-0 ${
                    !radioStatus?.isStreamAvailable 
                      ? 'bg-gray-600 cursor-not-allowed text-gray-400' 
                      : isPlaying 
                        ? 'bg-isano-gold hover:bg-isano-gold-light text-gray-900 shadow-isano-gold/50' 
                        : 'bg-white/20 hover:bg-white/30 text-white border-2 border-white/40'
                  }`}
                >
                  {isLoading ? (
                    <div className="w-3.5 h-3.5 border-2 border-current border-t-transparent rounded-full animate-spin"></div>
                  ) : isPlaying ? (
                    <Pause size={16} />
                  ) : (
                    <Play size={16} className="ml-0.5" />
                  )}
                </button>

                {/* Volume Control */}
                <div className="flex items-center gap-1.5 flex-1 max-w-28">
                  <button
                    onClick={toggleMute}
                    className="text-white/80 hover:text-white transition-colors flex-shrink-0"
                  >
                    {React.createElement(getVolumeIcon(), { size: 14 })}
                  </button>
                  <div className="flex-1">
                    <Slider
                      min={0}
                      max={100}
                      value={isMuted ? 0 : volume}
                      onChange={handleVolumeChange}
                      trackStyle={{ backgroundColor: '#FBBF24', height: 2.5, borderRadius: 2 }}
                      railStyle={{ backgroundColor: 'rgba(255, 255, 255, 0.2)', height: 2.5, borderRadius: 2 }}
                      handleStyle={{
                        borderColor: '#FBBF24',
                        backgroundColor: '#FBBF24',
                        width: 10,
                        height: 10,
                        marginTop: -3.75,
                      }}
                    />
                  </div>
                </div>

                {/* Next Program Info */}
                {!nextDisplay.isFallback && (
                  <div className="text-right min-w-0 flex-shrink-0">
                    <div className="text-gray-400 text-[10px]">
                      Next: {radioStatus?.timeUntilNext || "0min"}
                    </div>
                    <div className="text-gray-200 text-[10px] font-medium truncate max-w-[80px]">
                      {isRadioStatusLoading ? "Loading..." : nextDisplay.title}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Error Display */}
          {error && (
            <div className="mt-3 bg-red-900/30 border border-red-500/30 rounded-xl p-3 text-center backdrop-blur-sm">
              <div className="flex items-center justify-center gap-2 text-red-300 text-sm">
                <AlertCircle size={16} />
                <span>{error}</span>
              </div>
            </div>
          )}

          {/* Desktop Layout - Compact Design */}
          <div className="hidden sm:flex items-center bg-white/10 backdrop-blur-xl rounded-xl p-3 shadow-2xl border border-white/20 relative z-10">
            
            {/* Left: Status & Program Info - Single Line */}
            <div className="flex items-center gap-3 flex-1 min-w-0">
              <div className="flex items-center gap-2 flex-shrink-0">
                <div className={`w-1.5 h-1.5 rounded-full ${radioStatus?.isStreamAvailable ? 'bg-isano-gold animate-pulse shadow-lg shadow-isano-gold/50' : 'bg-gray-500'}`}></div>
                <span className="text-isano-gold text-xs font-bold uppercase tracking-wider">LIVE</span>
              </div>
              <div className="min-w-0 flex-1">
                {!currentDisplay.isFallback ? (
                  <div>
                    <div className="text-white font-semibold text-sm truncate">
                      {isRadioStatusLoading ? "Loading..." : currentDisplay.title}
                    </div>
                    <div className="text-gray-300 text-xs truncate">
                      {isRadioStatusLoading ? "Loading..." : currentDisplay.presenters}
                    </div>
                  </div>
                ) : (!nowPlaying || (!nowPlaying.title && !nowPlaying.artist)) ? (
                  <div>
                    <div className="text-white font-semibold text-sm truncate">
                      {isRadioStatusLoading ? "Loading..." : currentDisplay.title}
                    </div>
                    <div className="text-gray-300 text-xs truncate">
                      {isRadioStatusLoading ? "Loading..." : currentDisplay.presenters}
                    </div>
                  </div>
                ) : null}
              </div>
              {/* Now Playing - Compact inline - Only show if BOTH title AND artist have content */}
              {nowPlaying && 
               (nowPlaying.title && nowPlaying.title.trim().length > 0) && 
               (nowPlaying.artist && nowPlaying.artist.trim().length > 0) ? (
                <div className="flex items-center gap-2 flex-shrink-0 border-l border-white/20 pl-3">
                  <Music size={12} className="text-isano-gold flex-shrink-0" />
                  <div className="min-w-0">
                    <div className="text-white font-medium text-xs truncate max-w-[200px]">
                      {nowPlaying.title.trim()}
                    </div>
                    {nowPlaying.artist.trim() !== nowPlaying.title.trim() && (
                      <div className="text-gray-300 text-[10px] truncate max-w-[200px]">
                        {nowPlaying.artist.trim()}
                      </div>
                    )}
                  </div>
                </div>
              ) : null}
            </div>

            {/* Center: Play Button */}
            <div className="flex justify-center mx-6">
              <button
                onClick={togglePlay}
                disabled={isLoading || !radioStatus?.isStreamAvailable}
                className={`w-14 h-14 rounded-full flex items-center justify-center transition-all duration-300 shadow-2xl ${
                    !radioStatus?.isStreamAvailable 
                      ? 'bg-gray-600 cursor-not-allowed text-gray-400' 
                      : isPlaying 
                        ? 'bg-isano-gold hover:bg-isano-gold-light text-gray-900 shadow-isano-gold/50' 
                        : 'bg-white/20 hover:bg-white/30 text-white border-2 border-white/40'
                  }`}
              >
                {isLoading ? (
                  <div className="w-5 h-5 border-2 border-current border-t-transparent rounded-full animate-spin"></div>
                ) : isPlaying ? (
                  <Pause size={20} />
                ) : (
                  <Play size={20} className="ml-0.5" />
                )}
              </button>
            </div>

            {/* Right: Volume Control & Next Program */}
            <div className="flex items-center gap-4 flex-1">
              {/* Volume Control */}
              <div className="flex items-center gap-2">
                <button
                  onClick={toggleMute}
                  className="text-white/80 hover:text-white transition-colors"
                >
                  {React.createElement(getVolumeIcon(), { size: 16 })}
                </button>
                <div className="w-16">
                  <Slider
                    min={0}
                    max={100}
                    value={isMuted ? 0 : volume}
                    onChange={handleVolumeChange}
                    trackStyle={{ backgroundColor: '#FBBF24', height: 3, borderRadius: 2 }}
                    railStyle={{ backgroundColor: 'rgba(255, 255, 255, 0.2)', height: 3, borderRadius: 2 }}
                    handleStyle={{
                      borderColor: '#FBBF24',
                      backgroundColor: '#FBBF24',
                      width: 12,
                      height: 12,
                      marginTop: -4.5,
                    }}
                  />
                </div>
              </div>

              {/* Next Program Info */}
              {!nextDisplay.isFallback && (
                <div className="text-right min-w-0 flex-1">
                  <div className="text-gray-400 text-xs">
                    Next: {radioStatus?.timeUntilNext || "0min"}
                  </div>
                  <div className="text-gray-200 text-xs font-medium truncate">
                    {isRadioStatusLoading ? "Loading..." : nextDisplay.title}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LiveRadioPlayer;