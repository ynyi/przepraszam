/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Heart, Flower2, Sparkles } from 'lucide-react';

// --- Komponent z pływającymi dekoracjami w tle ---
const FloatingDecorations = () => {
  const [elements, setElements] = useState<{ id: number; x: number; y: number; size: number; type: number; delay: number; duration: number }[]>([]);

  useEffect(() => {
    // Generowanie losowych elementów (kwiatki, serduszka, iskierki)
    const newElements = Array.from({ length: 25 }).map((_, i) => ({
      id: i,
      x: Math.random() * 100, // % szerokości
      y: Math.random() * 100, // % wysokości
      size: Math.random() * 20 + 15, // rozmiar 15-35px
      type: Math.floor(Math.random() * 3), // 0, 1, 2
      delay: Math.random() * 5,
      duration: Math.random() * 10 + 10, // 10-20s
    }));
    setElements(newElements);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {elements.map((el) => {
        const Icon = el.type === 0 ? Heart : el.type === 1 ? Flower2 : Sparkles;
        const colorClass = el.type === 0 ? 'text-rose-400' : el.type === 1 ? 'text-pink-400' : 'text-fuchsia-300';
        
        return (
          <motion.div
            key={el.id}
            className={`absolute ${colorClass} opacity-40`}
            initial={{ x: `${el.x}vw`, y: '110vh', rotate: 0 }}
            animate={{ 
              x: [`${el.x}vw`, `${el.x + (Math.random() * 10 - 5)}vw`, `${el.x}vw`],
              y: '-10vh', 
              rotate: 360 
            }}
            transition={{
              duration: el.duration,
              repeat: Infinity,
              delay: el.delay,
              ease: "linear"
            }}
            style={{ width: el.size, height: el.size }}
          >
            <Icon size={el.size} fill={el.type === 0 ? "currentColor" : "none"} />
          </motion.div>
        );
      })}
    </div>
  );
};

// --- Komponent pojedynczej interaktywnej karty ---
const InteractiveCard = ({ imageUrl, index }: { imageUrl: string; index: number }) => {
  const [step, setStep] = useState(0);

  const handleClick = () => {
    if (step < 2) {
      setStep(step + 1);
    } else {
      setStep(0); // Opcjonalnie: reset po 3 kliknięciu
    }
  };

  // Warianty animacji dla efektu "tasowania / obrotu"
  const variants = {
    initial: { rotateY: 90, opacity: 0, scale: 0.8 },
    animate: { rotateY: 0, opacity: 1, scale: 1, transition: { type: 'spring', stiffness: 200, damping: 20 } },
    exit: { rotateY: -90, opacity: 0, scale: 0.8, transition: { duration: 0.2 } }
  };

  return (
    <motion.div 
      className="relative w-full max-w-[320px] aspect-[4/5] cursor-pointer perspective-1000 z-10 mx-auto"
      onClick={handleClick}
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.2 + 0.5, duration: 0.8, type: 'spring' }}
      whileHover={{ scale: 1.02, y: -5 }}
    >
      <AnimatePresence mode="wait">
        {step === 0 && (
          <motion.div
            key="step0"
            variants={variants}
            initial="initial"
            animate="animate"
            exit="exit"
            className="absolute inset-0 bg-white rounded-2xl shadow-xl flex flex-col items-center justify-center border-4 border-pink-100 p-6 text-center"
          >
            <Heart className="w-16 h-16 text-rose-400 mb-4 animate-pulse" fill="currentColor" />
            <p className="font-handwriting text-3xl text-rose-500">Kliknij mnie...</p>
          </motion.div>
        )}

        {step === 1 && (
          <motion.div
            key="step1"
            variants={variants}
            initial="initial"
            animate="animate"
            exit="exit"
            className="absolute inset-0 bg-white rounded-2xl shadow-xl border-4 border-pink-200 overflow-hidden"
          >
            {/* Zmień 'src' na URL swojego zdjęcia kotka */}
            <img 
              src={imageUrl} 
              alt="Kotek" 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </motion.div>
        )}

        {step === 2 && (
          <motion.div
            key="step2"
            variants={variants}
            initial="initial"
            animate="animate"
            exit="exit"
            className="absolute inset-0 bg-gradient-to-br from-rose-100 to-pink-50 rounded-2xl shadow-xl flex flex-col items-center justify-center border-4 border-rose-200 p-8 text-center"
          >
            <Flower2 className="w-12 h-12 text-rose-500 mb-4" />
            <p className="font-handwriting text-3xl md:text-4xl text-rose-700 leading-tight">
              Przepraszam Wika, nie wiem jak przeprosić słownie a czuję sie źle więc zrobiłem dla ciebie strone 🥺
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default function App() {
  // Ścieżki do lokalnych plików ze zdjęciami (muszą znajdować się w folderze "public")
  const catImages = [
    "/cat1.jpg",
    "/cat2.jpg",
    "/cat3.jpg"
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-pink-50 via-rose-50 to-pink-100 flex flex-col items-center py-12 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      <FloatingDecorations />
      
      <motion.div 
        className="z-10 text-center max-w-4xl mx-auto mb-16 mt-8"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1, type: 'spring', bounce: 0.4 }}
      >
        <h1 className="font-handwriting text-6xl md:text-8xl text-rose-600 drop-shadow-sm mb-4">
          Przepraszam z całego serduszka &lt;3
        </h1>
        <p className="text-rose-400 font-medium text-lg md:text-xl tracking-wide">
          (klikaj w karteczki poniżej)
        </p>
      </motion.div>

      <div className="z-10 w-full max-w-6xl grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-6 lg:gap-12">
        {catImages.map((url, index) => (
          <InteractiveCard key={index} imageUrl={url} index={index} />
        ))}
      </div>
    </div>
  );
}
