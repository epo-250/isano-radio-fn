// src/components/Header.tsx
import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/router";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import LiveRadioPlayer from "./LiveRadioPlayer";
import Image from "next/image";

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const router = useRouter();

  const navigation = [
    { name: "Home", href: "/" },
    { name: "About", href: "/about" },
    { name: "All Shows", href: "/programs" },
    { name: "Team", href: "/team" },
    { name: "Contact Us", href: "/contact" },
  ];

  // Social links removed from header to reduce unused code

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  return (
    <header className="bg-white shadow-lg sticky top-0 z-50">
      {/* Live Radio Player */}
      <LiveRadioPlayer />

      {/* Main Navigation */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          {/* Logo */}
          <Link href="/" className="flex items-center">
            <Image
              src="/logo.svg"
              alt="Urban Radio Logo"
              width={48}
              height={48}
              className="h-12 w-52"
            />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className={`text-gray-700 hover:text-urban-blue font-medium transition-colors ${
                  router.pathname === item.href ? "text-urban-blue" : ""
                }`}
              >
                {item.name}
              </Link>
            ))}
          </nav>

          {/* Advertise with Us Button */}
          <div className="hidden md:flex items-center">
            <Link
              href="/advertise"
              className="relative bg-[#2A89C7] hover:bg-[#2378B0] text-white font-bold text-base px-6 py-3 rounded-3xl transition-colors duration-200 shadow-md hover:shadow-lg overflow-hidden"
            >
              <span className="relative z-10">Advertise on Urban</span>
              {/* Decorative yellow element - curved into button at bottom */}
              <div className="absolute -left-12 -bottom-12 w-20 h-20 bg-[#F4BB3D] transform rotate-[20.49deg] rounded-full"></div>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden text-gray-700 hover:text-urban-blue"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-t border-gray-200"
          >
            <div className="px-4 py-6 space-y-4">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  onClick={closeMenu}
                  className={`block text-lg font-medium transition-colors ${
                    router.pathname === item.href
                      ? "text-urban-blue"
                      : "text-gray-700 hover:text-urban-blue"
                  }`}
                >
                  {item.name}
                </Link>
              ))}

              {/* Mobile Advertise Button */}
              <div className="pt-4 border-t border-gray-200">
                <Link
                  href="/advertise"
                  onClick={closeMenu}
                  className="relative inline-block bg-[#2A89C7] hover:bg-[#2378B0] text-white font-bold text-base px-6 py-3 rounded-3xl transition-colors duration-200 shadow-md hover:shadow-lg overflow-hidden"
                >
                  <span className="relative z-10">Advertise with Us</span>
                  <div className="absolute -left-4 -bottom-2 w-12 h-12 bg-[#F4BB3D] transform rotate-[20.49deg] rounded-full"></div>
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Header; 