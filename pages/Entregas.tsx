import { motion } from 'framer-motion';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

export function Entregas() {
  return (
    <div className="pt-24 min-h-screen bg-white">
      <section className="relative h-48 flex items-center justify-center overflow-hidden mb-12">
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1504711434969-e33886168f5c?auto=format&fit=crop&w=1350&q=80"
          alt="Entregas"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-black/20" />
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="relative z-10 text-center text-white px-6">
          <h1 className="text-4xl md:text-6xl">Entregas</h1>
          <p className="mt-2 text-gray-200 max-w-2xl mx-auto">Informações claras sobre prazos, custos e rastreamento — para você planejar sua compra com confiança.</p>
        </motion.div>
      </section>

      <div className="max-w-4xl mx-auto px-6 pb-24">
        <h2 className="text-2xl mb-4">Prazos e Regiões</h2>
        <p className="text-gray-700 leading-relaxed mb-4">Realizamos entregas para todo o território nacional. O prazo estimado varia por região: capitais (3–5 dias úteis), regiões metropolitanas (4–7 dias úteis) e interior (5–10 dias úteis). Durante promoções o prazo pode ser estendido — informaremos no checkout.</p>

        <h2 className="text-2xl mb-4">Frete</h2>
        <p className="text-gray-700 leading-relaxed mb-4">Oferecemos frete grátis em compras acima de um valor mínimo. Para pedidos fora do Brasil ou situações especiais, consulte nossa equipe de atendimento.</p>

        <h2 className="text-2xl mb-4">Rastreamento</h2>
        <p className="text-gray-700 leading-relaxed mb-4">Após o despacho, você receberá um código de rastreamento por e-mail. Acompanhe o status pela transportadora ou entre em contato conosco caso precise de ajuda.</p>

        <div className="mt-8 text-center">
          <a href="mailto:logistica@nexus.example" className="px-6 py-3 bg-purple-600 text-white rounded-full">Falar com logística</a>
        </div>
      </div>
    </div>
  );
}
