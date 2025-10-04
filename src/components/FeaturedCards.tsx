import React, { useEffect, useRef } from "react";
import Link from "next/link";
import { Youtube, Megaphone } from "lucide-react";
import lottie, { AnimationItem } from "lottie-web";
import MotionWrapper from "./MotionWrapper";
import StaggerContainer, { StaggerItem } from "./StaggerContainer";

type Card = {
  title: string;
  buttonLabel: string;
  buttonHref: string;
  buttonVariant?: "blue" | "red";
  icon?: React.ComponentType<{ size?: number; className?: string }>;
  // Placeholder for where a Lottie animation will live
  // Provide a container id so you can later mount lottie-web into it if desired
  animationId: string;
};

const cards: Card[] = [
  {
    title: "Deep and Exclusive\nupdates right on time.",
    buttonLabel: "Read Urban  NEWS",
    buttonHref: "/news",
    buttonVariant: "blue",
    animationId: "lottie-news",
  },
  {
    title: "Through our Lens,\nstay updated",
    buttonLabel: "Watch Live",
    buttonHref: "https://www.youtube.com/@urbanradio106.7fm",
    icon: Youtube,
    buttonVariant: "red",
    animationId: "lottie-live",
  },
  {
    title: "Give your Organization\na boost with Radio Ads",
    buttonLabel: "Radio Advert",
    buttonHref: "/advertise",
    icon: Megaphone,
    buttonVariant: "blue",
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

    // Small delay to ensure DOM elements are ready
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
        try { a.destroy(); } catch {}
      });
    };
  }, []);

  return (
    <MotionWrapper direction="up" duration={0.7} viewport={{ once: false, margin: "-100px" }}>
      <section className="py-10 sm:py-14 pb-28 sm:pb-24">
        <div className="max-w-6xl mx-auto px-6 sm:px-6 lg:px-8">
          <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12 sm:gap-8" staggerDelay={0.3}>
           {cards.map(({ title, buttonHref, buttonLabel, buttonVariant = "blue", icon: Icon, animationId }, idx) => (
            <StaggerItem key={idx} direction="up">
              <div className="relative w-[92%] sm:w-full max-w-[340px] mx-auto flex flex-col bg-white rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300 overflow-visible h-[280px] sm:h-[320px] md:h-[340px] lg:h-[360px]">
              {/* Wave overlay covering the top with rounded corners */}
              <div className="absolute top-0 left-0 right-0 z-10 rounded-t-2xl overflow-hidden">
                <svg
                  className="w-full h-32 sm:h-36 md:h-40 lg:h-44"
                  viewBox="0 0 100 20"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                >
                  <path d="M0,0 L100,0 L100,12 C80,16 20,8 0,12 Z" className="fill-urban-blue" />
                </svg>
              </div>

              {/* Title text overlay with more space */}
              <div className="absolute top-0 left-0 right-0 z-20 px-4 sm:px-5 pt-4 sm:pt-5 pb-6 sm:pb-8">
                <h4 className="text-xs sm:text-sm md:text-lg font-semibold leading-snug whitespace-pre-line text-white">
                  {title}
                </h4>
              </div>

              {/* Content area with lottie animations */}
              <div className="flex-1 relative pt-8 sm:pt-12 md:pt-16 px-4 flex items-center justify-center">
                <div
                  id={animationId}
                  ref={(el) => { 
                    if (el && !refs.current[animationId]) {
                      refs.current[animationId] = el;
                    }
                  }}
                  className="w-[85%] sm:w-[80%] md:w-[75%] h-[120px] sm:h-[160px] md:h-[180px] lg:h-[200px]"
                />
              </div>

              {/* Button area - half outside the card */}
              <Link
                href={buttonHref}
                target={buttonHref.startsWith('http') ? '_blank' : undefined}
                rel={buttonHref.startsWith('http') ? 'noopener noreferrer' : undefined}
                className={`absolute left-1/2 -translate-x-1/2 -bottom-5 inline-flex items-center gap-2 px-4 sm:px-5 py-2.5 sm:py-3 rounded-full font-semibold text-white transition-colors duration-200 shadow-md hover:shadow-lg overflow-hidden whitespace-nowrap ${
                  buttonVariant === "red" ? "bg-red-600 hover:bg-red-700" : "bg-[#2A89C7] hover:bg-[#2378B0]"
                }`}
              >
                <span className="relative z-10 inline-flex items-center gap-2 text-[11px] sm:text-sm whitespace-nowrap">
                  {Icon ? <Icon size={18} className="opacity-95" /> : null}
                  {buttonLabel}
                </span>
                {/* Decorative gold bubble (matches header advertise button style) */}
                <span className="absolute -left-6 -bottom-4 w-10 h-10 bg-[#F4BB3D] rotate-[20.49deg] rounded-full" />
              </Link>
              </div>
            </StaggerItem>
          ))}
          </StaggerContainer>
        </div>
      </section>
    </MotionWrapper>
  );
};

export default FeaturedCards;


