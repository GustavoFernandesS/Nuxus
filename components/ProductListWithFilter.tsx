import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Filter } from 'lucide-react';
import { ProductCard } from './ProductCard';

export interface ProductItem {
  id: number;
  name: string;
  price: number;
  category: string;
  image: string;
  tag?: string;
}

interface Props {
  products: ProductItem[];
  categories: string[]; // include 'Todos'
}

export function ProductListWithFilter({ products, categories }: Props) {
  const [selected, setSelected] = useState<string>('Todos');
  const [sort, setSort] = useState<string>('Relevância');

  const filtered = useMemo(() => {
    let list = products;
    if (selected && selected !== 'Todos') {
      list = products.filter((p) => p.category === selected);
    }

    if (sort === 'Menor Preço') {
      list = [...list].sort((a, b) => a.price - b.price);
    } else if (sort === 'Maior Preço') {
      list = [...list].sort((a, b) => b.price - a.price);
    }

    return list;
  }, [products, selected, sort]);

  return (
    <div>
      <div className="max-w-7xl mx-auto px-6 mb-12">
        <div className="flex flex-wrap gap-4 items-center justify-between">
          <div className="flex items-center gap-4">
            <Filter className="w-5 h-5 text-purple-600" />
            <span className="text-gray-900">Filtrar:</span>
            <div className="flex gap-2">
              {categories.map((filter) => (
                <button
                  key={filter}
                  onClick={() => setSelected(filter)}
                  className={`px-4 py-2 border rounded-full transition-colors text-sm ${
                    selected === filter
                      ? 'bg-purple-600 text-white border-purple-600'
                      : 'border-gray-300 text-gray-700 hover:border-purple-600 hover:text-purple-600'
                  }`}
                >
                  {filter}
                </button>
              ))}
            </div>
          </div>

          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-full focus:outline-none focus:border-purple-600 bg-white text-gray-900"
          >
            <option>Relevância</option>
            <option>Menor Preço</option>
            <option>Maior Preço</option>
            <option>Mais Vendidos</option>
          </select>
        </div>
      </div>

      <section className="max-w-7xl mx-auto px-6 pb-24">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filtered.map((product, index) => (
            <ProductCard
              key={`${product.id}-${product.name}-${index}`}
              product={{ ...product, tag: product.tag ?? '' }}
              index={index}
            />
          ))}
        </div>

        <div className="text-center mt-12">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-4 border border-gray-300 text-gray-900 rounded-full hover:bg-gray-100 transition-colors"
          >
            Carregar Mais Produtos
          </motion.button>
        </div>
      </section>
    </div>
  );
}

export default ProductListWithFilter;
