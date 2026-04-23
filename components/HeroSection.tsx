import { motion, MotionValue } from 'framer-motion';
import { useEffect, useState } from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface HeroSectionProps {
  // Accept either a MotionValue or a plain number so the caller can pass static values
  contentOpacity: MotionValue<number> | number;
  contentScale: MotionValue<number> | number;
  imageOpacity?: MotionValue<number> | number;
}

const words = ['ESTILO', 'FUTURO', 'INOVAÇÃO', 'EXCLUSIVO'];

export function HeroSection({ contentOpacity, contentScale, imageOpacity }: HeroSectionProps) {
  const [currentWordIndex, setCurrentWordIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentWordIndex((prev) => (prev + 1) % words.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20 bg-gradient-to-b from-white via-purple-50/20 to-white">
      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Grid Pattern */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(139,92,246,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(139,92,246,0.05)_1px,transparent_1px)] bg-[size:100px_100px] [mask-image:radial-gradient(ellipse_80%_80%_at_50%_50%,black,transparent)]" />
        
        {/* Gradient Orbs */}
        <motion.div
          animate={{
            x: [0, 100, 0],
            y: [0, -100, 0],
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: 'linear',
          }}
          className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-300/20 rounded-full blur-[120px]"
        />
        <motion.div
          animate={{
            x: [0, -100, 0],
            y: [0, 100, 0],
            scale: [1, 1.3, 1],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: 'linear',
          }}
          className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-pink-300/20 rounded-full blur-[120px]"
        />
      </div>

      <motion.div
        // cast to any so motion accepts either MotionValue or plain number
        style={{ opacity: (contentOpacity as any), scale: (contentScale as any) }}
        className="relative z-10 max-w-7xl mx-auto px-6 text-center"
      >
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="inline-flex items-center gap-2 px-4 py-2 bg-purple-100 border border-purple-300 rounded-full mb-8"
        >
          <Sparkles className="w-4 h-4 text-purple-600" />
          <span className="text-sm text-purple-900">Nova Coleção 2025</span>
        </motion.div>

        {/* Main Heading with Animated Word */}
        <div className="mb-6">
          <motion.h1
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-5xl md:text-8xl mb-4 text-gray-900"
          >
            DESCUBRA O
          </motion.h1>
          
          <div className="relative h-24 md:h-40 overflow-hidden">
            <motion.div
              key={currentWordIndex}
              initial={{ y: 100, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -100, opacity: 0 }}
              transition={{ duration: 0.5 }}
              className="absolute inset-0 flex items-center justify-center"
            >
              <h1 className="text-6xl md:text-9xl text-transparent bg-clip-text bg-gradient-to-r from-purple-600 via-pink-600 to-purple-600 bg-[length:200%_auto] animate-gradient">
                {words[currentWordIndex]}
              </h1>
            </motion.div>
          </div>
        </div>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="text-xl md:text-2xl text-gray-600 mb-12 max-w-3xl mx-auto"
        >
          Roupas que transcendem o presente. Tecnologia e design em perfeita harmonia
          para criar o guarda-roupa do amanhã.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-20"
        >
          <Link to="/colecoes">
            <motion.button
              whileHover={{ scale: 1.05, boxShadow: '0 0 30px rgba(168, 85, 247, 0.3)' }}
              whileTap={{ scale: 0.95 }}
              className="group px-8 py-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-full flex items-center gap-2 hover:gap-4 transition-all"
            >
              Explorar Coleção
              <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
            </motion.button>
          </Link>
          
          <Link to="/lookbook">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 border border-gray-300 text-gray-900 rounded-full hover:bg-gray-100 transition-colors"
            >
              Ver Lookbook
            </motion.button>
          </Link>
        </motion.div>

        {/* Featured Image */}
        <motion.div
          // controlled by the passed imageOpacity (or fallback to contentOpacity)
          style={{ opacity: (imageOpacity ?? contentOpacity) as any }}
          className="relative max-w-4xl mx-auto"
        >
          <div className="relative rounded-3xl overflow-hidden border border-gray-200 shadow-2xl">
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1645457223071-f4c74d475e25?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYXNoaW9uJTIwbW9kZWwlMjB1cmJhbnxlbnwxfHx8fDE3NjI5MDY4NTh8MA&ixlib=rb-4.1.0&q=80&w=1080"
              alt="Featured Collection"
              className="w-full aspect-[16/9] object-cover"
            />
            
            {/* Floating Stats */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 1.2 }}
              className="absolute bottom-8 left-8 px-6 py-4 bg-white/90 backdrop-blur-xl rounded-2xl border border-gray-200"
            >
              <div className="text-3xl text-gray-900 mb-1">500+</div>
              <div className="text-sm text-gray-600">Produtos Exclusivos</div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 1.4 }}
              className="absolute bottom-8 right-8 px-6 py-4 bg-white/90 backdrop-blur-xl rounded-2xl border border-gray-200"
            >
              <div className="text-3xl text-gray-900 mb-1">100%</div>
              <div className="text-sm text-gray-600">Sustentável</div>
            </motion.div>
          </div>

          {/* Glow Effect */}
          <div className="absolute -inset-[2px] bg-gradient-to-r from-purple-400 via-pink-400 to-purple-400 rounded-3xl blur-2xl opacity-20 -z-10" />
        </motion.div>
      </motion.div>
      {/* Scroll indicator removed per UX request (was a mouse-like decorative element) */}

      {/* CSS Animation for gradient text */}
      <style>{`
        @keyframes gradient {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        .animate-gradient {
          animation: gradient 3s ease infinite;
        }
      `}</style>
    </section>
  );
}