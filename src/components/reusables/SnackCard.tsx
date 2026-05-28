import { motion } from 'framer-motion';
export interface snackProps {
    id:number;
    name:string;
    description:string;
    snackImage:string,
    price:string;
    popular: boolean,
}
const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6 },
  },
};


export const SnackCard=({id,popular,snackImage,name,description,price}:snackProps)=>{
  return(
    <motion.div
              key={id}
              variants={itemVariants}
              whileHover={{ y: -10, transition: { duration: 0.3 } }}
              className="group relative"
            >
              <div className="h-full bg-white rounded-2xl overflow-hidden shadow-warm hover:shadow-warm-lg transition-all duration-300 border border-orange-50 hover:border-orange-200">
                <div className="absolute inset-0 bg-linear-to-tr  from-orange-800/15 via-transparent to-transparent rounded-2xl"></div>
                {/* Popular badge */}
                {popular && (
                  <div className="absolute top-4 right-4 bg-warm-500 text-white px-3 py-1 rounded-full text-xs font-semibold z-10">
                    Popular ⭐
                  </div>
                )}

                {/* Emoji background */}
                <div className="h-40 bg-linear-to-br from-warm-100 to-cream-100 flex items-center justify-center relative overflow-hidden">
                  <motion.div
                    animate={{ scale: [1, 1.1, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="text-7xl"
                  >
                    <img src={snackImage} alt={description}  className='w-full/2'/>
                  </motion.div>
                  <div className="absolute inset-0 bg-linear-to-t from-white/20 to-transparent"></div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3 className="text-2xl font-display font-bold text-brown-900 mb-2">
                    {name}
                  </h3>
                  <p className="text-gray-600 text-sm mb-4">
                    {description}
                  </p>
                  <div className="flex justify-between items-center">
                    <span className="text-warm-600 font-semibold">
                      {price}
                    </span>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="bg-warm-500 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-warm-600 transition-colors duration-300"
                    >
                      Order
                    </motion.button>
                  </div>
                </div>
              </div>
            </motion.div>
  )
}