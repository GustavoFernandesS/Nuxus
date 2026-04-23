import { motion } from 'framer-motion';
import { ProductCard } from '../../components/ProductCard';
import { ImageWithFallback } from '../../components/figma/ImageWithFallback';
import ProductListWithFilter from '../../components/ProductListWithFilter';

const techProducts = [
  { id: 1, name: 'Future Tech Hoodie', price: 299.9, category: 'Moletons', image: 'hoodie fashion', tag: 'Novo' },
  { id: 2, name: 'Tech Cargo', price: 329.9, category: 'Cargo', image: 'cargo pants', tag: 'Destaque' },
  { id: 3, name: 'Urban Jacket', price: 449.9, category: 'Jaquetas', image: 'urban jacket', tag: 'Novo' },
  { id: 4, name: 'Cyber Jogger Pants', price: 249.9, category: 'Calças', image: 'modern pants', tag: 'Destaque' }
];

export default function TechWear() {
  return (
    <div className="pt-24 min-h-screen bg-white">
      <section className="relative h-[40vh] flex items-center justify-center overflow-hidden mb-12">
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1512259005217-3f88b9d0d0f2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080"
          alt="Tech Wear"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-black/30" />
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="relative z-10 text-center text-white px-6">
          <h1 className="text-4xl md:text-6xl mb-4">Tech Wear</h1>
          <p className="text-lg text-gray-200 max-w-3xl mx-auto">Tech Wear une inovação tecnológica com design futurista. Tecidos de alta performance e detalhes funcionais para um estilo utilitário.</p>
        </motion.div>
      </section>

      <ProductListWithFilter products={techProducts} categories={['Todos', 'Moletons', 'Calças', 'Jaquetas', 'Cargo']} />
    </div>
  );
}
