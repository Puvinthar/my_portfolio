import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navItems = [
    { id: 'home', label: 'HOME' },
    { id: 'projects', label: 'PROJECT WORKS' },
    { id: 'research', label: 'EXPERIENCE' },
    { id: 'contact', label: 'CONTACT' }
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);

      // Determine active section based on scroll position
      const sections = ['home', 'projects', 'research', 'contact'];
      const scrollPosition = window.scrollY + 200;

      for (const sectionId of sections) {
        const element = document.getElementById(sectionId);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300`}
        style={{ 
          filter: isScrolled ? 'drop-shadow(0 4px 6px rgba(0,0,0,0.3))' : 'none'
        }}
      >
        {/* Torn paper effect container */}
        <div className="relative">
          {/* Main navbar content */}
          <div 
            className={`relative bg-[#f5f1e8] border-b-4 border-black transition-all duration-300 ${
              isScrolled ? 'py-3' : 'py-4'
            }`}
            style={{
              clipPath: 'polygon(0 0, 100% 0, 100% calc(100% - 15px), 99% calc(100% - 10px), 98% calc(100% - 18px), 96% calc(100% - 8px), 94% calc(100% - 16px), 92% calc(100% - 5px), 90% calc(100% - 14px), 88% calc(100% - 7px), 86% calc(100% - 17px), 84% calc(100% - 9px), 82% calc(100% - 15px), 80% calc(100% - 6px), 78% calc(100% - 13px), 76% calc(100% - 11px), 74% calc(100% - 16px), 72% calc(100% - 8px), 70% calc(100% - 14px), 68% calc(100% - 10px), 66% calc(100% - 15px), 64% calc(100% - 7px), 62% calc(100% - 17px), 60% calc(100% - 9px), 58% calc(100% - 13px), 56% calc(100% - 11px), 54% calc(100% - 16px), 52% calc(100% - 6px), 50% calc(100% - 14px), 48% calc(100% - 8px), 46% calc(100% - 15px), 44% calc(100% - 10px), 42% calc(100% - 17px), 40% calc(100% - 7px), 38% calc(100% - 13px), 36% calc(100% - 11px), 34% calc(100% - 16px), 32% calc(100% - 9px), 30% calc(100% - 14px), 28% calc(100% - 6px), 26% calc(100% - 15px), 24% calc(100% - 8px), 22% calc(100% - 17px), 20% calc(100% - 10px), 18% calc(100% - 13px), 16% calc(100% - 7px), 14% calc(100% - 16px), 12% calc(100% - 9px), 10% calc(100% - 14px), 8% calc(100% - 11px), 6% calc(100% - 15px), 4% calc(100% - 8px), 2% calc(100% - 12px), 1% calc(100% - 10px), 0 calc(100% - 14px))'
            }}
          >
            <div className="max-w-7xl mx-auto px-4">
              <div className="flex items-center justify-between">
                {/* Logo/Brand */}
                <motion.button
                  onClick={() => scrollToSection('home')}
                  className="flex items-center gap-3 group"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <div className="w-12 h-12 border-4 border-black bg-black flex items-center justify-center">
                    <span className="text-white text-2xl" style={{ fontFamily: "'Playfair Display', serif", fontWeight: 900 }}>
                      PS
                    </span>
                  </div>
                  <div className="hidden sm:block">
                    <div className="text-xl tracking-tight leading-none" style={{ fontFamily: "'Playfair Display', serif", fontWeight: 900 }}>
                      PUVINTHAR STEPHEN
                    </div>
                    <div className="text-xs tracking-[0.2em]" style={{ fontFamily: "'Old Standard TT', serif" }}>
                      DATA ENGINEER
                    </div>
                  </div>
                </motion.button>

                {/* Desktop Navigation */}
                <div className="hidden md:flex items-center gap-1">
                  {navItems.map((item, index) => (
                    <motion.button
                      key={item.id}
                      onClick={() => scrollToSection(item.id)}
                      initial={{ opacity: 0, y: -20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.4, delay: 0.3 + index * 0.1 }}
                      className={`relative px-4 py-2 text-sm tracking-wider transition-all ${
                        activeSection === item.id
                          ? 'text-black'
                          : 'text-gray-600 hover:text-black'
                      }`}
                      style={{ fontFamily: "'Old Standard TT', serif" }}
                    >
                      {item.label}
                      {activeSection === item.id && (
                        <motion.div
                          layoutId="activeSection"
                          className="absolute bottom-0 left-0 right-0 h-1 bg-black"
                          transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                        />
                      )}
                      <motion.div
                        className="absolute inset-0 border-2 border-black opacity-0 hover:opacity-100 transition-opacity"
                        whileHover={{ scale: 1.05 }}
                      />
                    </motion.button>
                  ))}
                </div>

                {/* Mobile Menu Button */}
                <motion.button
                  onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                  className="md:hidden w-12 h-12 border-4 border-black bg-black text-white flex items-center justify-center hover:bg-white hover:text-black transition-colors"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                </motion.button>
              </div>
            </div>
          </div>

          {/* Shadow underneath torn edge */}
          <div className="absolute -bottom-2 left-0 right-0 h-2 bg-gradient-to-b from-black/20 to-transparent pointer-events-none" />
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            className="fixed top-20 right-0 bottom-0 w-full max-w-sm bg-[#f5f1e8] border-l-8 border-black z-40 md:hidden overflow-y-auto"
          >
            <div className="p-6">
              <div className="border-b-4 border-black pb-4 mb-6">
                <h3 className="text-3xl tracking-tight" style={{ fontFamily: "'Playfair Display', serif", fontWeight: 900 }}>
                  MENU
                </h3>
              </div>
              
              <nav className="space-y-2">
                {navItems.map((item, index) => (
                  <motion.button
                    key={item.id}
                    onClick={() => scrollToSection(item.id)}
                    initial={{ opacity: 0, x: 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3, delay: index * 0.1 }}
                    className={`w-full text-left px-6 py-4 border-4 border-black transition-all ${
                      activeSection === item.id
                        ? 'bg-black text-white'
                        : 'bg-white text-black hover:bg-black hover:text-white'
                    }`}
                  >
                    <span className="text-xl tracking-wider" style={{ fontFamily: "'Old Standard TT', serif" }}>
                      {item.label}
                    </span>
                  </motion.button>
                ))}
              </nav>

              <div className="mt-8 border-t-4 border-black pt-6">
                <div className="border-4 border-black bg-red-700 text-white p-4 text-center">
                  <p className="text-sm tracking-[0.3em]" style={{ fontFamily: "'Old Standard TT', serif" }}>
                    ★ ANNAMALAI UNIVERSITY ★
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsMobileMenuOpen(false)}
            className="fixed inset-0 bg-black/50 z-30 md:hidden"
          />
        )}
      </AnimatePresence>
    </>
  );
}
