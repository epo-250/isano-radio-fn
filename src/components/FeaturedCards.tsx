import React, { useEffect, useRef } from "react";
import Link from "next/link";
import {
  Youtube,
  Megaphone,
  Newspaper,
  Play,
  ArrowUpRight,
} from "lucide-react";
import lottie, { AnimationItem } from "lottie-web";
import MotionWrapper from "./MotionWrapper";
import StaggerContainer, { StaggerItem } from "./StaggerContainer";

type Card = {
  title: string;
  subtitle: string;
  description: string;
  buttonLabel: string;
  buttonHref: string;
  icon?: React.ComponentType<{ size?: number; className?: string }>;
  bgPattern: string;
  animationId: string;
  isExternal?: boolean;
};

const cards: Card[] = [
  {
    title: "News Hub",
    subtitle: "Stay Informed",
    description:
      "Breaking news, exclusive interviews, and deep-dive stories from Rwanda's cultural landscape",
    buttonLabel: "Explore News",
    buttonHref: "/news",
    icon: Newspaper,
    bgPattern: "bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900",
    animationId: "lottie-news",
  },
  {
    title: "Live Studio",
    subtitle: "Watch Now",
    description:
      "Experience Isano Radio live from our Gisenyi studio with interactive shows and community engagement",
    buttonLabel: "Join Live",
    buttonHref: "https://www.youtube.com/@isanoradio92.0fm",
    icon: Youtube,
    bgPattern: "bg-gradient-to-br from-red-600 via-red-700 to-red-800",
    animationId: "lottie-live",
    isExternal: true,
  },
  {
    title: "Brand Amplifier",
    subtitle: "Advertise",
    description:
      "Reach Rwanda's most engaged audience with strategic radio campaigns that drive real results",
    buttonLabel: "Start Campaign",
    buttonHref: "/advertise",
    icon: Megaphone,
    bgPattern: "bg-gradient-to-br from-amber-600 via-amber-700 to-amber-800",
    animationId: "lottie-ads",
  },
];

const FeaturedCards: React.FC = () => {
  const refs = useRef<Record<string, HTMLDivElement | null>>({});

  useEffect(() => {
    const animations: AnimationItem[] = [];
    const sources: Record<string, string> = {
      "lottie-news": "/lottie/news.json",
      "lottie-live": "/lottie/live.json",
      "lottie-ads": "/lottie/ads.json",
    };

    const timer = setTimeout(() => {
      Object.entries(sources).forEach(([id, path]) => {
        const container = refs.current[id];
        if (!container) {
          return;
        }

        try {
          const anim = lottie.loadAnimation({
            container,
            renderer: "svg",
            loop: true,
            autoplay: true,
            path,
            rendererSettings: {
              preserveAspectRatio: "xMidYMid meet",
            },
          });
          animations.push(anim);
        } catch (error) {
          console.error(`Failed to load lottie animation for ${id}:`, error);
        }
      });
    }, 100);

    return () => {
      clearTimeout(timer);
      animations.forEach((a) => {
        try {
          a.destroy();
        } catch {}
      });
    };
  }, []);

  return (
    <MotionWrapper
      direction="up"
      duration={0.7}
      viewport={{ once: false, margin: "-100px" }}
    >
      <section className="py-20 sm:py-24 bg-black relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-5">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.1'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
            }}
          />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-20">
            <div className="inline-block mb-4">
              <span className="text-sm font-medium text-gray-400 tracking-wider uppercase">
                Platform
              </span>
            </div>
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6">
              Your Gateway to
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">
                Isano Culture
              </span>
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
              Three powerful ways to connect, engage, and grow with
              Rwanda&apos;s most influential radio platform
            </p>
          </div>

          <StaggerContainer
            className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12"
            staggerDelay={0.15}
          >
            {cards.map(
              (
                {
                  title,
                  subtitle,
                  description,
                  buttonHref,
                  buttonLabel,
                  icon: Icon,
                  bgPattern,
                  animationId,
                  isExternal,
                },
                idx
              ) => (
                <StaggerItem key={idx} direction="up">
                  <div className="group relative">
                    {/* Main Card */}
                    <div
                      className={`relative ${bgPattern} rounded-3xl p-8 lg:p-10 transition-all duration-700 group-hover:scale-105 group-hover:shadow-2xl group-hover:shadow-black/50 overflow-hidden`}
                    >
                      {/* Animated Background */}
                      <div className="absolute inset-0 opacity-20 group-hover:opacity-30 transition-opacity duration-700">
                        <div
                          id={animationId}
                          ref={(el) => {
                            if (el && !refs.current[animationId]) {
                              refs.current[animationId] = el;
                            }
                          }}
                          className="w-full h-full scale-150"
                        />
                      </div>

                      {/* Content */}
                      <div className="relative z-10">
                        {/* Header */}
                        <div className="flex items-start justify-between mb-8">
                          <div>
                            <div className="inline-block px-3 py-1 bg-white/10 backdrop-blur-sm rounded-full mb-4">
                              <span className="text-xs font-medium text-white/80 tracking-wider uppercase">
                                {subtitle}
                              </span>
                            </div>
                            <h3 className="text-2xl lg:text-3xl font-bold text-white mb-2">
                              {title}
                            </h3>
                          </div>
                          {Icon && (
                            <div className="p-3 bg-white/10 backdrop-blur-sm rounded-2xl group-hover:bg-white/20 transition-colors duration-300">
                              <Icon size={24} className="text-white" />
                            </div>
                          )}
                        </div>

                        {/* Description */}
                        <p className="text-gray-200 leading-relaxed mb-8 text-lg">
                          {description}
                        </p>

                        {/* Button */}
                        <Link
                          href={buttonHref}
                          target={isExternal ? "_blank" : undefined}
                          rel={isExternal ? "noopener noreferrer" : undefined}
                          className="group/btn inline-flex items-center gap-3 bg-white/10 backdrop-blur-sm hover:bg-white/20 border border-white/20 hover:border-white/30 text-white px-6 py-3 rounded-2xl font-semibold transition-all duration-300 hover:shadow-lg hover:shadow-white/10"
                        >
                          <span>{buttonLabel}</span>
                          {isExternal ? (
                            <ArrowUpRight
                              size={16}
                              className="transition-transform duration-300 group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1"
                            />
                          ) : (
                            <Play
                              size={16}
                              className="transition-transform duration-300 group-hover/btn:translate-x-1"
                            />
                          )}
                        </Link>
                      </div>

                      {/* Glow Effect */}
                      <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-transparent via-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
                    </div>

                    {/* Floating Elements */}
                    <div className="absolute -top-4 -right-4 w-8 h-8 bg-white/10 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-500 group-hover:animate-pulse" />
                    <div className="absolute -bottom-4 -left-4 w-6 h-6 bg-white/5 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-700 delay-100" />
                  </div>
                </StaggerItem>
              )
            )}
          </StaggerContainer>

          {/* Bottom CTA */}
          <div className="text-center mt-20">
            <div className="inline-flex items-center gap-2 text-gray-400 text-sm">
              <div className="w-2 h-2 bg-blue-400 rounded-full animate-pulse" />
              <span>Join 500K+ listeners across Rwanda</span>
            </div>
          </div>
        </div>
      </section>
    </MotionWrapper>
  );
};

export default FeaturedCards;
