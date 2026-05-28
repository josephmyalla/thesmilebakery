import { motion } from 'framer-motion';
import { Heart, MapPin, Award } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative min-h-screen bg-linear-to-br from-orange-100 via-yellow-50 to-purple-200 overflow-hidden pt-20">
      {/* Decorative elements */}
      <div className="absolute top-20 right-10 w-72 h-72 bg-warm-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-bounce-gentle"></div>
      <div className="absolute -bottom-8 left-20 w-72 h-72 bg-cream-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-bounce-gentle" style={{ animationDelay: '0.5s' }}></div>

      <div className="relative container mx-auto px-4 sm:px-6 lg:px-8 h-screen flex items-center justify-center">
        <div className="text-center max-w-4xl">
          {/* Floating icon */}
          <motion.div
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ type: 'spring', duration: 0.8 }}
            className="inline-block mb-6"
          >
            <div className="text-6xl">🥖</div>
          </motion.div>

          {/* Main heading */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="text-6xl sm:text-7xl md:text-8xl font-display font-bold mb-4 text-brown-900 leading-tight bg-linear-to-r from-red-600 to-blue-400 text-transparent bg-clip-text"
          >
            Smile Bakery
          </motion.h1>

          {/* Tagline */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="text-xl sm:text-2xl md:text-3xl font-light text-orange-800 mb-8 font-body"
          >
            Local Snacks, Great Taste, Affordable Prices
          </motion.p>

          {/* Three key benefits */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="flex flex-col sm:flex-row justify-center gap-6 sm:gap-10 mb-12"
          >
            <div className="flex items-center justify-center gap-2 text-orange-700">
              <Heart className="w-5 h-5 fill-current" />
              <span className="font-medium">Handcrafted</span>
            </div>
            <div className="flex items-center justify-center gap-2 text-orange-700">
              <Award className="w-5 h-5" />
              <span className="font-medium">Quality Assured</span>
            </div>
            <div className="flex items-center justify-center gap-2 text-orange-700">
              <MapPin className="w-5 h-5" />
              <span className="font-medium">Local Pride</span>
            </div>
          </motion.div>

          {/* CTA Button */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.8 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          >
            <button className="btn-glow px-8 py-4 bg-orange-700 hover:bg-warm-600 text-white font-semibold rounded-full transition-all duration-300 shadow-warm-lg hover:shadow-warm-lg transform hover:scale-105">
              Visit Us Today
            </button>
            <button className="px-8 py-4 border-2 border-orange-800 text-orange-800 font-semibold rounded-full hover:bg-orange-50 transition-all duration-300">
              View Menu
            </button>
          </motion.div>

          {/* Scroll indicator */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2, duration: 0.8 }}
            className="absolute bottom-10 left-1/2 transform -translate-x-1/2"
          >
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="text-orange-600"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
              </svg>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
