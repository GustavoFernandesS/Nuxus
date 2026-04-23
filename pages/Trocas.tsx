import { motion } from 'framer-motion';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

export function Trocas() {
  return (
    <div className="pt-24 min-h-screen bg-white">
      <section className="relative h-48 flex items-center justify-center overflow-hidden mb-12">
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&w=1350&q=80"
          alt="Trocas e Devoluções"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-black/20" />
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="relative z-10 text-center text-white px-6">
          <h1 className="text-4xl md:text-6xl">Trocas e Devoluções</h1>
          <p className="mt-2 text-gray-200 max-w-2xl mx-auto">Política clara e sem surpresas: orientações fáceis para trocar ou devolver seu pedido.</p>
        </motion.div>
      </section>

      <div className="max-w-4xl mx-auto px-6 pb-24">
        <h2 className="text-2xl mb-4">Prazo e Condições</h2>
        <p className="text-gray-700 leading-relaxed mb-4">Você tem até 30 dias a partir do recebimento para solicitar troca ou devolução em produtos não usados, com etiquetas e embalagem original. Produtos personalizados ou em promoção podem ter condições específicas — verifique na página do produto.</p>

        <h2 className="text-2xl mb-4">Como solicitar</h2>
        <p className="text-gray-700 leading-relaxed mb-4">Abra uma solicitação via nosso Atendimento (página de Atendimento) com número do pedido e foto do produto. Enviaremos instruções de envio e o reembolso ou reenvio será processado rapidamente após recebimento e inspeção.</p>

        <h2 className="text-2xl mb-4">Reembolso</h2>
        <p className="text-gray-700 leading-relaxed mb-4">Reembolsos são efetuados pelo mesmo método de pagamento utilizado na compra, em até 10 dias úteis após a confirmação do recebimento do produto em nosso centro de devoluções.</p>
      </div>
    </div>
  );
}
