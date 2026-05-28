import { motion } from 'framer-motion';
import { MapPin, Heart } from 'lucide-react';
import { facebook, instagram, twitter} from "../assets"

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#443031] text-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main footer content */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 py-12">
          {/* Brand */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="flex items-center gap-2 mb-4">
              <span className="text-3xl">🥖</span>
              <h3 className="text-2xl font-display font-bold text-warm-200">
                Smile Bakery
              </h3>
            </div>
            <p className="text-sm text-warm-300">
              Bringing joy through delicious local snacks since day one. Quality, affordability, and community are our core values.
            </p>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h4 className="text-lg font-semibold text-warm-200 mb-4">
              Quick Links
            </h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a
                  href="#about"
                  className="hover:text-warm-300 transition-colors"
                >
                  About Us
                </a>
              </li>
              <li>
                <a
                  href="#menu"
                  className="hover:text-warm-300 transition-colors"
                >
                  Our Menu
                </a>
              </li>
              <li>
                <a
                  href="#reviews"
                  className="hover:text-warm-300 transition-colors"
                >
                  Reviews
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-warm-300 transition-colors">
                  Catering
                </a>
              </li>
            </ul>
          </motion.div>

          {/* Location & Hours */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h4 className="text-lg font-semibold text-warm-200 mb-4">
              Location
            </h4>
            <div className="space-y-3 text-sm">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 mt-1 shrink-0 text-warm-400" />
                <div>
                  <p className="font-semibold text-warm-200">Mbweni</p>
                  <p className="text-warm-300">Dar es salaam</p>
                </div>
              </div>
              <p className="text-xs text-warm-400">
                Open daily for fresh snacks and catering services
              </p>
            </div>
          </motion.div>

          {/* Follow Us */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h4 className="text-lg font-semibold text-warm-200 mb-4">
              Follow Us
            </h4>
            <div className="flex gap-3 mb-6">
              {[
                { Icon: facebook, label: 'Facebook' },
                { Icon: instagram, label: 'Instagram' },
                { Icon: twitter, label: 'Twitter' },
              ].map(({ Icon, label }) => (
                <motion.a
                  key={label}
                  href="#"
                  whileHover={{ scale: 1.2, rotate: 5 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-10 h-10 rounded-full bg-warm-500 hover:bg-warm-400 flex items-center justify-center transition-colors"
                  aria-label={label}
                >
                   <img src={Icon} width={16} height={16} alt={label} />
                </motion.a>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Bottom section */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          viewport={{ once: true }}
          className="border-t border-brown-800 py-8"
        >
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-warm-400">
            <p>
              © {currentYear} Smile Bakery. All rights reserved.
            </p>
            <div className="flex gap-6">
              <a href="#" className="hover:text-warm-300 transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="hover:text-warm-300 transition-colors">
                Terms of Service
              </a>
              <a href="#" className="hover:text-warm-300 transition-colors">
                Contact
              </a>
            </div>
          </div>
        </motion.div>

        {/* Special message */}
        <motion.div
          initial={{ opacity: 0, y:10}}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center pb-8"
        >
          <p className="text-warm-400 italic">
            "Making smiles, one snack at a time" 😊
          </p>
        </motion.div>
      </div>
    </footer>
  );
}
