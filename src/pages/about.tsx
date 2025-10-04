import React from "react";
import { GetStaticProps } from "next";
import { motion } from "framer-motion";
import { 
  Radio, 
  MapPin, 
  Users, 
  Target, 
  TrendingUp, 
  Heart, 
  Globe, 
  Smartphone,
  Music,
  Mic,
  Zap,
  Star,
  Award,
  CheckCircle,
  ArrowRight,
  Instagram,
  MessageCircle,
  Facebook,
  Youtube
} from "lucide-react";
import PageHero from "../components/PageHero";
import StaggerContainer, { StaggerItem } from "../components/StaggerContainer";
import MotionWrapper from "../components/MotionWrapper";

export default function AboutPage() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "RadioStation",
    "name": "Urban Radio 106.7 FM",
    "alternateName": "Urban Radio",
    "description": "Rwanda's Original Voice of Urban Culture - Broadcasting 24/7 from Kigali across Rwandan territory with showbiz, sports, and entertainment programming.",
    "url": "https://urbanradiofm.com/about",
    "logo": "https://urbanradiofm.com/logo.svg",
    "image": "https://urbanradiofm.com/images/urban-radio-hero.jpg",
    "foundingDate": "2024",
    "areaServed": {
      "@type": "Country",
      "name": "Rwanda"
    },
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "Kigali",
      "addressCountry": "RW"
    },
    "contactPoint": {
      "@type": "ContactPoint",
      "contactType": "customer service",
      "availableLanguage": "English, Kinyarwanda"
    },
    "broadcastFrequency": "106.7 FM",
    "broadcastChannel": "106.7 FM",
    "sameAs": [
      "https://www.instagram.com/urbanradio106.7",
      "https://www.tiktok.com/@urbanradio106.7",
      "https://x.com/urbanradio106_7",
      "https://www.facebook.com/profile.php?id=61577873453646",
      "https://www.youtube.com/@urbanradio106.7fm"
    ]
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />

      {/* Hero Section */}
      <PageHero
        title={
          <>
            Who We Are
          </>
        }
        subtitle="URBAN RADIO 106.7 FM"
        description="Rwanda's Original Voice of Urban Culture"
        background="gradient"
      >
        <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-full px-6 py-3 border border-white/20">
          <Radio className="text-urban-gold" size={20} />
          <span className="text-white font-semibold">106.7 FM</span>
        </div>
      </PageHero>

      {/* Who We Are Section */}
      <MotionWrapper direction="up" className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <StaggerContainer className="text-center mb-16">
            <StaggerItem direction="up">
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6">
                Our Story
              </h2>
              <div className="w-24 h-1 bg-gradient-to-r from-urban-blue to-urban-gold mx-auto rounded-full"></div>
            </StaggerItem>
          </StaggerContainer>

          <StaggerContainer className="grid lg:grid-cols-2 gap-12 items-center">
            <StaggerItem direction="left">
              <div>
                <p className="text-lg text-gray-700 mb-6 leading-relaxed">
                  Based in the heart of Kigali, Urban Radio 106.7 FM broadcasts 24/7 across Rwandan territory, 
                  delivering a unique media experience that fuses local flavor with global energy.
                </p>
                <p className="text-lg text-gray-700 mb-6 leading-relaxed">
                  We are more than just a radio station – we are cultural architects, shaping the sound and 
                  spirit of modern Rwanda through fresh, unmistakably urban programming.
                </p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-urban-blue rounded-full flex items-center justify-center">
                    <Heart className="text-white" size={24} />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900">Cultural Impact</h3>
                    <p className="text-gray-600">Shaping Rwanda&apos;s urban culture</p>
                  </div>
                </div>
              </div>
            </StaggerItem>
            
            <StaggerItem direction="right">
              <div className="relative">
                <div className="bg-gradient-to-br from-urban-blue to-urban-blue-dark rounded-2xl p-8 text-white">
                  <div className="grid grid-cols-2 gap-6">
                    <div className="text-center">
                      <div className="text-3xl font-bold text-urban-gold">24/7</div>
                      <div className="text-sm">Broadcasting</div>
                    </div>
                    <div className="text-center">
                      <div className="text-3xl font-bold text-urban-gold">60%</div>
                      <div className="text-sm">Rwanda Coverage</div>
                    </div>
                    <div className="text-center">
                      <div className="text-3xl font-bold text-urban-gold">106.7</div>
                      <div className="text-sm">FM Frequency</div>
                    </div>
                    <div className="text-center">
                      <div className="text-3xl font-bold text-urban-gold">Kigali</div>
                      <div className="text-sm">Based</div>
                    </div>
                  </div>
                </div>
              </div>
            </StaggerItem>
          </StaggerContainer>
        </div>
      </MotionWrapper>

      {/* What Makes Us Unique */}
      <MotionWrapper direction="up" className="py-20 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <StaggerContainer className="text-center mb-16">
            <StaggerItem direction="up">
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6">
                What Makes Us Unique
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                We don&apos;t just broadcast – we create cultural movements
              </p>
            </StaggerItem>
          </StaggerContainer>

          <StaggerContainer className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: Mic,
                title: "Editorial DNA",
                description: "We specialize in trends, showbiz, sports, and entertainment, but our real magic lies in how we tell stories – raw, real, and relevant.",
                color: "from-urban-blue to-urban-blue-dark"
              },
              {
                icon: Music,
                title: "Authentic Urban Vibe",
                description: "Our sound is deeply rooted in Kigali's streets, amplifying voices that mainstream media overlooks.",
                color: "from-urban-gold to-urban-gold-dark"
              },
              {
                icon: Globe,
                title: "Hybrid Broadcasting Excellence",
                description: "We seamlessly blend traditional FM broadcasting with high-quality digital streaming across all platforms.",
                color: "from-green-500 to-green-600"
              },
              {
                icon: Target,
                title: "Smart Content Strategy",
                description: "Our programming is intelligently curated to match our listeners&apos; daily rhythms and lifestyle.",
                color: "from-purple-500 to-purple-600"
              },
              {
                icon: Users,
                title: "Interactive Listener Culture",
                description: "We engage with our audience through live call-ins, WhatsApp shoutouts, real-time polls, and dynamic social media interactions.",
                color: "from-pink-500 to-pink-600"
              },
              {
                icon: Zap,
                title: "Cultural Movement",
                description: "We are the platform where Rwanda&apos;s next cultural movement begins.",
                color: "from-orange-500 to-orange-600"
              }
            ].map((item, index) => (
              <StaggerItem key={index} direction="up" className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 group">
                <div className={`w-16 h-16 bg-gradient-to-r ${item.color} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <item.icon className="text-white" size={32} />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">{item.title}</h3>
                <p className="text-gray-600 leading-relaxed">{item.description}</p>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </MotionWrapper>

      {/* Our Reach Section */}
      <MotionWrapper direction="up" className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <StaggerContainer className="text-center mb-16">
            <StaggerItem direction="up">
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6">
                Our Reach
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Broadcasting across Rwanda with comprehensive coverage
              </p>
            </StaggerItem>
          </StaggerContainer>

          <StaggerContainer className="grid lg:grid-cols-2 gap-12">
            {/* Geographic Coverage */}
            <StaggerItem direction="left">
              <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-3">
                <MapPin className="text-urban-blue" size={28} />
                Geographic Coverage
              </h3>
              <div className="space-y-4">
                {[
                  { region: "Kigali", areas: "Complete coverage across Nyarugenge, Gasabo & Kicukiro" },
                  { region: "East", areas: "Bugesera, Rwamagana, Kayonza, Ngoma, Kirehe, Nyagatare" },
                  { region: "South", areas: "Kamonyi, Muhanga, Ruhango, Nyanza, Huye, Nyamagabe" },
                  { region: "North", areas: "Rulindo, Gicumbi, Gakenke, Musanze & Nyabihu" }
                ].map((coverage, index) => (
                  <motion.div 
                    key={index} 
                    className="bg-gray-50 rounded-lg p-4"
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1, duration: 0.6 }}
                    viewport={{ once: true }}
                  >
                    <h4 className="font-semibold text-gray-900 mb-2">{coverage.region}</h4>
                    <p className="text-gray-600 text-sm">{coverage.areas}</p>
                  </motion.div>
                ))}
              </div>
            </StaggerItem>

            {/* Digital Ecosystem */}
            <StaggerItem direction="right">
              <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-3">
                <Smartphone className="text-urban-gold" size={28} />
                Digital Ecosystem
              </h3>
              <div className="space-y-4">
                {[
                  { platform: "Instagram", handle: "@urbanradio106.7", icon: Instagram, color: "from-pink-500 to-purple-500" },
                  { platform: "TikTok", handle: "@urbanradio106.7", icon: Music, color: "from-black to-gray-800" },
                  { platform: "X", handle: "@urbanradio106_7", icon: MessageCircle, color: "from-gray-800 to-black" },
                  { platform: "Facebook", handle: "Urban Radio 106.7", icon: Facebook, color: "from-blue-600 to-blue-700" },
                  { platform: "YouTube", handle: "@urbanradio106.7fm", icon: Youtube, color: "from-red-500 to-red-600" }
                ].map((social, index) => (
                  <motion.div 
                    key={index} 
                    className="flex items-center gap-4 bg-gray-50 rounded-lg p-4"
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1, duration: 0.6 }}
                    viewport={{ once: true }}
                  >
                    <div className={`w-12 h-12 bg-gradient-to-r ${social.color} rounded-lg flex items-center justify-center`}>
                      <social.icon className="text-white" size={20} />
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900">{social.platform}</h4>
                      <p className="text-gray-600 text-sm">{social.handle}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </StaggerItem>
          </StaggerContainer>
        </div>
      </MotionWrapper>

      {/* Our Audience Section */}
      <MotionWrapper direction="up" className="py-20 bg-gradient-to-br from-urban-blue-dark to-urban-blue text-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <StaggerContainer className="text-center mb-16">
            <StaggerItem direction="up">
              <h2 className="text-3xl sm:text-4xl font-bold mb-6">
                Our Audience
              </h2>
              <p className="text-xl text-blue-100 max-w-3xl mx-auto">
                We serve Rwanda&apos;s most dynamic demographics
              </p>
            </StaggerItem>
          </StaggerContainer>

          <StaggerContainer className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                title: "Youth (18-30)",
                description: "Music lovers, trendsetters, and digital natives who drive cultural conversations",
                icon: Users
              },
              {
                title: "Urban Professionals",
                description: "Brand-conscious, socially active, mobile-first individuals shaping Rwanda&apos;s economy",
                icon: TrendingUp
              },
              {
                title: "Creatives & Artists",
                description: "Influencers, performers, and content creators pushing creative boundaries",
                icon: Star
              },
              {
                title: "Sports Fans",
                description: "Passionate followers of both local and global sporting leagues",
                icon: Award
              }
            ].map((demographic, index) => (
              <StaggerItem key={index} direction="up" className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20 hover:bg-white/20 transition-all duration-300">
                <div className="mb-4">
                  <demographic.icon className="text-urban-gold" size={32} />
                </div>
                <h3 className="text-xl font-bold mb-3">{demographic.title}</h3>
                <p className="text-blue-100 text-sm leading-relaxed">{demographic.description}</p>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </MotionWrapper>

      {/* Partnership Opportunities */}
      <MotionWrapper direction="up" className="py-20 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <StaggerContainer className="text-center mb-16">
            <StaggerItem direction="up">
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6">
                Advertise with us (500K+ daily listeners)
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Urban Radio Ratecard 2025 - Why big brands choose Urban Radio 106.7 FM
              </p>
            </StaggerItem>
          </StaggerContainer>

          <StaggerContainer className="grid lg:grid-cols-2 gap-12">
            {/* Why Choose Us */}
            <StaggerItem direction="left">
              <h3 className="text-2xl font-bold text-gray-900 mb-8">Why Big Brands Choose Us</h3>
              <div className="space-y-6">
                {[
                {
                  title: "Precision Targeting",
                  description: "We help brands speak directly to Rwanda's most dynamic consumers with laser-focused messaging"
                },
                {
                  title: "Creative Integration",
                  description: "From branded shows to influencer-led campaigns, we build custom solutions that resonate with brands"
                },
                  {
                    title: "Proven ROI",
                    description: "Our campaigns drive measurable results – foot traffic, app downloads, and product awareness"
                  },
                  {
                    title: "Brand Prestige",
                    description: "Associating with Urban Radio means aligning with innovation, youth energy, and cultural relevance"
                  }
                ].map((benefit, index) => (
                  <motion.div 
                    key={index} 
                    className="flex items-start gap-4"
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1, duration: 0.6 }}
                    viewport={{ once: true }}
                  >
                    <CheckCircle className="text-urban-blue flex-shrink-0 mt-1" size={20} />
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-2">{benefit.title}</h4>
                      <p className="text-gray-600">{benefit.description}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </StaggerItem>

            {/* Our Services */}
            <StaggerItem direction="right">
              <h3 className="text-2xl font-bold text-gray-900 mb-8">Our Services Include</h3>
              <div className="space-y-4">
                {[
                  "Prime-time sponsorships that guarantee maximum exposure",
                  "Branded entertainment segments seamlessly woven into programming",
                  "Event co-hosting for concerts, sports events, and festivals",
                  "Product launches with influencer tie-ins",
                  "CSR campaigns and community outreach initiatives"
                ].map((service, index) => (
                  <motion.div 
                    key={index} 
                    className="flex items-center gap-3 bg-white rounded-lg p-4 shadow-sm"
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1, duration: 0.6 }}
                    viewport={{ once: true }}
                  >
                    <ArrowRight className="text-urban-gold flex-shrink-0" size={16} />
                    <span className="text-gray-700">{service}</span>
                  </motion.div>
                ))}
              </div>
            </StaggerItem>
          </StaggerContainer>
        </div>
      </MotionWrapper>

      {/* CTA Section */}
      <MotionWrapper direction="up" className="py-20 bg-gradient-to-r from-urban-blue to-urban-blue-dark text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <StaggerContainer>
            <StaggerItem direction="up">
              <h2 className="text-3xl sm:text-4xl font-bold mb-6">
                Ready to Partner with Us?
              </h2>
              <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
                Urban Radio 106.7 FM is where brands become movements. We don&apos;t just sell airtime – we build cultural capital.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <motion.a
                  href="/contact"
                  className="inline-flex items-center gap-3 bg-urban-gold hover:bg-urban-gold-dark text-urban-blue font-bold px-8 py-4 rounded-2xl transition-all duration-300 shadow-lg hover:shadow-xl"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <MessageCircle size={20} />
                  Get in Touch
                </motion.a>
                <motion.a
                  href="/advertise"
                  className="inline-flex items-center gap-3 bg-transparent border-2 border-white text-white hover:bg-white hover:text-urban-blue font-bold px-8 py-4 rounded-2xl transition-all duration-300"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Target size={20} />
                  Advertise with Us
                </motion.a>
              </div>
            </StaggerItem>
          </StaggerContainer>
        </div>
      </MotionWrapper>
    </>
  );
}

export const getStaticProps: GetStaticProps = async () => {
  return {
    props: {},
    revalidate: 86400 // Revalidate every 24 hours
  };
};