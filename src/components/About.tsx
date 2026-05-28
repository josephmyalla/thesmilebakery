import { motion } from 'framer-motion';
import { MapPin, Clock, Users, Sparkles } from 'lucide-react';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
      delayChildren: 0.3,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8 },
  },
};

export default function About() {
  return (
    <section id="about" className="py-20 px-4 sm:px-6 lg:px-8 bg-white relative">
      
       <div className="pointer-events-none absolute inset-0 overflow-hidden">
            <div className="absolute -top-40 -left-40 h-96 w-96 rounded-full bg-orange-600/30 blur-3xl"></div>
            <div className="absolute top-1/3 -right-20 h-96 w-96 rounded-full bg-fuchsia-500/20 blur-3xl"></div>
            <div className="absolute bottom-0 left-1/3 h-80 w-80 rounded-full bg-orange-500/20 blur-3xl"></div>
            <div className="absolute inset-0 opacity-[0.15] bg-[radial-gradient(#000000,transparent_2px)] bg-size-[18px_18px]"></div>
      </div>
      
      <div className="container mx-auto max-w-6xl">
        
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl sm:text-6xl font-display font-bold text-brown-900 mb-4 bg-linear-to-r from-red-600 to-blue-400 text-transparent bg-clip-text">
            About Smile Bakery
          </h2>
          <div className="w-20 h-1 bg-linear-to-r from-orange-300 to-orange-100 mx-auto rounded-full"></div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left side - Content */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="space-y-6"
          >
            <motion.p
              variants={itemVariants}
              className="text-lg text-gray-700 leading-relaxed font-body"
            >
              Welcome to Smile Bakery, your favorite local bakery in <span className="text-orange-700 font-semibold">Mbweni</span>. We've been spreading joy through our delicious, freshly-made snacks for years, serving our wonderful community with pride and passion.
            </motion.p>

            <motion.p
              variants={itemVariants}
              className="text-lg text-gray-700 leading-relaxed font-body"
            >
              Every snack we create is crafted with love and the finest local ingredients. From traditional favorites to new delights, we ensure that every bite brings a smile to your face.
            </motion.p>

            {/* Key stats */}
            <motion.div
              variants={itemVariants}
              className="grid grid-cols-3 gap-4 my-8"
            >
              {[
                { icon: Users, label: 'Happy Customers', value: '1000+' },
                { icon: Sparkles, label: 'Years Active', value: '5+' },
                { icon: Clock, label: 'Fresh Daily', value: '100%' },
              ].map((stat, idx) => (
                <div key={idx} className="bg-cream-100 rounded-lg p-4 text-center hover:bg-warm-100 transition-colors duration-300">
                  <stat.icon className="w-6 h-6 text-orange-600 mx-auto mb-2" />
                  <p className="text-sm text-gray-600">{stat.label}</p>
                  <p className="text-2xl font-bold text-orange-600">{stat.value}</p>
                </div>
              ))}
            </motion.div>

            <motion.blockquote
              variants={itemVariants}
              className="border-l-4 border-orange-500 pl-6 py-4 italic text-gray-700 bg-orange-50 rounded-r-lg"
            >
              "I enjoyed every bite I purchased" - Prince
            </motion.blockquote>
          </motion.div>

          {/* Right side - Visual */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="bg-linear-to-br from-orange-200 to-purple-100 rounded-3xl p-8 shadow-warm-lg">
              <div className="bg-white rounded-2xl p-6 shadow-inner">
                <div className="space-y-4">
                  <div className="flex items-start gap-4">
                    <MapPin className="w-6 h-6 text-warm-600 shrink-0 mt-1" />
                    <div>
                      <h3 className="font-semibold text-gray-900 text-lg">Our Location</h3>
                      <p className="text-gray-600">Mbweni, Dar es salaam, Tanzania</p>
                      <p className="text-sm text-gray-500 mt-1">Serving delicious local snacks to the community</p>
                    </div>
                  </div>
                  <div className="border-t border-cream-200 pt-4">
                    <h3 className="font-semibold text-gray-900 mb-3">What We Offer</h3>
                    <ul className="space-y-2 text-gray-700">
                      <li className="flex items-center gap-2">
                        <span className="w-2 h-2 bg-orange-600 rounded-full"></span>
                        Fresh Local Snacks
                      </li>
                      <li className="flex items-center gap-2">
                        <span className="w-2 h-2 bg-orange-600 rounded-full"></span>
                        Affordable Prices
                      </li>
                      <li className="flex items-center gap-2">
                        <span className="w-2 h-2 bg-orange-600 rounded-full"></span>
                        Handcrafted Quality
                      </li>
                      <li className="flex items-center gap-2">
                        <span className="w-2 h-2 bg-orange-600 rounded-full"></span>
                        Professional Catering
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>

            {/* Floating decoration */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
              className="absolute -top-6 -right-6 w-32 h-32 text-6xl opacity-10"
            >
              🥐
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
