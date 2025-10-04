import React, { useState, useEffect } from "react";
import Image from "next/image";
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
    <div className="bg-gradient-to-b from-urban-blue-dark to-urban-blue" role="region" aria-label="Live radio player">
      <div className="max-w-6xl mx-auto">
        <div className="bg-transparent px-4 sm:px-6 lg:px-8 py-2 sm:py-3 text-white">
          
          {/* Mobile Layout (< sm) - Compact */}
          <div className="sm:hidden bg-white/10 backdrop-blur-sm rounded-lg p-2 border border-white/20">
            <div className="flex items-center justify-between gap-3">
              {/* Left: Program info (compact) */}
              <div className="flex items-center gap-2 flex-1 min-w-0">
                <div className="w-8 h-8 rounded bg-white/20 flex-shrink-0 flex items-center justify-center ring-1 ring-yellow-400/30">
                  {currentDisplay.bannerImage && !currentDisplay.isFallback ? (
                    <Image 
                      src={currentDisplay.bannerImage} 
                      alt={`${currentDisplay.title} banner`}
                      width={32}
                      height={32}
                      className="w-full h-full object-cover rounded"
                    />
                  ) : (
                    <span className="text-yellow-300 text-xs font-bold">URBAN</span>
                  )}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="text-xs uppercase font-bold text-yellow-300 tracking-wider leading-none">
                    {radioStatus?.isStreamAvailable ? "🔴 LIVE" : "⚠️ OFFLINE"}
                  </div>
                  <div className="text-sm font-bold truncate text-white leading-tight">
                    {isRadioStatusLoading ? "Loading..." : currentDisplay.title}
                  </div>
                </div>
              </div>

              {/* Center: Play button */}
              <button
                onClick={togglePlay}
                disabled={isLoading || !radioStatus?.isStreamAvailable}
                className={`w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105 flex-shrink-0 ${
                  !radioStatus?.isStreamAvailable 
                    ? 'bg-gray-400 cursor-not-allowed' 
                    : 'bg-gradient-to-r from-yellow-400 to-yellow-500 hover:from-yellow-300 hover:to-yellow-400 text-urban-blue'
                }`}
                aria-label={
                  !radioStatus?.isStreamAvailable 
                    ? 'Stream unavailable' 
                    : isLoading 
                      ? 'Connecting...' 
                      : isPlaying 
                        ? 'Pause' 
                        : 'Play'
                }
              >
                {isLoading ? (
                  <div className="w-4 h-4 border-2 border-urban-blue border-t-transparent rounded-full animate-spin"></div>
                ) : isPlaying ? (
                  <Pause size={16} />
                ) : (
                  <Play size={16} className="ml-0.5" />
                )}
              </button>

              {/* Right: Volume Control (compact) */}
              <div className="flex items-center gap-1 flex-shrink-0">
                <button
                  onClick={toggleMute}
                  className="text-white hover:text-yellow-300 transition-colors p-1"
                  aria-label={isMuted ? 'Unmute' : 'Mute'}
                >
                  {React.createElement(getVolumeIcon(), { size: 12 })}
                </button>
                <div className="w-16">
                  <Slider
                    min={0}
                    max={100}
                    value={isMuted ? 0 : volume}
                    onChange={handleVolumeChange}
                    trackStyle={{ backgroundColor: '#F4BB3D', height: 3 }}
                    railStyle={{ backgroundColor: 'rgba(255,255,255,0.3)', height: 3 }}
                    handleStyle={{
                      borderColor: '#ffffff',
                      backgroundColor: '#2A89C7',
                      width: 16,
                      height: 16,
                      marginTop: -6.5,
                    }}
                  />
                </div>
              </div>
            </div>

            {/* Mobile - Next Program Info */}
            <div className="mt-1.5 pt-1.5 border-t border-white/20">
              <div className="flex items-center justify-between">
                <div className="text-xs uppercase font-bold text-yellow-300 tracking-wider">
                  ⏱️ UP NEXT ({radioStatus?.timeUntilNext || "0min"})
                </div>
                <div className="text-right min-w-0 flex-1 ml-3">
                  <div className="text-sm font-bold text-white truncate">
                    {isRadioStatusLoading ? "Loading..." : nextDisplay.title}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Error Display */}
          {error && (
            <div className="mt-2 bg-red-500/20 border border-red-400/30 rounded-lg p-2 text-center">
              <div className="flex items-center justify-center gap-2 text-red-300 text-sm">
                <AlertCircle size={14} />
                <span>{error}</span>
              </div>
            </div>
          )}

          {/* Desktop Layout (>= sm) - Redesigned */}
          <div className="hidden sm:flex items-center justify-between gap-4 bg-white/10 backdrop-blur-sm rounded-lg p-3 border border-white/20 shadow-lg">
            
            {/* Left Section - Program Banner & Current Show Info */}
            <div className="flex items-center gap-2.5 w-auto">
              <div className="w-10 h-10 rounded-lg overflow-hidden bg-white/20 flex-shrink-0 ring-1 ring-yellow-400/30">
                {currentDisplay.bannerImage && !currentDisplay.isFallback ? (
                  <Image 
                    src={currentDisplay.bannerImage} 
                    alt={`${currentDisplay.title} banner`}
                    width={40}
                    height={40}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full bg-gradient-to-br from-yellow-400/20 to-white/30 flex items-center justify-center">
                    <span className="text-yellow-300 text-xs font-bold">URBAN</span>
                  </div>
                )}
              </div>
              
              <div className="flex flex-col min-w-0 flex-1">
                <div className="text-xs uppercase font-bold text-yellow-300 tracking-wider leading-none">
                  {radioStatus?.isStreamAvailable ? "🔴 LIVE" : "⚠️ OFFLINE"}
                  {!isConnected && <span className="ml-2 text-orange-300">(Connecting...)</span>}
                </div>
                <div className="text-sm font-bold truncate text-white leading-none mt-0.5">
                  {isRadioStatusLoading ? "Loading..." : currentDisplay.title}
                </div>
                <div className="text-xs text-blue-100 truncate leading-none">
                  {isRadioStatusLoading ? "Loading..." : currentDisplay.presenters}
                </div>
              </div>
            </div>

            {/* Middle Section - Play Button & Volume */}
            <div className="flex items-center gap-3">
              <button
                onClick={togglePlay}
                disabled={isLoading || !radioStatus?.isStreamAvailable}
                className={`w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105 ${
                  !radioStatus?.isStreamAvailable 
                    ? 'bg-gray-400 cursor-not-allowed' 
                    : 'bg-gradient-to-r from-yellow-400 to-yellow-500 hover:from-yellow-300 hover:to-yellow-400 text-urban-blue'
                }`}
                aria-label={
                  !radioStatus?.isStreamAvailable 
                    ? 'Stream unavailable' 
                    : isLoading 
                      ? 'Connecting...' 
                      : isPlaying 
                        ? 'Pause' 
                        : 'Play'
                }
              >
                {isLoading ? (
                  <div className="w-4 h-4 border-2 border-urban-blue border-t-transparent rounded-full animate-spin"></div>
                ) : isPlaying ? (
                  <Pause size={16} />
                ) : (
                  <Play size={16} className="ml-0.5" />
                )}
              </button>

              {/* Volume Control */}
              <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-full px-2.5 py-1.5 border border-white/20">
                <button
                  onClick={toggleMute}
                  className="text-white hover:text-yellow-300 transition-colors"
                  aria-label={isMuted ? 'Unmute' : 'Mute'}
                >
                  {React.createElement(getVolumeIcon(), { size: 14 })}
                </button>
                <div className="w-20">
                  <Slider
                    min={0}
                    max={100}
                    value={isMuted ? 0 : volume}
                    onChange={handleVolumeChange}
                    trackStyle={{ backgroundColor: '#F4BB3D', height: 3 }}
                    railStyle={{ backgroundColor: 'rgba(255,255,255,0.3)', height: 3 }}
                    handleStyle={{
                      borderColor: '#ffffff',
                      backgroundColor: '#2A89C7',
                      width: 16,
                      height: 16,
                      marginTop: -6.5,
                    }}
                  />
                </div>
              </div>
            </div>

            {/* Right Section - Upcoming Show */}
            <div className="flex flex-col items-end text-right bg-white/5 backdrop-blur-sm rounded-lg p-2 border border-white/10 min-w-0">
              <div className="text-xs uppercase font-bold text-yellow-300 tracking-wider leading-none">
                ⏱️ UP NEXT ({radioStatus?.timeUntilNext || "0min"})
              </div>
              <div className="text-sm font-bold text-white truncate leading-none mt-0.5">
                {isRadioStatusLoading ? "Loading..." : nextDisplay.title}
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
  };
  
export default LiveRadioPlayer;