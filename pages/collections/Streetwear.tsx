import { motion } from 'framer-motion';
import { ProductCard } from '../../components/ProductCard';
import { ImageWithFallback } from '../../components/figma/ImageWithFallback';
import ProductListWithFilter from '../../components/ProductListWithFilter';

const streetProducts = [
  { id: 1, name: 'Future Tech Hoodie', price: 299.9, category: 'Moletons', image: 'hoodie fashion', tag: 'Novo' },
  { id: 2, name: 'Cyber Jogger Pants', price: 249.9, category: 'Calças', image: 'modern pants', tag: 'Destaque' },
  { id: 3, name: 'Minimal Tech Tee', price: 149.9, category: 'Camisetas', image: 'minimal tshirt', tag: 'Best Seller' },
  { id: 4, name: 'Urban Jacket', price: 449.9, category: 'Jaquetas', image: 'urban jacket', tag: 'Novo' }
];

export default function Streetwear() {
  return (
    <div className="pt-24 min-h-screen bg-white">
      <section className="relative h-[40vh] flex items-center justify-center overflow-hidden mb-12">
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1538329972958-465d6d2144ed?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080"
          alt="Streetwear Collection"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-black/40" />
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="relative z-10 text-center text-white px-6">
          <h1 className="text-4xl md:text-6xl mb-4">STREETWEAR</h1>
          <p className="text-lg text-gray-200 max-w-3xl mx-auto">Moda urbana com atitude e personalidade. Viva a cultura das ruas.</p>
        </motion.div>
      </section>

      <ProductListWithFilter products={streetProducts} categories={['Todos', 'Moletons', 'Calças', 'Camisetas', 'Jaquetas']} />
    </div>
  );
}
