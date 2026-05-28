import { motion } from 'framer-motion';
import { StarRating } from './StartRating';
export interface reviewsProps {
    
    id?: number;
    text?: string;
    author?: string;
    rating?:any;
    verified?:boolean,
    category?: string;
    
}

const itemVariants = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.6 },
  },
};

export const ReviewCard =({id,author,category,text,rating,verified}:reviewsProps)=>{
    return(
                  <motion.div
                    key={id}
                    whileHover={{ y: -5 }}
                    className="bg-linear-to-br from-orange-100 via-purple-100 to-orange-200 rounded-2xl p-8 border-2 border-orange-400 shadow-warm"
                  >
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h3 className="text-lg font-display font-bold text-brown-900">
                          {author}
                        </h3>
                       {verified && <p className="text-sm text-gray-600">Verified {category}</p>}
                      </div>
                      <div className="text-4xl">😊</div>
                    </div>
                    <p className="text-gray-700 mb-4 italic">
                      {text}
                    </p>
                    <StarRating rating={rating} />
                  </motion.div>
    )
}

export const ReviewCard2 =({id,author,category,text,rating}:reviewsProps)=>{
  return(            <motion.div
                key={id}
                variants={itemVariants}
                whileHover={{ y: -5 }}
                className="bg-white rounded-xl border border-orange-50 hover:border-orange-200 p-6 shadow-sm hover:shadow-warm transition-all duration-300"
              >
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <h3 className="font-semibold text-gray-900">
                      {author}
                    </h3>
                    <p className="text-xs text-gray-500">{category}</p>
                  </div>
                </div>
                <p className="text-gray-700 text-sm mb-4 line-clamp-3">
                  "{text}"
                </p>
                <div className="flex justify-between items-center">
                  <StarRating rating={rating} />
                  <span className="text-xs text-warm-600 font-medium">
                    {rating}/5
                  </span>
                </div>
          </motion.div>)
}