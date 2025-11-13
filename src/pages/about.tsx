import React from "react";
import { motion } from "framer-motion";
import {
  Radio,
  Users,
  Target,
  TrendingUp,
  Globe,
  Smartphone,
  Music,
  Mic,
  Star,
  CheckCircle,
  ArrowRight,
  Instagram,
  Facebook,
  Youtube,
  Waves,
  Signal,
  Headphones,
  Clock,
  Sparkles,
  Mail,
} from "lucide-react";

// Custom X (Twitter) Icon Component
const XIcon = ({
  className,
  size = 24,
}: {
  className?: string;
  size?: number;
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative min-h-[35vh] sm:min-h-[40vh] flex items-center justify-center overflow-hidden bg-gradient-to-br from-isano-blue-dark via-isano-blue to-isano-blue-dark py-12 sm:py-16">
        {/* Animated Background Elements */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-20 w-96 h-96 bg-isano-gold rounded-full mix-blend-multiply filter blur-3xl animate-pulse"></div>
          <div className="absolute bottom-20 right-20 w-96 h-96 bg-isano-blue rounded-full mix-blend-multiply filter blur-3xl animate-pulse delay-700"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-3 sm:space-y-4"
          >
            {/* Frequency Badge */}
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.3, type: "spring", stiffness: 200 }}
              className="inline-flex items-center gap-2 sm:gap-3 bg-white/5 backdrop-blur-xl rounded-full px-5 sm:px-6 py-2 sm:py-3 border border-white/20 shadow-2xl"
            >
              <Signal className="text-isano-gold animate-pulse" size={18} />
              <span className="text-white text-lg sm:text-xl font-bold tracking-wider">
                92.0 FM
              </span>
            </motion.div>

            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-white leading-tight">
              About Us
            </h1>

            <div className="space-y-1 sm:space-y-2">
              <p className="text-lg sm:text-xl lg:text-2xl text-isano-gold font-bold tracking-wide">
                ISANO RADIO
              </p>
              <p className="text-base sm:text-lg lg:text-xl text-blue-200 max-w-3xl mx-auto leading-relaxed">
                The Pulse of Rwanda&apos;s Entertainment Scene
              </p>
            </div>

            {/* Scroll Indicator */}
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ repeat: Infinity, duration: 2 }}
              className="pt-4 sm:pt-6"
            >
              <Waves className="text-white/50 mx-auto" size={24} />
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-32 bg-white relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-5 gap-16 items-center">
            {/* Left Content */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="lg:col-span-3 space-y-8"
            >
              <div className="space-y-4">
                <div className="inline-block">
                  <span className="text-isano-blue text-sm font-bold tracking-widest uppercase bg-blue-50 px-4 py-2 rounded-full">
                    Our Journey
                  </span>
                </div>
                <h2 className="text-5xl lg:text-6xl font-black text-gray-900 leading-tight">
                  Redefining
                  <br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-isano-blue to-isano-gold">
                    Radio Entertainment
                  </span>
                </h2>
              </div>

              <div className="space-y-6 text-lg text-gray-700 leading-relaxed">
                <p>
                  Isano Radio 92.0 FM launched with a bold vision: to create
                  Rwanda&apos;s most dynamic entertainment platform that bridges
                  the gap between traditional radio and modern digital media.
                </p>
                <p>
                  Broadcasting 24/7 from Gisenyi, we&apos;ve become the go-to
                  destination for music lovers, entertainment enthusiasts, and
                  anyone seeking authentic, engaging content that resonates with
                  Rwanda&apos;s vibrant youth culture.
                </p>
              </div>

              <div className="flex items-center gap-6 bg-gradient-to-r from-blue-50 to-yellow-50 rounded-3xl p-8">
                <div className="w-16 h-16 bg-gradient-to-br from-isano-blue to-isano-blue-dark rounded-2xl flex items-center justify-center flex-shrink-0 shadow-lg">
                  <Headphones className="text-white" size={32} />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-900">
                    Entertainment First
                  </h3>
                  <p className="text-gray-600 text-lg">
                    Where music meets culture
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Right Stats */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="lg:col-span-2"
            >
              <div className="bg-gradient-to-br from-isano-blue via-isano-blue to-isano-blue-dark rounded-3xl p-10 shadow-2xl">
                <div className="grid grid-cols-2 gap-8">
                  {[
                    { value: "24/7", label: "Live Broadcasting", icon: Radio },
                    { value: "500K+", label: "Daily Reach", icon: Users },
                    { value: "92.0", label: "FM Frequency", icon: Signal },
                    { value: "2024", label: "Established", icon: Clock },
                  ].map((stat, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      transition={{ delay: i * 0.1, duration: 0.5 }}
                      viewport={{ once: true }}
                      className="text-center space-y-3"
                    >
                      <stat.icon
                        className="text-isano-gold mx-auto"
                        size={28}
                      />
                      <div className="text-4xl font-black text-white">
                        {stat.value}
                      </div>
                      <div className="text-sm text-blue-200 font-medium">
                        {stat.label}
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* What We Offer */}
      <section className="py-32 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-20 space-y-4"
          >
            <h2 className="text-5xl sm:text-6xl font-black text-gray-900">
              What We Offer
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              A complete entertainment experience for modern Rwanda
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                icon: Music,
                title: "Curated Playlists",
                description:
                  "From Afrobeats to Hip-Hop, we play the hits that define your lifestyle. Fresh tracks, timeless classics, and everything in between.",
                gradient: "from-isano-gold to-isano-gold-dark",
              },
              {
                icon: Mic,
                title: "Live Shows",
                description:
                  "Engaging hosts, interactive segments, and real conversations that matter. Our presenters bring energy and personality to every broadcast.",
                gradient: "from-isano-blue to-isano-blue-dark",
              },
              {
                icon: Star,
                title: "Celebrity Interviews",
                description:
                  "Exclusive access to artists, athletes, and influencers. Get behind-the-scenes stories and personal insights from Rwanda&apos;s biggest stars.",
                gradient: "from-purple-500 to-purple-600",
              },
              {
                icon: TrendingUp,
                title: "Trending Topics",
                description:
                  "Stay updated on what&apos;s hot in entertainment, sports, and pop culture. We break the news that matters to you first.",
                gradient: "from-green-500 to-green-600",
              },
              {
                icon: Globe,
                title: "Digital Streaming",
                description:
                  "Listen anywhere, anytime. High-quality streaming across mobile apps, web platforms, and social media channels.",
                gradient: "from-pink-500 to-pink-600",
              },
              {
                icon: Sparkles,
                title: "Community Events",
                description:
                  "From concerts to meet-and-greets, we bring the party to life. Join us at exclusive events and activations across Rwanda.",
                gradient: "from-orange-500 to-orange-600",
              },
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                viewport={{ once: true }}
                whileHover={{ y: -8, transition: { duration: 0.3 } }}
                className="bg-white rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 group"
              >
                <div
                  className={`w-20 h-20 bg-gradient-to-br ${item.gradient} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 group-hover:rotate-3 transition-all duration-300`}
                >
                  <item.icon className="text-white" size={36} />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">
                  {item.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Coverage Area */}
      <section className="py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-20 space-y-4"
          >
            <h2 className="text-5xl sm:text-6xl font-black text-gray-900">
              Where We Broadcast
            </h2>
            <p className="text-xl text-gray-600">
              Reaching listeners across Rwanda&apos;s major cities and regions
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-8">
            {/* FM Coverage */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-3xl p-10 shadow-xl"
            >
              <div className="flex items-center gap-4 mb-8">
                <div className="w-16 h-16 bg-isano-blue rounded-2xl flex items-center justify-center">
                  <Radio className="text-isano-gold" size={32} />
                </div>
                <h3 className="text-3xl font-bold text-gray-900">
                  FM Coverage
                </h3>
              </div>

              <div className="space-y-4">
                {[
                  {
                    region: "Western Province",
                    areas: "Full coverage across all districts",
                  },
                  { region: "Northern Province", areas: "Musanze" },
                  { region: "DRC", areas: "Northern and Southern Province" },
                ].map((coverage, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1, duration: 0.6 }}
                    viewport={{ once: true }}
                    className="bg-white rounded-2xl p-6 shadow-md hover:shadow-lg transition-shadow duration-300"
                  >
                    <h4 className="font-bold text-xl text-gray-900 mb-2">
                      {coverage.region}
                    </h4>
                    <p className="text-gray-600">{coverage.areas}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Digital Platforms */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="bg-gradient-to-br from-yellow-50 to-yellow-100 rounded-3xl p-10 shadow-xl"
            >
              <div className="flex items-center gap-4 mb-8">
                <div className="w-16 h-16 bg-isano-gold rounded-2xl flex items-center justify-center">
                  <Smartphone className="text-white" size={32} />
                </div>
                <h3 className="text-3xl font-bold text-gray-900">
                  Connect With Us
                </h3>
              </div>

              <div className="space-y-4">
                {[
                  {
                    platform: "Instagram",
                    handle: "@isano_radio_92.0fm",
                    icon: Instagram,
                    color: "from-pink-500 to-purple-500",
                  },
                  {
                    platform: "TikTok",
                    handle: "@isano.radio.92.0",
                    icon: Music,
                    color: "from-black to-gray-800",
                  },
                  {
                    platform: "X (Twitter)",
                    handle: "@isano_radio",
                    icon: XIcon,
                    color: "from-gray-800 to-black",
                  },
                  {
                    platform: "Facebook",
                    handle: "Isano Radio 92.0",
                    icon: Facebook,
                    color: "from-blue-600 to-blue-700",
                  },
                  {
                    platform: "YouTube",
                    handle: "@isanoradio92.0fm",
                    icon: Youtube,
                    color: "from-red-500 to-red-600",
                  },
                ].map((social, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1, duration: 0.6 }}
                    viewport={{ once: true }}
                    className="flex items-center gap-4 bg-white rounded-2xl p-5 shadow-md hover:shadow-lg transition-all duration-300 group cursor-pointer"
                  >
                    <div
                      className={`w-14 h-14 bg-gradient-to-r ${social.color} rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}
                    >
                      <social.icon className="text-white" size={24} />
                    </div>
                    <div>
                      <h4 className="font-bold text-lg text-gray-900">
                        {social.platform}
                      </h4>
                      <p className="text-gray-600">{social.handle}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Our Listeners */}
      <section className="py-32 bg-gradient-to-br from-isano-blue-dark via-isano-blue to-isano-blue-dark text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-isano-gold rounded-full filter blur-3xl"></div>
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-isano-blue rounded-full filter blur-3xl"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-20 space-y-4"
          >
            <h2 className="text-5xl sm:text-6xl font-black">Who Tunes In</h2>
            <p className="text-xl text-blue-200">
              We serve Rwanda&apos;s most engaged entertainment lovers
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                title: "Music Enthusiasts",
                description:
                  "Passionate listeners who live for the latest beats, discovering new artists and tracks daily",
                icon: Music,
              },
              {
                title: "Young Professionals",
                description:
                  "Career-driven individuals seeking entertainment during commutes and work hours",
                icon: TrendingUp,
              },
              {
                title: "Social Connectors",
                description:
                  "Active community members who engage with our interactive shows and social media content",
                icon: Users,
              },
              {
                title: "Entertainment Seekers",
                description:
                  "Those who crave the latest celebrity news, gossip, and pop culture updates",
                icon: Star,
              },
            ].map((demographic, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                viewport={{ once: true }}
                whileHover={{ y: -8 }}
                className="bg-white/10 backdrop-blur-xl rounded-3xl p-8 border border-white/20 hover:bg-white/20 transition-all duration-300 group"
              >
                <div className="w-16 h-16 bg-isano-gold rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 group-hover:rotate-6 transition-all duration-300">
                  <demographic.icon className="text-isano-blue" size={32} />
                </div>
                <h3 className="text-2xl font-bold mb-4">{demographic.title}</h3>
                <p className="text-blue-100 leading-relaxed">
                  {demographic.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Brand Partnerships */}
      <section className="py-32 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-20 space-y-4"
          >
            <h2 className="text-5xl sm:text-6xl font-black text-gray-900">
              Partner With Us
            </h2>
            <p className="text-2xl text-isano-blue font-bold">
              Reach 500K+ engaged listeners daily
            </p>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Connect your brand with Rwanda&apos;s most active entertainment
              audience
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-16">
            {/* Why Partner */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h3 className="text-3xl font-black text-gray-900 mb-10">
                Why Partner With Us
              </h3>
              <div className="space-y-6">
                {[
                  {
                    title: "Massive Reach",
                    description:
                      "Access to over 500,000 daily listeners across FM and digital platforms",
                  },
                  {
                    title: "Engaged Audience",
                    description:
                      "Highly interactive community that trusts our recommendations and content",
                  },
                  {
                    title: "Multi-Platform Exposure",
                    description:
                      "Your brand showcased across radio, social media, events, and digital channels",
                  },
                  {
                    title: "Authentic Connection",
                    description:
                      "We integrate brands naturally into entertainment content for genuine impact",
                  },
                ].map((benefit, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1, duration: 0.6 }}
                    viewport={{ once: true }}
                    className="flex items-start gap-4 bg-white rounded-2xl p-6 shadow-md hover:shadow-xl transition-shadow duration-300"
                  >
                    <CheckCircle
                      className="text-isano-blue flex-shrink-0 mt-1"
                      size={24}
                    />
                    <div>
                      <h4 className="font-bold text-xl text-gray-900 mb-2">
                        {benefit.title}
                      </h4>
                      <p className="text-gray-600">{benefit.description}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Partnership Options */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h3 className="text-3xl font-black text-gray-900 mb-10">
                Partnership Options
              </h3>
              <div className="space-y-4">
                {[
                  "Radio spot advertisements during prime listening hours",
                  "Sponsored shows and entertainment segments",
                  "Event sponsorships for concerts and community activations",
                  "Social media collaborations and influencer campaigns",
                  "Product placement in live shows and interviews",
                ].map((service, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1, duration: 0.6 }}
                    viewport={{ once: true }}
                    className="flex items-center gap-4 bg-white rounded-2xl p-6 shadow-md hover:shadow-xl hover:translate-x-2 transition-all duration-300 group"
                  >
                    <div className="w-10 h-10 bg-gradient-to-br from-isano-gold to-isano-gold-dark rounded-xl flex items-center justify-center flex-shrink-0">
                      <ArrowRight className="text-white" size={20} />
                    </div>
                    <span className="text-gray-700 text-lg">{service}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 bg-gradient-to-r from-isano-blue to-isano-blue-dark text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-isano-gold rounded-full filter blur-3xl animate-pulse"></div>
        </div>

        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="space-y-10"
          >
            <h2 className="text-5xl sm:text-6xl font-black leading-tight">
              Let&apos;s Work Together
            </h2>
            <p className="text-2xl text-blue-200 max-w-3xl mx-auto leading-relaxed">
              Whether you want to advertise, collaborate, or just say hello -
              we&apos;d love to hear from you
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center pt-8">
              <motion.a
                href="/contact"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="inline-flex items-center justify-center gap-3 bg-isano-gold hover:bg-isano-gold-dark text-isano-blue font-bold px-10 py-5 rounded-2xl transition-all duration-300 shadow-2xl text-lg"
              >
                <Mail size={24} />
                Contact Us
              </motion.a>
              <motion.a
                href="/advertise"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="inline-flex items-center justify-center gap-3 bg-transparent border-2 border-white text-white hover:bg-white hover:text-isano-blue font-bold px-10 py-5 rounded-2xl transition-all duration-300 text-lg"
              >
                <Target size={24} />
                Advertise Now
              </motion.a>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
