import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../components/CartContext';
import { useState } from 'react';

export default function Checkout() {
  const { items, subtotal, clearCart } = useCart();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', address: '', city: '', zip: '' });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => setForm({ ...form, [e.target.name]: e.target.value });

  const canProceed = form.name && form.email && form.address;

  return (
    <div className="pt-24 min-h-screen bg-white">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <h1 className="text-3xl mb-6">Finalizar Compra</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <form className="space-y-4">
              <div>
                <label className="block text-sm text-gray-700">Nome completo</label>
                <input name="name" value={form.name} onChange={handleChange} className="w-full border px-3 py-2 rounded" />
              </div>
              <div>
                <label className="block text-sm text-gray-700">Email</label>
                <input name="email" value={form.email} onChange={handleChange} className="w-full border px-3 py-2 rounded" />
              </div>
              <div>
                <label className="block text-sm text-gray-700">Endereço</label>
                <input name="address" value={form.address} onChange={handleChange} className="w-full border px-3 py-2 rounded" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm text-gray-700">Cidade</label>
                  <input name="city" value={form.city} onChange={handleChange} className="w-full border px-3 py-2 rounded" />
                </div>
                <div>
                  <label className="block text-sm text-gray-700">CEP</label>
                  <input name="zip" value={form.zip} onChange={handleChange} className="w-full border px-3 py-2 rounded" />
                </div>
              </div>
            </form>
            <div className="mt-6 flex gap-4">
              <Link to="/carrinho" className="px-4 py-2 border rounded">Voltar ao Carrinho</Link>
              <button
                onClick={() => navigate('/pagamento')}
                disabled={!canProceed || items.length === 0}
                className="px-6 py-3 bg-purple-600 text-white rounded disabled:opacity-50"
              >
                Prosseguir para pagamento
              </button>
            </div>
          </div>

          <aside className="border p-6 rounded-lg">
            <h3 className="text-xl mb-4">Resumo</h3>
            <div className="space-y-2 mb-4">
              {items.map((it) => (
                  <div key={it.uid} className="flex justify-between text-sm text-gray-700">
                    <span>{it.name}{it.size ? ` • ${it.size}` : ''} x {it.quantity}</span>
                    <strong>R$ {(it.price * it.quantity).toFixed(2)}</strong>
                  </div>
                ))}
            </div>
            <div className="flex justify-between text-gray-900 font-medium mb-2">
              <span>Total</span>
              <span>R$ {subtotal.toFixed(2)}</span>
            </div>
            <p className="text-sm text-gray-500">Você será direcionado para a etapa de pagamento (fictícia).</p>
          </aside>
        </div>
      </div>
    </div>
  );
}
