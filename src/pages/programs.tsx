import React, { useState, useEffect } from "react";
import { GetStaticProps } from "next";
import Link from "next/link";
import { Play, Loader2, AlertCircle, Radio } from "lucide-react";
import { motion } from "framer-motion";
import { programApi, Program } from "../utils/api";
import ProgramCard from "../components/ProgramCard";
import PageHero from "../components/PageHero";
import MotionWrapper from "../components/MotionWrapper";
import StaggerContainer, { StaggerItem } from "../components/StaggerContainer";

interface ProgramsPageProps {
  programs: Program[];
}

// Weekly Schedule Component
const WeeklySchedule: React.FC<{ programs: Program[] }> = ({ programs }) => {
  const [currentTime, setCurrentTime] = useState<Date>(new Date());
  const [currentDay, setCurrentDay] = useState<string>("");

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setCurrentTime(now);
      setCurrentDay(now.toLocaleDateString('en-US', { weekday: 'long' }));
    };

    updateTime();
    const interval = setInterval(updateTime, 60000); // Update every minute

    return () => clearInterval(interval);
  }, []);

  const daysOfWeek = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
  const timeSlots = [
    "12:00 AM", "1:00 AM", "2:00 AM", "3:00 AM", "4:00 AM", "5:00 AM",
    "6:00 AM", "7:00 AM", "8:00 AM", "9:00 AM", "10:00 AM", "11:00 AM",
    "12:00 PM", "1:00 PM", "2:00 PM", "3:00 PM", "4:00 PM", "5:00 PM",
    "6:00 PM", "7:00 PM", "8:00 PM", "9:00 PM", "10:00 PM", "11:00 PM"
  ];

  const getProgramForTimeSlot = (day: string, timeSlot: string) => {
    return programs.find(program => {
      if (!program.schedule?.days?.includes(day)) return false;
      
      const [startTime, endTime] = program.schedule.time.split(' - ');
      const timeSlotMinutes = convertTimeToMinutes(timeSlot);
      const startMinutes = convertTimeToMinutes(startTime);
      const endMinutes = convertTimeToMinutes(endTime);
      
      return timeSlotMinutes >= startMinutes && timeSlotMinutes < endMinutes;
    });
  };

  const convertTimeToMinutes = (time: string) => {
    const [timePart, period] = time.split(' ');
    const [hours, minutes] = timePart.split(':').map(Number);
    let adjustedHours = hours;
    
    if (period === 'PM' && hours !== 12) adjustedHours += 12;
    if (period === 'AM' && hours === 12) adjustedHours = 0;
    
    return adjustedHours * 60 + minutes;
  };

  const isCurrentTimeSlot = (day: string, timeSlot: string) => {
    return day === currentDay && 
           currentTime.toLocaleTimeString('en-US', { 
             hour: 'numeric', 
             minute: '2-digit',
             hour12: true 
           }) === timeSlot;
  };

  const getLiveContent = (timeSlot: string, day: string) => {
    // First check if there's actually a program scheduled for this time
    const program = getProgramForTimeSlot(day, timeSlot);
    if (program) {
      return program.title;
    }
    
    // If no program, fall back to generic content based on time
    const hour = parseInt(timeSlot.split(':')[0]);
    
    // Early morning (12 AM - 5 AM)
    if (hour >= 0 && hour <= 5) {
      if (hour === 0) return "Midnight Grooves";
      if (hour === 1) return "Late Night Jazz";
      if (hour === 2) return "Deep House Vibes";
      if (hour === 3) return "Ambient Sounds";
      if (hour === 4) return "Chill Beats";
      if (hour === 5) return "Sunrise Mix";
    }
    
    // Morning (6 AM - 11 AM)
    if (hour >= 6 && hour <= 11) {
      if (hour === 6) return "Wake Up Mix";
      if (hour === 7) return "Morning Energy";
      if (hour === 8) return "Drive Time Hits";
      if (hour === 9) return "Workout Beats";
      if (hour === 10) return "Mid-Morning Vibes";
      if (hour === 11) return "Pre-Lunch Mix";
    }
    
    // Afternoon (12 PM - 5 PM)
    if (hour >= 12 && hour <= 17) {
      if (hour === 12) return "Lunch Break Hits";
      if (hour === 13) return "Afternoon Chill";
      if (hour === 14) return "Work Mode Mix";
      if (hour === 15) return "Tea Time Vibes";
      if (hour === 16) return "Late Afternoon";
      if (hour === 17) return "Rush Hour Mix";
    }
    
    // Evening (6 PM - 11 PM)
    if (hour >= 18 && hour <= 23) {
      if (hour === 18) return "Evening Wind Down";
      if (hour === 19) return "Dinner Music";
      if (hour === 20) return "Night Vibes";
      if (hour === 21) return "Late Evening Mix";
      if (hour === 22) return "Night Cap";
      if (hour === 23) return "Late Night Grooves";
    }
    
    return "Live Radio";
  };

  // Get current live program based on schedule
  const getCurrentLiveProgram = () => {
    const now = new Date();
    const currentDay = now.toLocaleDateString('en-US', { weekday: 'long' });
    const currentTime = now.toLocaleTimeString('en-US', { 
      hour: 'numeric', 
      minute: '2-digit',
      hour12: true 
    });
    
    return programs.find(program => {
      if (!program.schedule?.days?.includes(currentDay)) return false;
      
      const [startTime, endTime] = program.schedule.time.split(' - ');
      const currentMinutes = convertTimeToMinutes(currentTime);
      const startMinutes = convertTimeToMinutes(startTime);
      const endMinutes = convertTimeToMinutes(endTime);
      
      return currentMinutes >= startMinutes && currentMinutes < endMinutes;
    });
  };

  const currentLiveProgram = getCurrentLiveProgram();

  return (
    <MotionWrapper direction="up" duration={1.6} viewport={{ once: false, margin: "-50px" }}>
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <motion.h2 
              className="text-4xl md:text-5xl font-bold text-gray-900 mb-6"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.0, delay: 0.2 }}
            >
              Weekly <span className="text-urban-gold">Schedule</span>
            </motion.h2>
            <motion.p 
              className="text-xl text-gray-600 max-w-3xl mx-auto mb-8"
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.0, delay: 0.4 }}
            >
              24/7 programming across all days of the week. Never miss your favorite shows!
            </motion.p>

            {/* Live Player Indicator */}
            {currentLiveProgram && (
              <motion.div
                className="inline-flex items-center bg-urban-gold text-white px-6 py-3 rounded-full shadow-lg mb-6"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.6 }}
              >
                <Radio className="w-5 h-5 mr-2 animate-pulse" />
                <span className="font-semibold">NOW PLAYING:</span>
                <span className="ml-2 font-medium">{currentLiveProgram.title}</span>
                {currentLiveProgram.presenters?.[0]?.fullName && (
                  <span className="ml-2 text-sm opacity-90">
                    with {currentLiveProgram.presenters[0].fullName}
                  </span>
                )}
              </motion.div>
            )}
          </div>

                    {/* Schedule Grid - Responsive Design */}
          <div className="max-w-6xl mx-auto space-y-4">
            {/* Mobile/Tablet View - Stacked by Day */}
            <div className="block lg:hidden">
              {daysOfWeek.map((day, dayIndex) => (
                <motion.div
                  key={day}
                  className="mb-6"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: false, margin: "-50px" }}
                  transition={{ duration: 0.6, delay: 0.1 * dayIndex }}
                >
                  {/* Day Header */}
                  <motion.div 
                    className={`text-center font-bold text-lg py-3 px-4 rounded-lg mb-3 ${
                      day === currentDay 
                        ? 'bg-urban-gold text-white' 
                        : 'bg-gray-100 text-gray-700'
                    }`}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: false, margin: "-50px" }}
                    transition={{ duration: 0.4, delay: 0.1 * dayIndex }}
                  >
                    {day}
                  </motion.div>

                  {/* Time Slots for this Day */}
                  <div className="space-y-2">
                    {timeSlots.map((timeSlot, timeIndex) => {
                      const program = getProgramForTimeSlot(day, timeSlot);
                      const isCurrent = isCurrentTimeSlot(day, timeSlot);
                      
                      return (
                        <motion.div
                          key={`${day}-${timeSlot}`}
                          className={`flex items-center p-3 rounded-lg border transition-all duration-200 ${
                            isCurrent 
                              ? 'bg-urban-gold text-white border-urban-gold shadow-lg' 
                              : program 
                                ? 'bg-blue-50 border-blue-200 hover:bg-blue-100' 
                                : 'bg-gray-50 border-gray-200'
                          }`}
                          initial={{ opacity: 0, x: -30 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: false, margin: "-50px" }}
                          transition={{ duration: 0.5, delay: 0.02 * timeIndex }}
                          whileHover={{ 
                            scale: isCurrent ? 1.02 : 1.01,
                            x: 5 
                          }}
                        >
                          {/* Time */}
                          <div className={`w-20 text-sm font-medium ${
                            isCurrent ? 'text-white' : 'text-gray-600'
                          }`}>
                            {timeSlot}
                          </div>

                          {/* Content */}
                          <div className="flex-1 ml-3">
                            {program ? (
                              <div>
                                <div className={`font-semibold ${
                                  isCurrent ? 'text-white' : 'text-blue-800'
                                }`}>
                                  {program.title}
                                </div>
                                <div className={`text-sm ${
                                  isCurrent ? 'text-blue-100' : 'text-blue-600'
                                }`}>
                                  {program.presenters?.[0]?.fullName || 'TBA'}
                                </div>
                                {isCurrent && (
                                  <motion.div 
                                    className="flex items-center mt-1"
                                    initial={{ opacity: 0 }}
                                    whileInView={{ opacity: 1 }}
                                    viewport={{ once: false, margin: "-50px" }}
                                    transition={{ duration: 0.3, delay: 0.1 }}
                                  >
                                    <Radio className="w-3 h-3 mr-1 animate-pulse" />
                                    <span className="text-xs">LIVE</span>
                                  </motion.div>
                                )}
                              </div>
                            ) : (
                              <div className={`text-sm ${
                                isCurrent ? 'text-white' : 'text-gray-500'
                              }`}>
                                {isCurrent ? (
                                  <motion.div 
                                    className="flex items-center"
                                    initial={{ opacity: 0 }}
                                    whileInView={{ opacity: 1 }}
                                    viewport={{ once: false, margin: "-50px" }}
                                    transition={{ duration: 0.3, delay: 0.1 }}
                                  >
                                    <Radio className="w-3 h-3 mr-1 animate-pulse" />
                                    <span>LIVE</span>
                                  </motion.div>
                                ) : (
                                  getLiveContent(timeSlot, day)
                                )}
                              </div>
                            )}
                          </div>
                        </motion.div>
                      );
                    })}
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Desktop View - Grid Layout */}
            <div className="hidden lg:block">
              <div className="grid grid-cols-8 gap-2">
                {/* Header Row */}
                <div className="w-24"></div> {/* Time column header */}
                {daysOfWeek.map((day, index) => (
                  <motion.div
                    key={day}
                    className={`text-center font-bold text-lg py-3 px-2 rounded-lg ${
                      day === currentDay 
                        ? 'bg-urban-gold text-white' 
                        : 'bg-gray-100 text-gray-700'
                    }`}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: false, margin: "-50px" }}
                    transition={{ duration: 0.6, delay: 0.1 * index }}
                  >
                    {day.slice(0, 3)}
                  </motion.div>
                ))}
              </div>

              {/* Time Slots */}
              {timeSlots.map((timeSlot, timeIndex) => (
                <motion.div
                  key={timeSlot}
                  className="grid grid-cols-8 gap-2 mb-2"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: false, margin: "-50px" }}
                  transition={{ duration: 0.5, delay: 0.02 * timeIndex }}
                >
                  {/* Time Column */}
                  <div className={`w-24 text-sm font-medium text-gray-600 py-2 px-1 text-right pr-3 ${
                    isCurrentTimeSlot(currentDay, timeSlot) ? 'text-urban-gold font-bold' : ''
                  }`}>
                    {timeSlot}
                  </div>

                  {/* Day Columns */}
                  {daysOfWeek.map((day, dayIndex) => {
                    const program = getProgramForTimeSlot(day, timeSlot);
                    const isCurrent = isCurrentTimeSlot(day, timeSlot);
                    
                    return (
                      <motion.div
                        key={`${day}-${timeSlot}`}
                        className={`min-h-[60px] p-2 rounded-lg border transition-all duration-200 ${
                          isCurrent 
                            ? 'bg-urban-gold text-white border-urban-gold shadow-lg scale-105' 
                            : program 
                              ? 'bg-blue-50 border-blue-200 hover:bg-blue-100' 
                              : 'bg-gray-50 border-gray-200'
                        }`}
                        whileHover={{ 
                          scale: isCurrent ? 1.02 : 1.01,
                          y: -2 
                        }}
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: false, margin: "-50px" }}
                        transition={{ duration: 0.3, delay: 0.01 * (timeIndex + dayIndex) }}
                      >
                        {program ? (
                          <div className="text-xs">
                            <div className={`font-semibold mb-1 ${
                              isCurrent ? 'text-white' : 'text-blue-800'
                            }`}>
                              {program.title}
                            </div>
                            <div className={`text-xs ${
                              isCurrent ? 'text-blue-100' : 'text-blue-600'
                            }`}>
                              {program.presenters?.[0]?.fullName || 'TBA'}
                            </div>
                            {isCurrent && (
                              <div className="flex items-center mt-1">
                                <Radio className="w-3 h-3 mr-1 animate-pulse" />
                                <span className="text-xs">LIVE</span>
                              </div>
                            )}
                          </div>
                        ) : (
                          <div className={`text-xs text-center ${
                            isCurrent ? 'text-white' : 'text-gray-500'
                          }`}>
                            {isCurrent ? (
                              <div className="flex items-center justify-center">
                                <Radio className="w-3 h-3 mr-1 animate-pulse" />
                                <span>LIVE</span>
                              </div>
                            ) : (
                              getLiveContent(timeSlot, day)
                            )}
                          </div>
                        )}
                      </motion.div>
                    );
                  })}
                </motion.div>
              ))}
            </div>
          </div>

          {/* Legend */}
          <motion.div 
            className="mt-12 text-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, margin: "-50px" }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            <div className="inline-flex items-center space-x-8 text-sm text-gray-600">
              <div className="flex items-center">
                <div className="w-4 h-4 bg-blue-50 border-2 border-blue-200 rounded mr-2"></div>
                <span>Scheduled Program</span>
              </div>
              <div className="flex items-center">
                <div className="w-4 h-4 bg-urban-gold rounded mr-2"></div>
                <span>Current Time</span>
              </div>
              <div className="flex items-center">
                <div className="w-4 h-4 bg-gray-50 border-2 border-gray-200 rounded mr-2"></div>
                <span>Live Radio</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </MotionWrapper>
  );
};

