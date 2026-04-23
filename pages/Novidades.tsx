import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { ProductListWithFilter } from '../components/ProductListWithFilter';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

const newProducts = [
  { id: 1, name: 'Future Tech Hoodie', price: 299.90, category: 'Moletons', image: 'hoodie fashion', tag: 'Novo' },
  { id: 2, name: 'Cyber Jogger Pants', price: 249.90, category: 'Calças', image: 'modern pants', tag: 'Novo' },
  { id: 3, name: 'Minimal Tech Tee', price: 149.90, category: 'Camisetas', image: 'minimal tshirt', tag: 'Novo' },
  { id: 4, name: 'Urban Jacket', price: 449.90, category: 'Jaquetas', image: 'urban jacket', tag: 'Novo' },
  { id: 5, name: 'Street Cap', price: 99.90, category: 'Acessórios', image: 'street cap', tag: 'Novo' },
  { id: 6, name: 'Tech Cargo', price: 329.90, category: 'Calças', image: 'cargo pants', tag: 'Novo' },
  { id: 7, name: 'Future Tech Hoodie', price: 299.90, category: 'Moletons', image: 'hoodie fashion', tag: 'Novo' },
  { id: 8, name: 'Cyber Jogger Pants', price: 249.90, category: 'Calças', image: 'modern pants', tag: 'Novo' },
  { id: 9, name: 'Minimal Tech Tee', price: 149.90, category: 'Camisetas', image: 'minimal tshirt', tag: 'Novo' }
];

export function Novidades() {
  return (
    <div className="pt-24 min-h-screen bg-white">
      {/* Hero Banner */}
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden mb-16">
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1758520387756-c96a334eddc4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYXNoaW9uJTIwbmV3JTIwYXJyaXZhbHN8ZW58MXx8fHwxNzYyOTA5MTk0fDA&ixlib=rb-4.1.0&q=80&w=1080"
          alt="Novidades"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-black/30" />
        
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative z-10 text-center text-white px-6"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2 }}
            className="inline-flex items-center gap-2 px-4 py-2 bg-white/20 backdrop-blur-xl border border-white/30 rounded-full mb-6"
          >
            <Sparkles className="w-4 h-4" />
            <span className="text-sm">Recém-Chegados</span>
          </motion.div>
          
          <h1 className="text-5xl md:text-8xl mb-6">
            NOVIDADES
          </h1>
          <p className="text-xl md:text-2xl text-gray-200 max-w-2xl mx-auto">
            As últimas tendências da temporada acabaram de chegar
          </p>
        </motion.div>
      </section>

      {/* Filtered products */}
      <ProductListWithFilter
        products={newProducts}
        categories={['Todos', 'Moletons', 'Calças', 'Camisetas', 'Jaquetas']}
      />
    </div>
  );
}
