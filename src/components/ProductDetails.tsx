import { useState } from 'react';
import { ArrowLeft, Archive, ShoppingCart, ChevronRight, Heart } from 'lucide-react';
import { smilebakery1 } from '../assets';

const ProductPage = () => {
  const [quantity, setQuantity] = useState(1);

  const price = 8.50;
  const totalPrice = (price * quantity).toFixed(2);

  return (
    <div className="min-h-screen bg-linear-to-br from-amber-50 via-orange-50 to-stone-100">
      {/* Main Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 lg:py-10">
        
        {/* Navigation Bar */}
        <nav className="flex items-center justify-between mb-8 pb-4 border-b border-amber-200/50">
          <div className="flex items-center gap-6">
            <button className="group flex items-center gap-2 text-stone-600 hover:text-amber-700 transition-all duration-200">
              <ArrowLeft className="w-4 h-4 group-hover:-translate-x-0.5 transition-transform" />
              <span className="text-sm font-medium">Back</span>
            </button>
            <button className="flex items-center gap-2 text-stone-600 hover:text-amber-700 transition-colors">
              <Archive className="w-4 h-4" />
              <span className="text-sm font-medium">Archive</span>
            </button>
          </div>
          
          <div className="flex items-center gap-3">
            <div className="relative">
              <ShoppingCart className="w-5 h-5 text-stone-600 hover:text-amber-700 transition-colors cursor-pointer" />
              <span className="absolute -top-2 -right-2 bg-amber-600 text-white text-xs rounded-full w-4 h-4 flex items-center justify-center">
                2
              </span>
            </div>
          </div>
        </nav>

        {/* Product Grid */}
        <div className="flex flex-col">
          
          {/* Left Column - Product Image Gallery */}
          <div className="space-y-4">
            <div className="relative aspect-square rounded-2xl overflow-hidden bg-linear-to-br from-amber-100 to-orange-100 shadow-xl">
              <img 
                src={smilebakery1}
                alt="Artisan Sourdough Bread"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute top-4 left-4">
                <span className="bg-white/90 backdrop-blur-sm text-amber-800 text-xs font-semibold px-3 py-1.5 rounded-full shadow-sm">
                  Freshly Baked
                </span>
              </div>
              <button className="absolute bottom-4 right-4 bg-white/90 backdrop-blur-sm p-2 rounded-full shadow-md hover:bg-white transition-colors">
                <Heart className="w-5 h-5 text-stone-500 hover:text-rose-500 transition-colors" />
              </button>
            </div>
            {/* Fermentation Timeline */}
            <div className='flex flex-col gap-4'>
                <div className='flex flex-col gap-2 p-2'>
                 <p className='px-4 py-2 bg-blue-300 text-2xl text-black uppercase font-extrabold rounded-full w-fit tracking-wide'>Fermentation</p>
                 <p className='px-4 py-2 bg-black text-white text-2xl uppercase font-extrabold rounded-full w-fit tracking-wide'>Timeline</p>
                </div>

                <ol className="relative border-t border-orange-300 pl-6 space-y-6 flex justify-between items-center
                ">
                    {[{step:1,time:"08:00",name:"AUTOLYSE"},{step:2,time:"",name:""},{step:3,time:"",name:""},{step:4,time:"48H TOTAL",name:"COLD PROOF"}].map((_, idx) => {
                    
                      return (
                        <li key={idx} className="ml-2 relative last:-top-3 last:translate-x-6 nth-[2]:top-0
                        ">
                          <div className="absolute -left-8 top-0 h-2.5 w-2.5 -translate-y-1/2 rounded-full bg-orange-400"></div>
                        </li>
                      );
                    })}
                  </ol>
            </div>
            <div className="flex items-center justify-between">
                  {
                      [{step:1,time:"08:00",name:"AUTOLYSE"},{step:2,time:"",name:""},{step:3,time:"",name:""},{step:4,time:"48H TOTAL",name:"COLD PROOF"}].map((_, idx) => {
                        return(<div key={idx} className='flex flex-col items-center justify-center'>
                            <p>{_.time}</p>
                            <p>{_.name}</p>
                        </div>)
                      })
                  }
            </div>

            <div className='h-50 w-full translate-x-1 mt-10'>
                 <div className='border-t border-gray-900 flex flex-col w-1/3 mr-20 py-4'>
                  <p className='uppercase'>Ingredients</p>
                    <div className='flex gap-2 flex-wrap mt-8'>
                       {
                        ["T65 FLOUR","RYE STARTER","SEA SALT","SPRING WATER","85% HYDRATION"].map((ingredientItem,index)=>{
                           return( 
                           <div key={index} className='px-3 py-2 border border-black rounded-full text-base'>{ingredientItem}</div>
                           )
                        })
                       }
                    </div>
                 </div>

            </div>
            
          </div>

          {/* Right Column - Product Details */}
          <div className="space-y-6">
          {/* Quantity Selector */}
            <div className="flex items-center gap-6">
              <div className="flex items-center gap-3 bg-white rounded-lg border border-stone-200 p-1">
                <button 
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="w-8 h-8 rounded-md flex items-center justify-center text-stone-500 hover:bg-stone-100 transition-colors text-lg font-medium"
                >
                  −
                </button>
                <span className="w-8 text-center font-medium text-stone-800">{quantity}</span>
                <button 
                  onClick={() => setQuantity(quantity + 1)}
                  className="w-8 h-8 rounded-md flex items-center justify-center text-stone-500 hover:bg-stone-100 transition-colors text-lg font-medium"
                >
                  +
                </button>
              </div>
              <div className="text-stone-400 text-sm">
                {quantity} × TZS{price.toFixed(2)}
              </div>
            </div>

            {/* Add to Order Button */}
           <div className='flex items-center justify-center'>
             <button className="group w-3/4 bg-orange-400 hover:bg-amber-700 text-white py-6 rounded-xl font-medium text-lg transition-all duration-300 shadow-md hover:shadow-lg flex items-center justify-between px-6">
              <span className='uppercase tracking-wide'>Add to Order</span>
              <div className="flex items-center gap-3">
                <span className="font-mono">TZS {totalPrice}</span>
                <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </div>
            </button>            
           </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductPage;