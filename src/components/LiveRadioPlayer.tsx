import React, { useState, useEffect } from "react";
import Image from "next/image";
import { Play, Pause, Volume2, VolumeX, Volume1, AlertCircle } from "lucide-react";
import { radioService, type RadioStatus, type Program } from "../services/radioService";
import { useAudio } from "../contexts/AudioContext";



const LiveRadioPlayer: React.FC = () => {
  const { isPlaying, isLoading, volume, isMuted, togglePlay, setVolume, toggleMute } = useAudio();
  const [radioStatus, setRadioStatus] = useState<RadioStatus>({
    currentProgram: null,
    nextProgram: null,
    timeUntilNext: "0min",
    isStreamAvailable: true,
  });
  const [isLoadingData, setIsLoadingData] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Fetch radio status
  const fetchRadioStatus = async () => {
    try {
      setIsLoadingData(true);
      setError(null);
      const status = await radioService.getRadioStatus();
      setRadioStatus(status);
    } catch (err) {
      setError("Unable to load program information");
      console.warn("Failed to fetch radio status:", err);
    } finally {
      setIsLoadingData(false);
    }
  };

  // Update programming every minute to reflect current schedule
  useEffect(() => {
    // Fetch immediately
    fetchRadioStatus();
    
    // Update every minute
    const interval = setInterval(fetchRadioStatus, 60000);
    
    return () => clearInterval(interval);
  }, []);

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
        presenters: isCurrent ? "Stream available" : "Check back later",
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

  const currentDisplay = getProgramDisplay(radioStatus.currentProgram, true);
  const nextDisplay = getProgramDisplay(radioStatus.nextProgram, false);

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newVolume = parseInt(e.target.value);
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
          
          {/* Mobile Layout (< sm) */}
          <div className="sm:hidden bg-white/10 backdrop-blur-sm rounded-lg p-2.5 border border-white/20">
            <div className="flex items-center justify-between gap-3">
              {/* Left: Program info (compact) */}
              <div className="flex items-center gap-2 flex-1 min-w-0">
                <div className="w-7 h-7 rounded bg-white/20 flex-shrink-0 flex items-center justify-center ring-1 ring-yellow-400/30">
                  {currentDisplay.bannerImage && !currentDisplay.isFallback ? (
                    <Image 
                      src={currentDisplay.bannerImage} 
                      alt={`${currentDisplay.title} banner`}
                      width={28}
                      height={28}
                      className="w-full h-full object-cover rounded"
                    />
                  ) : (
                    <span className="text-yellow-300 text-xs font-bold">URBAN</span>
                  )}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="text-xs uppercase font-bold text-yellow-300 tracking-wider leading-none">
                    {radioStatus.isStreamAvailable ? "🔴 LIVE" : "⚠️ OFFLINE"}
                  </div>
                  <div className="text-sm font-bold truncate text-white leading-none mt-0.5">
                    {isLoadingData ? "Loading..." : currentDisplay.title}
                  </div>
                  <div className="text-xs text-blue-100 truncate leading-none">
                    {isLoadingData ? "Loading..." : currentDisplay.presenters}
                  </div>
                </div>
              </div>

              {/* Right: Controls */}
              <div className="flex items-center gap-2 flex-shrink-0">
                {/* Volume Control - Always visible on mobile */}
                <div className="flex items-center gap-1">
                  <button
                    onClick={toggleMute}
                    className="text-white hover:text-yellow-300 transition-colors p-1"
                    aria-label={isMuted ? 'Unmute' : 'Mute'}
                  >
                    {React.createElement(getVolumeIcon(), { size: 14 })}
                  </button>
                  <div className="w-10 h-1 bg-white/30 rounded-full relative overflow-hidden">
                    <input
                      type="range"
                      min="0"
                      max="100"
                      value={isMuted ? 0 : volume}
                      onChange={handleVolumeChange}
                      className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                      aria-label="Volume"
                    />
                    <div
                      className="absolute top-0 left-0 h-full bg-yellow-400 rounded-full transition-all duration-200"
                      style={{ width: `${isMuted ? 0 : volume}%` }}
                    />
                  </div>
                </div>

                {/* Play button */}
                <button
                  onClick={togglePlay}
                  disabled={isLoading || !radioStatus.isStreamAvailable}
                  className={`w-9 h-9 rounded-full flex items-center justify-center transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105 flex-shrink-0 ${
                    !radioStatus.isStreamAvailable 
                      ? 'bg-gray-400 cursor-not-allowed' 
                      : 'bg-gradient-to-r from-yellow-400 to-yellow-500 hover:from-yellow-300 hover:to-yellow-400 text-urban-blue'
                  }`}
                  aria-label={
                    !radioStatus.isStreamAvailable 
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
                    <Pause size={12} />
                  ) : (
                    <Play size={12} className="ml-0.5" />
                  )}
                </button>
              </div>
            </div>

            {/* Mobile - Next Program Info */}
            <div className="mt-1.5 pt-1.5 border-t border-white/20">
              <div className="flex items-center justify-between">
                <div className="text-xs uppercase font-bold text-yellow-300 tracking-wider">
                  ⏱️ UP NEXT ({radioStatus.timeUntilNext})
                </div>
                <div className="text-right min-w-0 flex-1 ml-3">
                  <div className="text-sm font-bold text-white truncate">
                    {isLoadingData ? "Loading..." : nextDisplay.title}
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
                  {radioStatus.isStreamAvailable ? "🔴 LIVE" : "⚠️ OFFLINE"}
                </div>
                <div className="text-sm font-bold truncate text-white leading-none mt-0.5">
                  {isLoadingData ? "Loading..." : currentDisplay.title}
                </div>
                <div className="text-xs text-blue-100 truncate leading-none">
                  {isLoadingData ? "Loading..." : currentDisplay.presenters}
                </div>
              </div>
            </div>

            {/* Middle Section - Play Button & Volume */}
            <div className="flex items-center gap-3">
              <button
                onClick={togglePlay}
                disabled={isLoading || !radioStatus.isStreamAvailable}
                className={`w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105 ${
                  !radioStatus.isStreamAvailable 
                    ? 'bg-gray-400 cursor-not-allowed' 
                    : 'bg-gradient-to-r from-yellow-400 to-yellow-500 hover:from-yellow-300 hover:to-yellow-400 text-urban-blue'
                }`}
                aria-label={
                  !radioStatus.isStreamAvailable 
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
                <div className="w-14 h-1 bg-white/30 rounded-full relative overflow-hidden">
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={isMuted ? 0 : volume}
                    onChange={handleVolumeChange}
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                    aria-label="Volume"
                  />
                  <div
                    className="absolute top-0 left-0 h-full bg-gradient-to-r from-yellow-400 to-yellow-500 rounded-full transition-all duration-200"
                    style={{ width: `${isMuted ? 0 : volume}%` }}
                  />
                </div>
              </div>
            </div>

            {/* Right Section - Upcoming Show */}
            <div className="flex flex-col items-end text-right bg-white/5 backdrop-blur-sm rounded-lg p-2 border border-white/10 min-w-0">
              <div className="text-xs uppercase font-bold text-yellow-300 tracking-wider leading-none">
                ⏱️ UP NEXT ({radioStatus.timeUntilNext})
              </div>
              <div className="text-sm font-bold text-white truncate leading-none mt-0.5">
                {isLoadingData ? "Loading..." : nextDisplay.title}
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
  };
  
export default LiveRadioPlayer;