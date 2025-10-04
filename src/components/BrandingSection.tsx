import React from "react";
import { Radio, Zap, Globe } from "lucide-react";
import MotionWrapper from "./MotionWrapper";
import StaggerContainer, { StaggerItem } from "./StaggerContainer";

const BrandingSection: React.FC = () => {
  const features = [
    {
      icon: Radio,
      title: "106.7 FM",
      description: "Your frequency for urban culture"
    },
    {
      icon: Globe,
      title: "24/7 Broadcasting",
      description: "Across all Rwandan territory"
    },
    {
      icon: Zap,
      title: "Local & Global",
      description: "Fusing flavors for urban energy"
    }
  ];

  return (
    <MotionWrapper direction="up" duration={1.2} viewport={{ once: false, margin: "-100px" }}>
      <section className="py-16 sm:py-20 bg-gradient-to-br from-urban-blue to-urban-blue-dark relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div 
            className="absolute inset-0 bg-contain bg-center bg-repeat"
            style={{ backgroundImage: `url('/pattern.svg')` }}
          />
        </div>
        
        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <StaggerContainer className="text-center" staggerDelay={0.2}>
            {/* Main Branding Message */}
            <StaggerItem direction="up">
              <div className="mb-12">
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6">
                  URBAN RADIO 106.7 FM
                </h2>
                <div className="max-w-4xl mx-auto">
                  <p className="text-xl sm:text-2xl text-urban-gold font-semibold mb-4">
                    Rwanda&apos;s Original Voice of Urban Culture
                  </p>
                  <p className="text-lg sm:text-xl text-blue-100 leading-relaxed">
                    Based in Kigali, we broadcast 24/7 across Rwandan territory, fusing local flavor with global energy to create a media experience that&apos;s fresh and unmistakably urban.
                  </p>
                </div>
              </div>
            </StaggerItem>

            {/* Feature Cards */}
            <StaggerItem direction="up">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8">
                {features.map((feature, index) => (
                  <div 
                    key={index}
                    className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20 hover:bg-white/15 transition-all duration-300"
                  >
                    <div className="flex flex-col items-center text-center">
                      <div className="bg-urban-gold p-3 rounded-full mb-4">
                        <feature.icon size={24} className="text-urban-blue" />
                      </div>
                      <h3 className="text-lg font-bold text-white mb-2">
                        {feature.title}
                      </h3>
                      <p className="text-blue-100 text-sm">
                        {feature.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </StaggerItem>
          </StaggerContainer>
        </div>
      </section>
    </MotionWrapper>
  );
};

export default BrandingSection;

