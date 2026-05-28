import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Hero from './components/Hero';
import About from './components/About';
import Menu from './components/Menu';
import Reviews from './components/Reviews';
import CTA from './components/CTA';
import Footer from './components/Footer';
import ChatBot from './components/ChatBot';
import ProductPage from './components/ProductPage';

function App() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-white overflow-x-hidden">
      {/* Navigation */}
      <motion.nav
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className={`fixed top-0 left-0 right-0 z-30 transition-all duration-300 ${
          isScrolled
            ? 'bg-white/95 backdrop-blur-md shadow-warm py-4'
            : 'bg-transparent py-6'
        }`}
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Logo */}
          <motion.a
            href="#"
            whileHover={{ scale: 1.05 }}
            className="flex items-center gap-2 z-40"
          >
            <span className="text-3xl">🥖</span>
            <span className={`font-display font-bold text-2xl transition-colors duration-300 ${
              isScrolled ? 'text-orange-900' : 'text-white'
            }`}>
              Smile Bakery
            </span>
          </motion.a>

          {/* Menu Links */}
          <div className="hidden md:flex items-center gap-8">
            {['About', 'Menu', 'Reviews'].map((item) => (
              <motion.a
                key={item}
                href={`#${item.toLowerCase()}`}
                whileHover={{ scale: 1.1 }}
                className={`font-medium transition-colors duration-300 ${
                  isScrolled
                    ? 'text-brown-900 hover:text-warm-600'
                    : 'text-white hover:text-warm-200'
                }`}
              >
                {item}
              </motion.a>
            ))}
          </div>

          {/* CTA Button */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className={`hidden sm:block px-6 py-2 rounded-full font-semibold transition-all duration-300 ${
              isScrolled
                ? 'bg-orange-500 text-white hover:bg-orange-600'
                : 'bg-white text-warm-600 hover:bg-cream-50'
            }`}
          >
            Order Now
          </motion.button>

          {/* Mobile menu button */}
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            className={`md:hidden text-2xl ${
              isScrolled ? 'text-brown-900' : 'text-white'
            }`}
          >
            ☰
          </motion.button>
        </div>
      </motion.nav>

      {/* Main Content */}
      <main>
        <Hero />
        <About />
        <Menu />
        <Reviews />
        <CTA />
      </main>

      {/* Footer */}
      <Footer />

      {/* Chat Bot */}
      <ChatBot />

      {/* Scroll to top button */}
      <motion.button
        initial={{ opacity: 0, y: 20 }}
        animate={isScrolled ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
        transition={{ duration: 0.3 }}
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className="fixed bottom-6 left-6 bg-warm-500 hover:bg-warm-600 text-white rounded-full w-12 h-12 flex items-center justify-center shadow-warm-lg transition-colors duration-300 z-30"
        style={{ pointerEvents: isScrolled ? 'auto' : 'none' }}
      >
        <svg
          className="w-6 h-6"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M5 10l7-7m0 0l7 7m-7-7v18"
          />
        </svg>
      </motion.button>
    </div>
  );
}

export default App;
