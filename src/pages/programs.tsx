import { useState, useEffect } from "react";
import { GetStaticProps } from "next";
import { motion } from "framer-motion";
import Link from "next/link";
import { Play, Mic } from "lucide-react";
import { Program } from "../utils/api";
import { sortProgramsByDisplayOrder } from "../utils/programUtils";
import PageHero from "../components/PageHero";
import MotionWrapper from "../components/MotionWrapper";
import StaggerContainer from "../components/StaggerContainer";
import ProgramCard from "../components/ProgramCard";

interface ProgramsPageProps {
  programs: Program[];
}

// Simple Schedule Component
const WeeklySchedule: React.FC<{ programs: Program[] }> = ({ programs }) => {
  useEffect(() => {
    // This effect can be used for any time-based updates if needed
    const updateTime = () => {
      // Currently not using currentDay, but keeping the structure for future use
    };

    updateTime();
    const interval = setInterval(updateTime, 60000);
    return () => clearInterval(interval);
  }, []);

  // Get current live program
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

  const convertTimeToMinutes = (time: string) => {
    const [timePart, period] = time.split(' ');
    const [hours, minutes] = timePart.split(':').map(Number);
    let adjustedHours = hours;
    
    if (period === 'PM' && hours !== 12) adjustedHours += 12;
    if (period === 'AM' && hours === 12) adjustedHours = 0;
    
    return adjustedHours * 60 + minutes;
  };

  const currentLiveProgram = getCurrentLiveProgram();

  return (
    <MotionWrapper direction="up" duration={1.6} viewport={{ once: false, margin: "-50px" }}>
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <motion.h2 
              className="text-3xl md:text-4xl font-bold text-gray-900 mb-4"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.0, delay: 0.2 }}
            >
              Weekly <span className="text-isano-gold">Schedule</span>
            </motion.h2>
            <motion.p 
              className="text-lg text-gray-600 max-w-2xl mx-auto mb-8"
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.0, delay: 0.4 }}
            >
              Our programs run Monday through Friday. Never miss your favorite shows!
            </motion.p>

            {/* Live Player Indicator */}
            {currentLiveProgram && (
              <motion.div
                className="inline-flex items-center bg-isano-gold text-white px-6 py-3 rounded-full shadow-lg mb-6"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 0.6 }}
              >
                <div className="w-3 h-3 bg-red-500 rounded-full mr-3 animate-pulse"></div>
                <span className="font-semibold">LIVE NOW: {currentLiveProgram.title}</span>
              </motion.div>
            )}
          </div>

          {/* Simple Schedule Table */}
          <div className="bg-white rounded-lg shadow-sm overflow-hidden">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Program</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Time</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Days</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Presenters</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {programs.map((program, index) => (
                  <motion.tr
                    key={program._id}
                    className={`hover:bg-gray-50 ${
                      currentLiveProgram?._id === program._id ? 'bg-isano-gold/5' : ''
                    }`}
                    initial={{ opacity: 0, x: -30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: 0.1 * index }}
                  >
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-medium text-gray-900">{program.title}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">{program.schedule.time}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">{program.schedule.days.join(', ')}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">
                        {program.presenters && program.presenters.length > 0 
                          ? program.presenters.map(p => p.fullName || `${p.firstName} ${p.lastName}`).join(', ')
                          : '—'
                        }
                          </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      {currentLiveProgram?._id === program._id ? (
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800">
                          <div className="w-1.5 h-1.5 bg-red-500 rounded-full mr-1.5 animate-pulse"></div>
                          LIVE
                        </span>
                      ) : (
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
                          {program.isLive ? 'Live Show' : 'Recorded'}
                        </span>
                      )}
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </MotionWrapper>
  );
};

export default function Shows({ programs: initialPrograms }: ProgramsPageProps) {
  
  const [programs, setPrograms] = useState<Program[]>(initialPrograms);
  const [currentLiveProgram, setCurrentLiveProgram] = useState<Program | null>(null);

  // Use the sorted programs from props instead of fetching
  useEffect(() => {
    setPrograms(initialPrograms);
  }, [initialPrograms]);

  // Get current live program
  useEffect(() => {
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

    const convertTimeToMinutes = (time: string) => {
      const [timePart, period] = time.split(' ');
      const [hours, minutes] = timePart.split(':').map(Number);
      let adjustedHours = hours;
      
      if (period === 'PM' && hours !== 12) adjustedHours += 12;
      if (period === 'AM' && hours === 12) adjustedHours = 0;
      
      return adjustedHours * 60 + minutes;
    };

    const liveProgram = getCurrentLiveProgram();
    setCurrentLiveProgram(liveProgram || null);
  }, [programs]);

  
  return (
    <>
      {/* Hero Section */}
      <PageHero
        title={
          <>
            Our Radio{" "}
            <span className="text-isano-gold">Shows</span>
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
              {programs.map((program, index) => (
                    <ProgramCard
                  key={program._id}
                      program={program}
                      currentLiveProgram={currentLiveProgram}
                      variant="showcase"
                  animationDelay={index * 0.1}
                  useViewportAnimation={true}
                    />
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
        <section className="py-20 bg-gradient-to-r from-isano-blue to-isano-blue-dark text-white">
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
              className="text-xl mb-8 max-w-2xl mx-auto"
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.0, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
            >
              Tune in to Urban Radio and experience the best in music, news, and entertainment. Available 24/7 on all your favorite platforms.
            </motion.p>
            <motion.div 
              className="flex flex-col sm:flex-row gap-4 justify-center"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.0, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
            >
              <button className="bg-isano-gold text-white px-8 py-4 rounded-lg hover:bg-isano-gold/90 transition-colors flex items-center justify-center">
                <Play className="w-5 h-5 mr-2" />
                Listen Live Now
              </button>
                <Link
                  href="/team"
                className="border-2 border-white text-white px-8 py-4 rounded-lg hover:bg-white hover:text-isano-blue transition-colors flex items-center justify-center"
                >
                <Mic className="w-5 h-5 mr-2" />
                  Meet Our Team
                </Link>
            </motion.div>
          </div>
        </section>
      </MotionWrapper>
    </>
  );
}

export const getStaticProps: GetStaticProps = async () => {
  try {
    // Use the programApi utility instead of direct fetch
    const { programApi } = await import('../utils/api');
    const response = await programApi.getAllPrograms();
    
    if (!response.success || !Array.isArray(response.data)) {
      throw new Error('Invalid response format');
    }
    
    // Sort programs by displayOrder
    const sortedPrograms = sortProgramsByDisplayOrder(response.data);

    return {
      props: {
        programs: sortedPrograms
      }
    };
  } catch (error) {
    console.error('Error fetching programs:', error);
    
    return {
      props: {
        programs: []
      }
    };
  }
};