export default function Shows({ programs: initialPrograms }: ProgramsPageProps) {
  const [programs, setPrograms] = useState<Program[]>(initialPrograms);
  const [currentLiveProgram, setCurrentLiveProgram] = useState<Program | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchPrograms = async () => {
      try {
        setLoading(true);
        setError(null);
        const response = await programApi.getShowPrograms();
        if (response.success) {
          setPrograms(response.data);
        } else {
          setError(response.message || 'Failed to fetch programs');
        }
      } catch (err) {
        console.error('Error fetching programs:', err);
        setError('Failed to load programs. Please try again later.');
      } finally {
        setLoading(false);
      }
    };

    fetchPrograms();
  }, []);

  useEffect(() => {
    const checkLiveStatus = async () => {
      try {
        const response = await programApi.getCurrentProgram();
        if (response.success && response.data) {
          setCurrentLiveProgram(response.data);
        }
      } catch (err) {
        console.error('Error checking live status:', err);
      }
    };

    checkLiveStatus();
    const interval = setInterval(checkLiveStatus, 60000); // Check every minute

    return () => clearInterval(interval);
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="w-12 h-12 animate-spin text-urban-gold mx-auto mb-4" />
          <p className="text-gray-600">Loading programs...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center max-w-md mx-auto px-4">
          <AlertCircle className="w-16 h-16 text-red-500 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Oops!</h2>
          <p className="text-gray-600 mb-4">{error}</p>
          <button 
            onClick={() => window.location.reload()} 
            className="bg-urban-gold text-white px-6 py-2 rounded-lg hover:bg-urban-gold/90 transition-colors"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }
  
  return (
    <>
      {/* Hero Section */}
      <PageHero
        title={
          <>
            Our Radio{" "}
            <span className="text-urban-gold">Shows</span>
          </>
        }
        description="Discover our diverse lineup of shows featuring music, news, entertainment, and community content. From morning drive to late night grooves, we have something for everyone."
      />

      {/* Shows grid */}
      <MotionWrapper direction="up" duration={1.5} viewport={{ once: false, margin: "-50px" }}>
        <section className="py-20 bg-gray-50">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            {programs.length > 0 ? (
            <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8" staggerDelay={0.2} viewport={{ once: false, margin: "-50px" }}>
                {programs.map((program) => (
                  <StaggerItem key={program._id} direction="up">
                    <ProgramCard
                      program={program}
                      currentLiveProgram={currentLiveProgram}
                      variant="showcase"
                    />
                  </StaggerItem>
                ))}
            </StaggerContainer>
            ) : (
              <div className="text-center py-16">
                <p className="text-gray-600 text-lg">No programs available at the moment.</p>
              </div>
            )}
          </div>
        </section>
      </MotionWrapper>

      {/* Weekly Schedule Component */}
      <WeeklySchedule programs={programs} />

      {/* CTA Section */}
      <MotionWrapper direction="up" duration={1.4} viewport={{ once: false, margin: "-50px" }}>
        <section className="py-20 bg-gradient-to-r from-urban-blue to-urban-blue-dark text-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <motion.h2 
              className="text-3xl md:text-4xl font-bold mb-6"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.0, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            >
              Ready to Listen?
            </motion.h2>
            <motion.p 
              className="text-xl text-blue-100 mb-8 max-w-3xl mx-auto"
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.0, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
            >
              Tune in to Isano Radio and discover your new favorite shows. 
              From morning drive to late night grooves, we&apos;re here 24/7.
            </motion.p>
            <motion.div 
              className="flex flex-col sm:flex-row gap-4 justify-center"
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.0, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
            >
              <motion.button 
                className="btn-secondary text-lg px-8 py-4"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                transition={{ duration: 0.2 }}
              >
                <Play className="inline mr-2" size={20} />
                Listen Live Now
              </motion.button>
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                transition={{ duration: 0.2 }}
              >
                <Link
                  href="/team"
                  className="btn-outline text-lg px-8 py-4 border-white text-white hover:bg-white hover:text-urban-blue"
                >
                  Meet Our Team
                </Link>
              </motion.div>
            </motion.div>
          </div>
        </section>
      </MotionWrapper>
    </>
  );
}

export const getStaticProps: GetStaticProps<ProgramsPageProps> = async () => {
  try {
    // Fetch programs data at build time
    const response = await programApi.getShowPrograms();
    
    if (!response.success) {
      console.error('Failed to fetch programs data for static props');
      return {
        notFound: true
      };
    }

    return {
      props: {
        programs: response.data
      }
      // No revalidate - will only update when manually triggered from admin
    };
  } catch (error) {
    console.error('Error in getStaticProps:', error);
    return {
      notFound: true
    };
  }
};
