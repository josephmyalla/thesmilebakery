import { motion } from 'framer-motion';
import { reviews } from '../utils/data';
import { ReviewCard,ReviewCard2 } from './reusables/ReviewCards';
import { StarRating } from './reusables/StartRating';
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

const itemVariants = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.6 },
  },
};

export default function Reviews() {
  return (
    <section id="reviews" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="container mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl sm:text-6xl font-display font-bold text-brown-900 mb-4 bg-linear-to-r from-red-600 to-blue-400 text-transparent bg-clip-text">
            What Our Customers Say
          </h2>
          <p className="text-xl text-gray-600 mb-6">
            Real reviews from real customers who love our snacks
          </p>
          <div className="w-20 h-1 bg-linear-to-r from-warm-500 to-cream-400 mx-auto rounded-full"></div>
        </motion.div>

        {/* Featured reviews at top */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-12 grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          {/* Top review 1 */}
           <ReviewCard {...reviews[0]} />

          {/* Top review 2 */}
            <ReviewCard {...reviews[4]} />
        </motion.div>

        {/* All reviews grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {reviews.slice(2).map((review) => (
            <ReviewCard2 {...review}/>
          ))}
        </motion.div>

        {/* Service improvement notice */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          viewport={{ once: true }}
          className="mt-16 bg-linear-to-r from-gray-100 to-orange-200 rounded-2xl p-8 text-center border-l-2 border-orange-500"
        >
          <h3 className="text-2xl font-display font-bold text-brown-900 mb-3">
            🌟 Service Excellence
          </h3>
          <p className="text-gray-700 mb-4">
            We're committed to continuous improvement. While we're known for our exceptional products, we've been working hard to ensure every customer experience is outstanding. Your feedback helps us serve you better!
          </p>
          <div className="inline-block px-6 py-2 bg-white rounded-full text-warm-600 font-semibold">
            Quality First, Always
          </div>
        </motion.div>

        {/* Rating summary */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.8 }}
          viewport={{ once: true }}
          className="mt-12 grid grid-cols-3 gap-4 text-center"
        >
          <div className="bg-cream-50 rounded-lg p-6">
            <p className="text-4xl font-bold text-orange-900 mb-2">4.8</p>
            <p className="text-gray-600 font-medium">Average Rating</p>
            <StarRating rating={5}/>
          </div>
          <div className="bg-cream-50 rounded-lg p-6">
            <p className="text-4xl font-bold text-orange-900 mb-2">6</p>
            <p className="text-gray-600 font-medium">Recent Reviews</p>
            <p className="text-orange-800 text-sm mt-2 font-bold">⭐ All Positive</p>
          </div>
          <div className="bg-cream-50 rounded-lg p-6">
            <p className="text-4xl font-bold text-orange-900 mb-2">100%</p>
            <p className="text-gray-600 font-medium">Quality Focused</p>
            <p className="text-orange-800 text-sm mt-2 font-bold">Great Products</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
