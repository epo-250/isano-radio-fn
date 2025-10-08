import React, { useState, useEffect } from "react";
import { Play, Pause, Volume2, VolumeX, Volume1, AlertCircle } from "lucide-react";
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
          
          {/* Mobile Layout - Dark & Modern */}
          <div className="sm:hidden">
            <div className="bg-white/10 backdrop-blur-xl rounded-xl p-3 shadow-2xl border border-white/20 relative z-10">
              {/* Top Row: Status & Program Info */}
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <div className={`w-2 h-2 rounded-full ${radioStatus?.isStreamAvailable ? 'bg-isano-gold animate-pulse shadow-lg shadow-isano-gold/50' : 'bg-gray-500'}`}></div>
                  <span className="text-isano-gold text-xs font-bold uppercase tracking-wider">LIVE</span>
                </div>
                <div className="text-right min-w-0 flex-1 ml-3">
                  <div className="text-white font-bold text-sm truncate">
                    {isRadioStatusLoading ? "Loading..." : currentDisplay.title}
                  </div>
                  <div className="text-gray-300 text-xs truncate">
                    {isRadioStatusLoading ? "Loading..." : currentDisplay.presenters}
                  </div>
                </div>
              </div>

              {/* Bottom Row: Controls */}
              <div className="flex items-center justify-between">
                {/* Play Button */}
                <button
                  onClick={togglePlay}
                  disabled={isLoading || !radioStatus?.isStreamAvailable}
                  className={`w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300 shadow-xl ${
                    !radioStatus?.isStreamAvailable 
                      ? 'bg-gray-600 cursor-not-allowed text-gray-400' 
                      : isPlaying 
                        ? 'bg-isano-gold hover:bg-isano-gold-light text-gray-900 shadow-isano-gold/50' 
                        : 'bg-white/20 hover:bg-white/30 text-white border-2 border-white/40'
                  }`}
                >
                  {isLoading ? (
                    <div className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin"></div>
                  ) : isPlaying ? (
                    <Pause size={18} />
                  ) : (
                    <Play size={18} className="ml-0.5" />
                  )}
                </button>

                {/* Volume Control */}
                <div className="flex items-center gap-2 flex-1 max-w-32">
                  <button
                    onClick={toggleMute}
                    className="text-white/80 hover:text-white transition-colors"
                  >
                    {React.createElement(getVolumeIcon(), { size: 16 })}
                  </button>
                  <div className="flex-1">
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
                <div className="text-right min-w-0 ml-2">
                  <div className="text-gray-400 text-xs">
                    Next: {radioStatus?.timeUntilNext || "0min"}
                  </div>
                  <div className="text-gray-200 text-xs font-medium truncate max-w-20">
                    {isRadioStatusLoading ? "Loading..." : nextDisplay.title}
                  </div>
                </div>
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

          {/* Desktop Layout - Dark & Modern */}
          <div className="hidden sm:flex items-center bg-white/10 backdrop-blur-xl rounded-xl p-4 shadow-2xl border border-white/20 relative z-10">
            
            {/* Left: Status & Program Info */}
            <div className="flex items-center gap-4 flex-1 min-w-0">
              <div className="flex items-center gap-2">
                <div className={`w-2 h-2 rounded-full ${radioStatus?.isStreamAvailable ? 'bg-isano-gold animate-pulse shadow-lg shadow-isano-gold/50' : 'bg-gray-500'}`}></div>
                <span className="text-isano-gold text-xs font-bold uppercase tracking-wider">LIVE</span>
              </div>
              <div className="min-w-0 flex-1">
                <h3 className="text-white font-bold text-lg truncate">
                  {isRadioStatusLoading ? "Loading..." : currentDisplay.title}
                </h3>
                <p className="text-gray-300 text-sm truncate">
                  {isRadioStatusLoading ? "Loading..." : currentDisplay.presenters}
                </p>
              </div>
            </div>

            {/* Center: Play Button */}
            <div className="flex justify-center mx-8">
              <button
                onClick={togglePlay}
                disabled={isLoading || !radioStatus?.isStreamAvailable}
                className={`w-16 h-16 rounded-full flex items-center justify-center transition-all duration-300 shadow-2xl ${
                  !radioStatus?.isStreamAvailable 
                    ? 'bg-gray-600 cursor-not-allowed text-gray-400' 
                    : isPlaying 
                      ? 'bg-isano-gold hover:bg-isano-gold-light text-gray-900 shadow-isano-gold/50' 
                      : 'bg-white/20 hover:bg-white/30 text-white border-2 border-white/40'
                }`}
              >
                {isLoading ? (
                  <div className="w-6 h-6 border-2 border-current border-t-transparent rounded-full animate-spin"></div>
                ) : isPlaying ? (
                  <Pause size={24} />
                ) : (
                  <Play size={24} className="ml-1" />
                )}
              </button>
            </div>

            {/* Right: Volume Control & Next Program */}
            <div className="flex items-center gap-6 flex-1">
              {/* Volume Control */}
              <div className="flex items-center gap-3">
                <button
                  onClick={toggleMute}
                  className="text-white/80 hover:text-white transition-colors"
                >
                  {React.createElement(getVolumeIcon(), { size: 18 })}
                </button>
                <div className="w-20">
                  <Slider
                    min={0}
                    max={100}
                    value={isMuted ? 0 : volume}
                    onChange={handleVolumeChange}
                    trackStyle={{ backgroundColor: '#FBBF24', height: 4, borderRadius: 2 }}
                    railStyle={{ backgroundColor: 'rgba(255, 255, 255, 0.2)', height: 4, borderRadius: 2 }}
                    handleStyle={{
                      borderColor: '#FBBF24',
                      backgroundColor: '#FBBF24',
                      width: 14,
                      height: 14,
                      marginTop: -5,
                    }}
                  />
                </div>
              </div>

              {/* Next Program Info */}
              <div className="text-right min-w-0 flex-1">
                <div className="text-gray-400 text-xs">
                  Next: {radioStatus?.timeUntilNext || "0min"}
                </div>
                <div className="text-gray-200 text-sm font-medium truncate">
                  {isRadioStatusLoading ? "Loading..." : nextDisplay.title}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
  };
  
export default LiveRadioPlayer;