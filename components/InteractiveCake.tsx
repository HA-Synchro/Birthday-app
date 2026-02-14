
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export const InteractiveCake: React.FC = () => {
  const [blown, setBlown] = useState(false);

  return (
    <div className="flex flex-col items-center justify-center p-8 bg-white/40 rounded-3xl backdrop-blur-sm border-2 border-sky-100 shadow-xl">
      <div className="relative cursor-pointer" onClick={() => setBlown(!blown)}>
        {/* Base of Cake */}
        <div className="w-48 h-24 bg-sky-200 rounded-t-xl relative overflow-hidden border-b-4 border-sky-300">
           <div className="absolute top-4 left-0 right-0 h-4 bg-white/50"></div>
           <div className="absolute top-12 left-0 right-0 h-4 bg-white/50"></div>
        </div>
        
        {/* Candles */}
        <div className="absolute -top-12 left-1/2 -translate-x-1/2 flex gap-4">
          {[1, 2, 3].map((i) => (
            <div key={i} className="relative w-2 h-12 bg-pink-400 rounded-full">
              <AnimatePresence>
                {!blown && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0 }}
                    className="absolute -top-4 left-1/2 -translate-x-1/2 w-4 h-6 bg-yellow-400 rounded-full animate-pulse origin-bottom shadow-[0_0_15px_rgba(250,204,21,0.8)]"
                  />
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
      
      <p className="mt-8 text-sky-800 font-bold text-lg">
        {blown ? "Yay! Make a wish! ✨" : "Tap the cake to blow out candles! 🎂"}
      </p>
      
      {blown && (
        <button 
          onClick={() => setBlown(false)}
          className="mt-4 px-4 py-2 bg-sky-500 text-white rounded-full text-sm hover:bg-sky-600 transition-colors"
        >
          Relight candles
        </button>
      )}
    </div>
  );
};
