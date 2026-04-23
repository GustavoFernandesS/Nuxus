import { motion } from 'framer-motion';
import { Filter } from 'lucide-react';
import { ProductCard } from '../components/ProductCard';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import ProductListWithFilter from '../components/ProductListWithFilter';

const accessoryProducts = [
  { id: 1, name: 'Sport Watch', price: 499.9, category: 'Relógios', image: 'watch accessories', tag: 'Novo' },
  { id: 2, name: 'Backpack Fashion', price: 199.9, category: 'Bolsas', image: 'backpack fashion', tag: 'Novo' },
  { id: 3, name: 'Sunglasses Fashion', price: 249.9, category: 'Óculos', image: 'sunglasses fashion', tag: 'Destaque' },
  { id: 4, name: 'Leather Wallet', price: 129.9, category: 'Carteiras', image: 'leather wallet', tag: 'Destaque' },
  { id: 5, name: 'Fashion Belt', price: 89.9, category: 'Acessórios', image: 'fashion belt', tag: 'Destaque' },
  { id: 6, name: 'Jewelry Necklace', price: 149.9, category: 'Joias', image: 'jewelry necklace', tag: 'Destaque' }
];

export function Acessorios() {
  return (
    <div className="pt-24 min-h-screen bg-white">
      {/* Hero Banner */}
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden mb-16">
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1517841905240-472988babdf9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080"
          alt="Acessórios"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-black/30" />

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative z-10 text-center text-white px-6"
        >
          <h1 className="text-5xl md:text-8xl mb-6">ACESSÓRIOS</h1>
          <p className="text-xl md:text-2xl text-gray-200 max-w-2xl mx-auto">Peças e acessórios para complementar seu estilo</p>
        </motion.div>
      </section>

      <ProductListWithFilter
        products={accessoryProducts}
        categories={['Todos', 'Bonés', 'Bolsas', 'Óculos', 'Relógios', 'Joias']}
      />
    </div>
  );
}
