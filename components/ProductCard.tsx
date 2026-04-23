import { motion } from 'framer-motion';
import { ShoppingCart, Heart } from 'lucide-react';
import { useState } from 'react';
import { useCart } from './CartContext';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface Product {
  id: number;
  name: string;
  price: number;
  category: string;
  image: string;
  tag: string;
}

interface ProductCardProps {
  product: Product;
  index: number;
}

const imageUrls: { [key: string]: string } = {
  'hoodie fashion': 'https://images.unsplash.com/photo-1625880014195-928b3ee7008b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxob29kaWUlMjBmYXNoaW9ufGVufDF8fHx8MTc2MjkwNjg1Nnww&ixlib=rb-4.1.0&q=80&w=1080',
  'modern pants': 'https://images.unsplash.com/photo-1762343944554-91892ab6d46b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBwYW50c3xlbnwxfHx8fDE3NjI5MDY4NTZ8MA&ixlib=rb-4.1.0&q=80&w=1080',
  'minimal tshirt': 'https://images.unsplash.com/photo-1542219550-b1b13a6a29eb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaW5pbWFsJTIwdHNoaXJ0fGVufDF8fHx8MTc2MjkwNjg1N3ww&ixlib=rb-4.1.0&q=80&w=1080',
  'urban jacket': 'https://images.unsplash.com/photo-1550948506-9a85c307d4a2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx1cmJhbiUyMGphY2tldHxlbnwxfHx8fDE3NjI5MDY4NTd8MA&ixlib=rb-4.1.0&q=80&w=1080',
  'street cap': 'https://images.unsplash.com/photo-1655547230490-74254d63b2ad?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdHJlZXQlMjBjYXB8ZW58MXx8fHwxNzYyOTA2ODU3fDA&ixlib=rb-4.1.0&q=80&w=1080',
  'cargo pants': 'https://images.unsplash.com/photo-1584302052177-2e90841dad6a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYXJnbyUyMHBhbnRzfGVufDF8fHx8MTc2MjkwNjg1OHww&ixlib=rb-4.1.0&q=80&w=1080',
  'watch accessories': 'https://images.unsplash.com/photo-1762513461072-5008c7f6511d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3YXRjaCUyMGFjY2Vzc29yaWVzfGVufDF8fHx8MTc2MjkwMDYwMXww&ixlib=rb-4.1.0&q=80&w=1080',
  'sunglasses fashion': 'https://images.unsplash.com/photo-1663585703603-9be01a72a62a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdW5nbGFzc2VzJTIwZmFzaGlvbnxlbnwxfHx8fDE3NjI5NjA0OTl8MA&ixlib=rb-4.1.0&q=80&w=1080',
  'backpack fashion': 'https://images.unsplash.com/photo-1574271143443-3a7b2e7a36bd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiYWNrcGFjayUyMGZhc2hpb258ZW58MXx8fHwxNzYyOTQ1OTcxfDA&ixlib=rb-4.1.0&q=80&w=1080',
  'leather wallet': 'https://images.unsplash.com/photo-1601592996763-f05c9c80a7f1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsZWF0aGVyJTIwd2FsbGV0fGVufDF8fHx8MTc2Mjg4MzkyNHww&ixlib=rb-4.1.0&q=80&w=1080',
  'fashion belt': 'https://images.unsplash.com/photo-1732257119896-5c16140c4c49?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYXNoaW9uJTIwYmVsdHxlbnwxfHx8fDE3NjI5OTEwNzl8MA&ixlib=rb-4.1.0&q=80&w=1080',
  'jewelry necklace': 'https://images.unsplash.com/photo-1611012670415-a770b4f47c47?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxqZXdlbHJ5JTIwbmVja2xhY2V8ZW58MXx8fHwxNzYyODc2MDg0fDA&ixlib=rb-4.1.0&q=80&w=1080'
};




;

// Add additional accessory images used in accessory pages
imageUrls['bag'] = 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080';
imageUrls['sunglasses'] = 'https://images.unsplash.com/photo-1504470695779-753f1b7a6e3b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080';
imageUrls['watch'] = 'https://images.unsplash.com/photo-1518544883669-39f6b6b1f9a2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080';
imageUrls['bracelet'] = 'https://images.unsplash.com/photo-1519744792095-2f2205e87b6f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080';
imageUrls['snapback'] = 'https://images.unsplash.com/photo-1520975912174-8f0b0b4b0e2b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080';

export function ProductCard({ product, index }: ProductCardProps) {
  const [isLiked, setIsLiked] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  const { addItem } = useCart();

  const resolvedImage = imageUrls[product.image] || product.image;
  const showSizes = ['Camisetas', 'Calças', 'Jaquetas', 'Moletons'].includes(product.category);
  const [selectedSize, setSelectedSize] = useState<string | null>(showSizes ? 'M' : null);

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      className="group relative"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Product Image */}
      <div className="relative overflow-hidden rounded-2xl aspect-[3/4] bg-gradient-to-br from-purple-50 to-pink-50 mb-4">
        <ImageWithFallback
          src={resolvedImage}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

        {/* Tag */}
        <div className="absolute top-4 left-4 px-3 py-1 bg-purple-600/90 backdrop-blur-xl rounded-full text-xs text-white">
          {product.tag}
        </div>

        {/* Like Button */}
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => setIsLiked(!isLiked)}
          className="absolute top-4 right-4 w-10 h-10 bg-white/90 backdrop-blur-xl rounded-full flex items-center justify-center border border-gray-200 hover:bg-white transition-colors"
        >
          <Heart
            className={`w-5 h-5 transition-colors ${
              isLiked ? 'fill-red-500 text-red-500' : 'text-gray-700'
            }`}
          />
        </motion.button>

        {/* Quick Add Button */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{
            y: isHovered ? 0 : 20,
            opacity: isHovered ? 1 : 0,
          }}
          className="absolute bottom-4 left-4 right-4"
        >
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => addItem({ id: product.id, name: product.name, price: product.price, image: resolvedImage, category: product.category, tag: product.tag, size: selectedSize ?? undefined }, 1)}
            className="w-full py-3 bg-white text-gray-900 rounded-full flex items-center justify-center gap-2 hover:bg-purple-600 hover:text-white transition-colors shadow-lg"
          >
            <ShoppingCart className="w-4 h-4" />
            Adicionar ao Carrinho
          </motion.button>
        </motion.div>
      </div>

      {/* Product Info */}
      <div className="space-y-2">
        <p className="text-gray-500 text-sm">{product.category}</p>
        <h3 className="text-xl text-gray-900 group-hover:text-purple-600 transition-colors">
          {product.name}
        </h3>
        <div className="flex items-center justify-between">
          <p className="text-2xl text-gray-900">
            R$ <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-600">
              {product.price.toFixed(2)}
            </span>
          </p>
          {showSizes && (
            <div className="flex gap-1">
              {['P', 'M', 'G'].map((size) => (
                <button
                  key={size}
                  onClick={() => setSelectedSize(size)}
                  className={`w-8 h-8 border rounded-full transition-colors text-sm flex items-center justify-center ${selectedSize === size ? 'bg-purple-600 text-white border-purple-600' : 'border-gray-300 hover:border-purple-600 hover:text-purple-600'}`}
                >
                  {size}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Hover Glow Effect */}
      <div className="absolute -inset-[1px] bg-gradient-to-r from-purple-600 to-pink-600 rounded-2xl opacity-0 group-hover:opacity-20 blur-xl transition-opacity duration-500 -z-10" />
    </motion.div>
  );
}
