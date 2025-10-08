import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Zap, Home, RefreshCw, Wrench, AlertTriangle, Coffee, Clock } from "lucide-react";

export default function ServerErrorPage() {
  const [isRepairing, setIsRepairing] = useState(true);
  const [progress, setProgress] = useState(0);
  const [sparkCount, setSparkCount] = useState(0);

  useEffect(() => {
    // Simulate repair progress
    const progressTimer = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          setIsRepairing(false);
          clearInterval(progressTimer);
          return 100;
        }
        return prev + Math.random() * 3;
      });
    }, 200);

    // Generate sparks periodically
    const sparkTimer = setInterval(() => {
      setSparkCount(prev => prev + 1);
    }, 800);

    return () => {
      clearInterval(progressTimer);
      clearInterval(sparkTimer);
    };
  }, []);

  // Animated sparks
  const ElectricSparks = () => (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {Array.from({ length: sparkCount % 6 }, (_, i) => (
        <motion.div
          key={`${sparkCount}-${i}`}
          className="absolute w-1 h-1 bg-yellow-400 rounded-full"
          initial={{
            x: 150 + Math.random() * 100,
            y: 200 + Math.random() * 50,
            scale: 0,
            opacity: 1
          }}
          animate={{
            x: 150 + Math.random() * 100 + (Math.random() - 0.5) * 40,
            y: 200 + Math.random() * 50 + (Math.random() - 0.5) * 40,
            scale: [0, 1.5, 0],
            opacity: [1, 1, 0]
          }}
          transition={{
            duration: 0.6,
            ease: "easeOut"
          }}
        />
      ))}
    </div>
  );

  // Console output simulation
  const ConsoleOutput = () => {
    const [lines, setLines] = useState([
      "System diagnostic initiated...",
      "Checking server status...",
      "ERROR: Connection timeout",
    ]);

    useEffect(() => {
      const messages = [
        "Running system repairs...",
        "Restarting services...",
        "Optimizing performance...",
        "Almost ready...",
        "System restoration in progress..."
      ];

      const timer = setInterval(() => {
        if (lines.length < 8) {
          setLines(prev => [...prev, messages[Math.floor(Math.random() * messages.length)]]);
        }
      }, 1500);

      return () => clearInterval(timer);
    }, [lines.length]);

    return (
      <div className="bg-black rounded-lg p-4 font-mono text-sm text-green-400 h-32 overflow-hidden">
        <AnimatePresence>
          {lines.map((line, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3, delay: index * 0.1 }}
              className="mb-1"
            >
              <span className="text-gray-500">{'>'}</span> {line}
              {index === lines.length - 1 && (
                <motion.span
                  animate={{ opacity: [1, 0, 1] }}
                  transition={{ duration: 1, repeat: Infinity }}
                  className="ml-1"
                >
                  _
                </motion.span>
              )}
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black relative overflow-hidden">
      {/* Background Circuit Pattern */}
      <div className="absolute inset-0 opacity-10">
        <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
          <defs>
            <pattern id="circuit" x="0" y="0" width="20" height="20" patternUnits="userSpaceOnUse">
              <path d="M 0 10 L 10 10 L 10 0 L 20 0 M 10 10 L 10 20" stroke="currentColor" strokeWidth="0.5" fill="none"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#circuit)" />
        </svg>
      </div>

      {/* Electric Sparks */}
      <ElectricSparks />

      {/* Main Content */}
      <motion.section
        className="relative z-10 flex items-center justify-center min-h-screen px-4 sm:px-6 lg:px-8 py-16"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.0, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="max-w-4xl mx-auto text-center text-white">
          {/* Server/Repair Station */}
          <motion.div
            className="relative mb-12"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.0, ease: [0.16, 1, 0.3, 1] }}
          >
            {/* Server Tower */}
            <div className="relative mx-auto w-64 h-80 bg-gradient-to-b from-gray-700 to-gray-800 rounded-2xl shadow-2xl border-2 border-gray-600">
              {/* Server Lights */}
              <div className="absolute top-4 left-4 right-4 flex justify-between items-center">
                {[1, 2, 3, 4].map((i) => (
                  <motion.div
                    key={i}
                    className={`w-3 h-3 rounded-full ${i <= 2 ? 'bg-red-500' : 'bg-green-500'}`}
                    animate={{ opacity: [0.3, 1, 0.3] }}
                    transition={{ duration: 1.5, repeat: Infinity, delay: i * 0.2 }}
                  />
                ))}
              </div>

              {/* Console Screen */}
              <div className="absolute top-12 left-4 right-4 h-32 bg-black rounded border border-gray-500">
                <ConsoleOutput />
              </div>

              {/* Large 500 Display */}
              <motion.div
                className="absolute top-48 left-1/2 transform -translate-x-1/2 text-4xl font-black text-red-500"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ duration: 0.8, delay: 0.5, type: "spring", bounce: 0.4 }}
              >
                500
              </motion.div>

              {/* Progress Bar */}
              <div className="absolute bottom-8 left-4 right-4">
                <div className="mb-2 text-xs text-gray-400">System Repair Progress</div>
                <div className="w-full bg-gray-700 rounded-full h-2">
                  <motion.div
                    className="h-full bg-gradient-to-r from-isano-blue to-isano-gold rounded-full"
                    initial={{ width: "0%" }}
                    animate={{ width: `${progress}%` }}
                    transition={{ duration: 0.3 }}
                  />
                </div>
                <div className="mt-1 text-xs text-gray-400">{Math.round(progress)}% Complete</div>
              </div>

              {/* Repair Tools */}
              <motion.div
                className="absolute -right-8 top-1/2 transform -translate-y-1/2"
                animate={{ rotate: isRepairing ? [0, 5, -5, 0] : 0 }}
                transition={{ duration: 0.5, repeat: isRepairing ? Infinity : 0 }}
              >
                <Wrench size={32} className="text-gray-400" />
              </motion.div>
            </div>
          </motion.div>

          {/* Error Message */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="flex items-center justify-center gap-3 mb-4">
              <motion.div
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <AlertTriangle className="text-yellow-500" size={32} />
              </motion.div>
              <h1 className="text-4xl sm:text-5xl font-bold">
                Technical{" "}
                <span className="bg-gradient-to-r from-red-500 to-orange-500 bg-clip-text text-transparent">
                  Difficulties
                </span>
              </h1>
            </div>
            <p className="text-lg text-gray-300 mb-2 max-w-2xl mx-auto">
              Our servers are experiencing some hiccups. Our tech wizards are working their magic to get everything back online!
            </p>
            <motion.div 
              className="flex items-center justify-center gap-2 text-sm text-gray-400 mb-8"
              animate={{ opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <Clock size={16} />
              <span>Estimated fix time: {Math.max(5 - Math.floor(progress / 20), 1)} minutes</span>
            </motion.div>
          </motion.div>

          {/* Status Cards */}
          <motion.div
            className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-12 max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
          >
            {[
              { icon: Zap, label: "Server Status", status: "Repairing", color: "text-yellow-500" },
              { icon: Coffee, label: "Team Status", status: "Caffeinated", color: "text-green-500" },
              { icon: Wrench, label: "ETA", status: `${Math.max(5 - Math.floor(progress / 20), 1)} min`, color: "text-blue-500" }
            ].map((item, index) => (
              <motion.div
                key={item.label}
                className="bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-xl p-4"
                whileHover={{ scale: 1.05, y: -2 }}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.6 + index * 0.1 }}
              >
                <item.icon className={`${item.color} mx-auto mb-2`} size={24} />
                <div className="text-sm text-gray-400">{item.label}</div>
                <div className="font-semibold">{item.status}</div>
              </motion.div>
            ))}
          </motion.div>

          {/* Action Buttons */}
          <motion.div
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.7, ease: [0.16, 1, 0.3, 1] }}
          >
            <motion.a
              href="/"
              className="group inline-flex items-center gap-3 px-8 py-4 bg-isano-blue text-white rounded-2xl font-semibold shadow-lg hover:shadow-xl transition-all duration-300"
              whileHover={{ scale: 1.05, y: -3 }}
              whileTap={{ scale: 0.95 }}
            >
              <Home size={20} />
              Return to Base Station
              <motion.div
                className="w-0 group-hover:w-2 h-2 bg-white rounded-full transition-all duration-300"
              />
            </motion.a>
            
            <motion.button
              onClick={() => {
                setProgress(0);
                setIsRepairing(true);
                window.location.reload();
              }}
              className="group inline-flex items-center gap-3 px-8 py-4 bg-gray-700 text-gray-200 border-2 border-gray-600 rounded-2xl font-semibold hover:bg-gray-600 hover:border-gray-500 transition-all duration-300"
              whileHover={{ scale: 1.05, y: -3 }}
              whileTap={{ scale: 0.95 }}
            >
              <motion.div
                animate={{ rotate: isRepairing ? 360 : 0 }}
                transition={{ duration: 1, repeat: isRepairing ? Infinity : 0, ease: "linear" }}
              >
                <RefreshCw size={20} />
              </motion.div>
              Try Again
            </motion.button>
          </motion.div>
        </div>
      </motion.section>
    </div>
  );
}
