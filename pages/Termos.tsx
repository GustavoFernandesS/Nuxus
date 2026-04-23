import { motion } from 'framer-motion';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

export function Termos() {
  return (
    <div className="pt-24 min-h-screen bg-white">
      <section className="relative h-40 flex items-center justify-center overflow-hidden mb-8">
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1508921912186-1d1a45ebb3c1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080"
          alt="Termos"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-black/20" />
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="relative z-10 text-center text-white px-6">
          <h1 className="text-3xl md:text-5xl">Termos e Condições</h1>
        </motion.div>
      </section>

      <div className="max-w-4xl mx-auto px-6 pb-24">
        <h2 className="text-2xl mb-4">Uso do Site</h2>
        <p className="text-gray-700 leading-relaxed mb-4">Ao utilizar este site, você concorda com os termos descritos nesta página. Nosso objetivo é oferecer informações precisas e serviços de qualidade; reservamo-nos o direito de revisar os termos a qualquer tempo, comunicando mudanças quando relevante.</p>

        <h2 className="text-2xl mb-4">Compras e Pagamentos</h2>
        <p className="text-gray-700 leading-relaxed mb-4">As compras realizadas por este site seguem os procedimentos de pagamento e confirmação de pedido. Reservamo-nos o direito de cancelar pedidos em caso de suspeita de fraude ou erro de preço.</p>

        <h2 className="text-2xl mb-4">Responsabilidade</h2>
        <p className="text-gray-700 leading-relaxed mb-4">Fazemos esforços para manter as informações atualizadas, mas não garantimos a total ausência de erros. Não nos responsabilizamos por danos indiretos decorrentes do uso do site, exceto quando previsto em lei.</p>
      </div>
    </div>
  );
}
