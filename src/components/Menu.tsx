import { motion } from 'framer-motion';
import { SnackCard } from './reusables/SnackCard';
import { snacks } from '../utils/data';
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
};


export default function Menu() {
  return (
    <section id="menu" className="py-20 px-4 sm:px-6 lg:px-8 bg-linear-to-b from-orange-100 via-orange-300 to-white
    border-b border-dashed border-orange-200
    ">
      <div className="container mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl sm:text-6xl font-display font-bold text-brown-900 mb-4 bg-linear-to-r from-red-600 to-blue-400 text-transparent bg-clip-text">
            Our Snacks
          </h2>
          <p className="text-xl text-gray-600 mb-6">
            Fresh, delicious, and affordable treats made with love
          </p>
          <div className="w-20 h-1 bg-linear-to-r from-warm-500 to-cream-400 mx-auto rounded-full"></div>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {snacks.map((snack) => (
            <SnackCard {...snack}/>
          ))}
        </motion.div>

        {/* Additional info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          viewport={{ once: true }}
          className="mt-16 bg-linear-to-r from-orange-100 to-orange-200 rounded-2xl p-8 text-center"
        >
          <p className="text-gray-700 text-lg font-medium mb-4">
            💰 Great Snacks at Affordable Prices 💰
          </p>
          <p className="text-gray-600">
            All our snacks are freshly made daily using quality ingredients. Prices are very affordable, and we offer professional catering services for your events!
          </p>
        </motion.div>
      </div>
    </section>
  );
}
