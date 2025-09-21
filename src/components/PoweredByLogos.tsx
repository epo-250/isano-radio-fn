import Image from "next/image";
import { motion } from "framer-motion";
import StaggerContainer, { StaggerItem } from "./StaggerContainer";

export default function PoweredByLogos() {
    const logos = [
      {
        name: "MTN",
        src: "/mtn-logo.svg",
        alt: "MTN Logo"
      },
      {
        name: "BK",
        src: "/bk-logo.svg", 
        alt: "Bank of Kigali Logo"
      },
      {
        name: "Ministry of Justice",
        src: "/ministry-justice-logo.svg",
        alt: "Ministry of Justice Logo"
      },
      {
        name: "Airtel",
        src: "/airtel-logo.svg",
        alt: "Airtel Logo"
      },
      {
        name: "Ministry of Health",
        src: "/ministry-health-logo.svg",
        alt: "Ministry of Health Rwanda Logo"
      }
    ];
  
    return (
      <div className="w-full bg-gray-50 py-12">
        <div className="max-w-6xl mx-auto px-4">
          <motion.h3 
            className="text-center text-lg font-medium text-urban-blue mb-8"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, margin: "-50px" }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            Powered by
          </motion.h3>

          {/* Responsive logo grid */}
          <StaggerContainer 
            className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6 sm:gap-8 lg:gap-12 items-center justify-items-center" 
            staggerDelay={0.1}
            viewport={{ once: false, margin: "-50px" }}
          >
            {logos.map((logo, index) => (
              <StaggerItem key={index} direction="up">
                <div className="flex items-center justify-center p-2 sm:p-3 lg:p-4 transition-transform duration-200 hover:scale-105">
                  <Image
                    src={logo.src}
                    alt={logo.alt}
                    width={160}
                    height={64}
                    className="h-10 sm:h-12 md:h-14 lg:h-16 max-w-[120px] sm:max-w-[140px] md:max-w-[160px] w-auto object-contain"
                    onError={(e) => {
                      e.currentTarget.style.display = 'none';
                      const nextElement = e.currentTarget.nextElementSibling as HTMLElement;
                      if (nextElement) {
                        nextElement.style.display = 'block';
                      }
                    }}
                  />
                  <span className="hidden text-gray-600 font-medium text-sm">
                    {logo.name}
                  </span>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </div>
    );
  }