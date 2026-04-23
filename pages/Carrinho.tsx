import { Link } from 'react-router-dom';
import { useCart } from '../components/CartContext';
import { motion } from 'framer-motion';
import { Trash } from 'lucide-react';

export default function Carrinho() {
  const { items, updateQuantity, removeItem, subtotal } = useCart();

  return (
    <div className="pt-24 min-h-screen bg-white">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <h1 className="text-3xl mb-6">Seu Carrinho</h1>

        {items.length === 0 ? (
          <div className="text-center py-24">
            <p className="text-lg text-gray-600 mb-6">Seu carrinho está vazio.</p>
            <Link to="/colecoes" className="px-6 py-3 bg-purple-600 text-white rounded-full">Explorar Produtos</Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-6">
              {items.map((it) => (
                <div key={it.uid} className="flex items-center gap-4 border p-4 rounded-lg">
                  <img src={it.image || ''} alt={it.name} className="w-24 h-24 object-cover rounded-md" />
                  <div className="flex-1">
                    <h3 className="text-lg font-medium">{it.name}</h3>
                    <p className="text-sm text-gray-500">{it.category}{it.size ? ` • Tamanho: ${it.size}` : ''}</p>
                    <div className="mt-2 flex items-center gap-2">
                      <button onClick={() => updateQuantity(it.uid!, it.quantity - 1)} className="px-3 py-1 border rounded">-</button>
                      <span className="px-3">{it.quantity}</span>
                      <button onClick={() => updateQuantity(it.uid!, it.quantity + 1)} className="px-3 py-1 border rounded">+</button>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-lg">R$ { (it.price * it.quantity).toFixed(2) }</p>
                    <button onClick={() => removeItem(it.uid!)} className="mt-2 text-sm text-red-600 flex items-center gap-2">
                      <Trash className="w-4 h-4" /> Remover
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <aside className="border p-6 rounded-lg h-fit">
              <h3 className="text-xl mb-4">Resumo do Pedido</h3>
              <div className="flex justify-between mb-2 text-gray-600">
                <span>Subtotal</span>
                <strong>R$ {subtotal.toFixed(2)}</strong>
              </div>
              <p className="text-sm text-gray-500 mb-6">Frete e impostos calculados na finalização da compra.</p>
              <Link to="/checkout" className="block text-center px-4 py-3 bg-purple-600 text-white rounded-full">Finalizar Compra</Link>
            </aside>
          </div>
        )}
      </div>
    </div>
  );
}
