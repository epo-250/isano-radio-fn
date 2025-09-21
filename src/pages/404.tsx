import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Radio, Home, Search, MessageCircle, Volume2, VolumeX, Waves } from "lucide-react";

export default function NotFoundPage() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  // Animated radio waves
  const RadioWaves = () => (
    <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
      {[1, 2, 3, 4].map((i) => (
        <motion.div
          key={i}
          className="absolute border-2 border-urban-blue/20 rounded-full"
          initial={{ scale: 0, opacity: 1 }}
          animate={{ 
            scale: [0, 2, 3, 4],
            opacity: [1, 0.6, 0.3, 0]
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            delay: i * 0.7,
            ease: "easeOut"
          }}
          style={{
            width: "200px",
            height: "200px",
          }}
        />
      ))}
    </div>
  );

  // Floating musical notes
  const FloatingNotes = () => {
    const [windowSize, setWindowSize] = useState({ width: 1200, height: 800 });

    useEffect(() => {
      if (typeof window !== 'undefined') {
        setWindowSize({ width: window.innerWidth, height: window.innerHeight });
        
        const handleResize = () => {
          setWindowSize({ width: window.innerWidth, height: window.innerHeight });
        };
        
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
      }
    }, []);

    return (
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {['♪', '♫', '♩', '♬'].map((note, i) => (
          <motion.div
            key={i}
            className="absolute text-urban-blue/20 text-2xl font-bold"
            initial={{ 
              x: Math.random() * windowSize.width,
              y: windowSize.height + 50,
              rotate: 0
            }}
            animate={{ 
              y: -50,
              rotate: 360,
              x: Math.random() * windowSize.width
            }}
            transition={{
              duration: 8 + Math.random() * 4,
              repeat: Infinity,
              ease: "linear",
              delay: i * 2
            }}
          >
            {note}
          </motion.div>
        ))}
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-white relative overflow-hidden">
      {/* Background Effects */}
      <FloatingNotes />
      
      {/* Main Content */}
      <motion.section
        className="relative z-10 flex items-center justify-center min-h-screen px-4 sm:px-6 lg:px-8 py-16"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.0, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="max-w-4xl mx-auto text-center">
          {/* Radio Device Mockup */}
          <motion.div
            className="relative mb-12"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.0, ease: [0.16, 1, 0.3, 1] }}
          >
            {/* Radio Container */}
            <div className="relative mx-auto w-80 h-48 bg-gradient-to-br from-gray-800 to-gray-900 rounded-3xl shadow-2xl border-4 border-gray-700">
              {/* Radio Waves Effect */}
              <RadioWaves />
              
              {/* Screen */}
              <div className="absolute top-6 left-6 right-6 h-16 bg-black rounded-lg border-2 border-gray-600 flex items-center justify-center">
                <motion.div
                  className="text-urban-gold text-sm font-mono"
                  animate={{ opacity: [1, 0.5, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  ERROR 404 - SIGNAL LOST
                </motion.div>
              </div>
              
              {/* 404 Display */}
              <motion.div
                className="absolute top-28 left-1/2 transform -translate-x-1/2 text-6xl font-black text-urban-gold"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ duration: 0.8, delay: 0.5, type: "spring", bounce: 0.4 }}
              >
                404
              </motion.div>
              
              {/* Controls */}
              <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex items-center gap-4">
                <motion.button
                  className="w-8 h-8 bg-urban-blue rounded-full flex items-center justify-center"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => setIsPlaying(!isPlaying)}
                >
                  {isPlaying ? <VolumeX size={16} className="text-white" /> : <Volume2 size={16} className="text-white" />}
                </motion.button>
                <div className="w-16 h-2 bg-gray-600 rounded-full">
                  <motion.div 
                    className="h-full bg-urban-gold rounded-full"
                    initial={{ width: "30%" }}
                    animate={{ width: isPlaying ? "70%" : "30%" }}
                    transition={{ duration: 0.3 }}
                  />
                </div>
              </div>
              
              {/* Antenna */}
              <div className="absolute -top-8 right-8 w-1 h-12 bg-gray-600 rounded-full">
                <motion.div
                  className="absolute -top-2 -left-1 w-3 h-3 bg-urban-gold rounded-full"
                  animate={{ opacity: [1, 0.3, 1] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                />
              </div>
            </div>
          </motion.div>

          {/* Error Message */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          >
            <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
              Lost in the{" "}
              <span className="bg-gradient-to-r from-urban-blue to-urban-gold bg-clip-text text-transparent">
                Airwaves
              </span>
            </h1>
            <p className="text-lg text-gray-600 mb-2 max-w-2xl mx-auto">
              Looks like this frequency isn&apos;t broadcasting anymore. Let&apos;s tune you back to something good!
            </p>
            <motion.p 
              className="text-sm text-gray-500 mb-8"
              animate={{ opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              Current Time: {currentTime.toLocaleTimeString()}
            </motion.p>
          </motion.div>

          {/* Action Buttons */}
          <motion.div
            className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
          >
            <motion.a
              href="/"
              className="group inline-flex items-center gap-3 px-8 py-4 bg-urban-blue text-white rounded-2xl font-semibold shadow-lg hover:shadow-xl transition-all duration-300"
              whileHover={{ scale: 1.05, y: -3 }}
              whileTap={{ scale: 0.95 }}
            >
              <Home size={20} />
              Tune to Home Station
              <motion.div
                className="w-0 group-hover:w-2 h-2 bg-white rounded-full transition-all duration-300"
              />
            </motion.a>
            
            <motion.a
              href="/programs"
              className="group inline-flex items-center gap-3 px-8 py-4 bg-white text-urban-blue border-2 border-urban-blue rounded-2xl font-semibold hover:bg-urban-blue hover:text-white transition-all duration-300"
              whileHover={{ scale: 1.05, y: -3 }}
              whileTap={{ scale: 0.95 }}
            >
              <Radio size={20} />
              Browse Programs
            </motion.a>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            className="grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.7, ease: [0.16, 1, 0.3, 1] }}
          >
            {[
              { icon: Search, label: "Search", href: "/" },
              { icon: Waves, label: "Live Stream", href: "/" },
              { icon: MessageCircle, label: "Contact", href: "/contact" },
              { icon: Home, label: "Homepage", href: "/" }
            ].map((item, index) => (
              <motion.a
                key={item.label}
                href={item.href}
                className="flex flex-col items-center gap-2 p-4 rounded-xl bg-white/50 backdrop-blur-sm border border-white/20 hover:bg-white/80 transition-all duration-300"
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.8 + index * 0.1 }}
              >
                <item.icon size={24} className="text-urban-blue" />
                <span className="text-sm font-medium text-gray-700">{item.label}</span>
              </motion.a>
            ))}
          </motion.div>
        </div>
      </motion.section>
    </div>
  );
}
