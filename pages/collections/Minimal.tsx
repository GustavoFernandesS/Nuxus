import { motion } from 'framer-motion';
import { ProductListWithFilter } from '../../components/ProductListWithFilter';
import { ImageWithFallback } from '../../components/figma/ImageWithFallback';

const minimalProducts = [
  { id: 1, name: 'Minimal Tech Tee', price: 149.90, category: 'Camisetas', image: 'minimal tshirt', tag: 'Best Seller' },
  { id: 2, name: 'Urban Jacket', price: 449.90, category: 'Jaquetas', image: 'urban jacket', tag: 'Novo' },
  { id: 3, name: 'Minimal Tech Tee', price: 149.90, category: 'Camisetas', image: 'minimal tshirt', tag: 'Destaque' },
  { id: 4, name: 'Cyber Jogger Pants', price: 249.90, category: 'Calças', image: 'modern pants', tag: 'Novo' },
  { id: 5, name: 'Minimal Tech Tee', price: 149.90, category: 'Camisetas', image: 'minimal tshirt', tag: 'Best Seller' },
  { id: 6, name: 'Urban Jacket', price: 449.90, category: 'Jaquetas', image: 'urban jacket', tag: 'Destaque' }
];

export function Minimal() {
  return (
    <div className="pt-24 min-h-screen bg-white">
      {/* Hero Banner */}
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden mb-16">
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1574201635302-388dd92a4c3f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaW5pbWFsJTIwZmFzaGlvbnxlbnwxfHx8fDE3NjI5MDkxOTd8MA&ixlib=rb-4.1.0&q=80&w=1080"
          alt="Minimal Collection"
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
            MINIMAL
          </h1>
          <p className="text-xl md:text-2xl text-gray-200 max-w-2xl mx-auto">
            Elegância minimalista e design atemporal. Menos é mais.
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
            A coleção Minimal é uma ode à simplicidade sofisticada. Cores neutras, 
            linhas limpas e cortes precisos criam peças versáteis que transcendem 
            tendências. Perfeita para quem valoriza a essência e acredita que a 
            verdadeira elegância está nos detalhes sutis.
          </p>
        </motion.div>
      </section>

      {/* Filtered products */}
      <ProductListWithFilter
        products={minimalProducts}
        categories={['Todos', 'Camisetas', 'Calças', 'Jaquetas', 'Vestidos']}
      />
    </div>
  );
}
