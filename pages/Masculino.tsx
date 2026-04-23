import { motion } from 'framer-motion';
import { Filter } from 'lucide-react';
import { ProductCard } from '../components/ProductCard';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import ProductListWithFilter from '../components/ProductListWithFilter';

const menProducts = [
  { id: 1, name: 'Future Tech Hoodie', price: 299.90, category: 'Moletons', image: 'hoodie fashion', tag: 'Novo' },
  { id: 2, name: 'Cyber Jogger Pants', price: 249.90, category: 'Calças', image: 'modern pants', tag: 'Destaque' },
  { id: 3, name: 'Minimal Tech Tee', price: 149.90, category: 'Camisetas', image: 'minimal tshirt', tag: 'Best Seller' },
  { id: 4, name: 'Urban Jacket', price: 449.90, category: 'Jaquetas', image: 'urban jacket', tag: 'Novo' },
  { id: 5, name: 'Street Cap', price: 99.90, category: 'Acessórios', image: 'street cap', tag: 'Destaque' },
  { id: 6, name: 'Tech Cargo', price: 329.90, category: 'Calças', image: 'cargo pants', tag: 'Novo' },
  { id: 7, name: 'Future Tech Hoodie', price: 299.90, category: 'Moletons', image: 'hoodie fashion', tag: 'Novo' },
  { id: 8, name: 'Urban Jacket', price: 449.90, category: 'Jaquetas', image: 'urban jacket', tag: 'Destaque' },
  { id: 9, name: 'Minimal Tech Tee', price: 149.90, category: 'Camisetas', image: 'minimal tshirt', tag: 'Best Seller' }
];

export function Masculino() {
  return (
    <div className="pt-24 min-h-screen bg-white">
      {/* Hero Banner */}
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden mb-16">
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1618886614638-80e3c103d31a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtZW4lMjBmYXNoaW9ufGVufDF8fHx8MTc2MjgxMTMwNXww&ixlib=rb-4.1.0&q=80&w=1080"
          alt="Moda Masculina"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-black/30" />
        
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative z-10 text-center text-white px-6"
        >
          <h1 className="text-5xl md:text-8xl mb-6">
            MASCULINO
          </h1>
          <p className="text-xl md:text-2xl text-gray-200 max-w-2xl mx-auto">
            Estilo e sofisticação para o homem moderno
          </p>
        </motion.div>
      </section>

      <ProductListWithFilter
        products={menProducts}
        categories={['Todos', 'Moletons', 'Calças', 'Camisetas', 'Jaquetas', 'Acessórios']}
      />
    </div>
  );
}
