import { motion } from 'framer-motion';
import { MapPin, Phone, Clock } from 'lucide-react';

export default function CTA() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-linear-to-b from-orange-300 to-orange-900">
      <div className="container mx-auto max-w-6xl">
        {/* Main CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="bg-linear-to-br from-warm-500 via-warm-600 to-brown-700 rounded-3xl p-8 sm:p-12 md:p-16 text-white overflow-hidden relative"
        >
          {/* Background decorations */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full -mr-40 -mt-40"></div>
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-white/10 rounded-full -ml-40 -mb-40"></div>

          <div className="relative z-10 text-center">
            <motion.h2
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: 0.2, duration: 0.8 }}
              className="text-4xl sm:text-5xl md:text-6xl font-display font-bold mb-6"
            >
              Ready for a Sweet Experience?
            </motion.h2>

            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="text-xl sm:text-2xl mb-10 text-warm-100 font-light"
            >
              Visit Smile Bakery today and enjoy the best local snacks in Mbweni
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10"
            >
              <div className="bg-white/20 backdrop-blur-sm rounded-xl p-6 hover:bg-white/30 transition-colors">
                <MapPin className="w-8 h-8 mb-3 mx-auto" />
                <p className="font-semibold mb-1">Visit Us</p>
                <p className="text-sm text-warm-100">Mbweni, Dar es salaam, Tanzania</p>
              </div>
              <div className="bg-white/20 backdrop-blur-sm rounded-xl p-6 hover:bg-white/30 transition-colors">
                <Clock className="w-8 h-8 mb-3 mx-auto" />
                <p className="font-semibold mb-1">Open Daily</p>
                <p className="text-sm text-warm-100">Fresh snacks every day</p>
              </div>
              <div className="bg-white/20 backdrop-blur-sm rounded-xl p-6 hover:bg-white/30 transition-colors">
                <Phone className="w-8 h-8 mb-3 mx-auto" />
                <p className="font-semibold mb-1">Contact</p>
                <p className="text-sm text-warm-100">Ask for catering services</p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.8 }}
              className="flex flex-col sm:flex-row gap-4 justify-center items-center"
            >
            <button className="px-8 py-4 border-2 border-white text-white font-semibold rounded-full hover:bg-white/10 transition-colors duration-300">
                Chat with Us
              </button>
            </motion.div>
          </div>
        </motion.div>

        {/* Info cards below */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.8 }}
          viewport={{ once: true }}
          className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-8"
        >
          {/* Left card */}
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 hover:bg-white/20 transition-colors">
            <h3 className="text-2xl font-display font-bold text-white mb-4">
              🎉 Special Services
            </h3>
            <ul className="space-y-3 text-gray-100">
              <li className="flex items-start gap-3">
                <span className="text-orange-500 mt-1">✓</span>
                <span>Professional catering for events and celebrations</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-orange-500 mt-1">✓</span>
                <span>Custom cakes and special orders</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-orange-500 mt-1">✓</span>
                <span>Bulk orders at great discounts</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-orange-500 mt-1">✓</span>
                <span>Fresh snacks made daily</span>
              </li>
            </ul>
          </div>

          {/* Right card */}
         <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 hover:bg-white/20 transition-colors">
            <h3 className="text-2xl font-display font-bold text-white mb-4">
              💬 Get in Touch
            </h3>
            <p className="text-gray-200 mb-6">
              Have questions? Want to place an order? Need catering services? Use our chat assistant or visit us in Mbweni!
            </p>
            <div className="bg-cream-50 rounded-xl p-4">
              <p className="font-semibold text-white mb-2">Why Choose Us?</p>
              <p className="text-sm text-gray-200">
                Quality products, affordable prices, friendly service, and a passion for making every customer smile. That's the Smile Bakery difference! 😊
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
