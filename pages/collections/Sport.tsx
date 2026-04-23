import { motion } from 'framer-motion';
import { ProductListWithFilter } from '../../components/ProductListWithFilter';
import { ImageWithFallback } from '../../components/figma/ImageWithFallback';

const sportProducts = [
  { id: 1, name: 'Future Tech Hoodie', price: 299.90, category: 'Moletons', image: 'hoodie fashion', tag: 'Novo' },
  { id: 2, name: 'Cyber Jogger Pants', price: 249.90, category: 'Calças', image: 'modern pants', tag: 'Destaque' },
  { id: 3, name: 'Tech Cargo', price: 329.90, category: 'Calças', image: 'cargo pants', tag: 'Best Seller' },
  { id: 4, name: 'Minimal Tech Tee', price: 149.90, category: 'Camisetas', image: 'minimal tshirt', tag: 'Novo' },
  { id: 5, name: 'Cyber Jogger Pants', price: 249.90, category: 'Calças', image: 'modern pants', tag: 'Destaque' },
  { id: 6, name: 'Future Tech Hoodie', price: 299.90, category: 'Moletons', image: 'hoodie fashion', tag: 'Novo' }
];

export function Sport() {
  return (
    <div className="pt-24 min-h-screen bg-white">
      {/* Hero Banner */}
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden mb-16">
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1679768763201-e07480531b49?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzcG9ydHN3ZWFyJTIwYXRobGV0aWN8ZW58MXx8fHwxNzYyOTA5MTk3fDA&ixlib=rb-4.1.0&q=80&w=1080"
          alt="Sport Collection"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-black/40" />
        
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative z-10 text-center text-white px-6"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2 }}
            className="inline-block px-4 py-2 bg-white/20 backdrop-blur-xl border border-white/30 rounded-full mb-6"
          >
            <span className="text-sm">Coleção</span>
          </motion.div>
          
          <h1 className="text-5xl md:text-8xl mb-6">
            SPORT
          </h1>
          <p className="text-xl md:text-2xl text-gray-200 max-w-2xl mx-auto">
            Performance e estilo para quem não para. Energia em movimento.
          </p>
        </motion.div>
      </section>

      {/* Description Section */}
      <section className="max-w-4xl mx-auto px-6 mb-16 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <p className="text-lg text-gray-600 leading-relaxed">
            A coleção Sport combina alta performance com design contemporâneo. 
            Tecidos tecnológicos que respiram, costuras estratégicas para máxima 
            mobilidade e um visual que transita perfeitamente entre a academia e 
            as ruas. Para quem faz do movimento um estilo de vida.
          </p>
        </motion.div>
      </section>

      {/* Filtered products */}
      <ProductListWithFilter
        products={sportProducts}
        categories={['Todos', 'Moletons', 'Calças', 'Camisetas', 'Shorts']}
      />
    </div>
  );
}
