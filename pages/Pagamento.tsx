import { Link } from 'react-router-dom';
import { useCart } from '../components/CartContext';

export default function Pagamento() {
  const { subtotal, clearCart } = useCart();

  return (
    <div className="pt-24 min-h-screen bg-white">
      <div className="max-w-4xl mx-auto px-6 py-24 text-center">
        <h1 className="text-4xl mb-6">Processamento de Pagamento (FICTÍCIO)</h1>
        <p className="text-lg text-gray-700 mb-6">Esta etapa simula o fluxo de pagamento. Nenhuma transação real será realizada.</p>
        <p className="text-lg font-medium mb-6">Total a pagar: R$ {subtotal.toFixed(2)}</p>

        <div className="space-y-4">
          <p className="text-gray-600">Aqui você normalmente integraria um gateway de pagamento (Stripe, PayPal etc.).</p>
          <p className="text-gray-600">Como este projeto é fictício, você pode limpar o carrinho e voltar à loja.</p>
          <div className="flex items-center justify-center gap-4 mt-6">
            <button onClick={() => clearCart()} className="px-4 py-2 bg-red-600 text-white rounded">Limpar Carrinho</button>
            <Link to="/colecoes" className="px-4 py-2 bg-purple-600 text-white rounded">Voltar à Loja</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
