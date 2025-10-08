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
    { name: "Programs", href: "/programs" },
    { name: "Team", href: "/team" },
    { name: "Contact", href: "/contact" },
  ];

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-[60] bg-white shadow-md">
      {/* Live Radio Player */}
      <LiveRadioPlayer />

      {/* Main Navigation */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Link href="/" className="flex-shrink-0">
            <Image
              src="/logo.svg"
              alt="Isano Radio"
              width={200}
              height={60}
              className="h-14 md:h-16 w-auto"
              priority
            />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            {navigation.map((item) => {
              const isActive = router.pathname === item.href;
              
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className={`text-base font-semibold transition-colors duration-200 ${
                    isActive 
                      ? "text-isano-blue" 
                      : "text-gray-800 hover:text-isano-blue"
                  }`}
                >
                  {item.name}
                </Link>
              );
            })}
            
            <Link
              href="/advertise"
              className="ml-4 bg-isano-gold hover:bg-isano-gold-dark text-gray-900 font-bold px-6 py-2.5 rounded-full transition-all duration-200 shadow-sm hover:shadow-md"
            >
              Advertise
            </Link>
          </nav>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 text-gray-800 hover:text-isano-blue"
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="md:hidden bg-white border-t border-gray-200"
          >
            <div className="px-4 py-4 space-y-2">
              {navigation.map((item) => {
                const isActive = router.pathname === item.href;
                
                return (
                  <Link
                    key={item.name}
                    href={item.href}
                    onClick={closeMenu}
                    className={`block px-4 py-3 rounded-lg font-semibold transition-colors ${
                      isActive
                        ? "bg-isano-blue text-white"
                        : "text-gray-800 hover:bg-gray-100"
                    }`}
                  >
                    {item.name}
                  </Link>
                );
              })}

              <Link
                href="/advertise"
                onClick={closeMenu}
                className="block mt-4 bg-isano-gold text-gray-900 font-bold px-4 py-3 rounded-lg text-center"
              >
                Advertise
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Header;
