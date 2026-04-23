import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

export function FAQ() {
  const faqs = [
    { q: 'Qual o prazo de entrega?', a: 'O prazo varia por região. Geralmente 3–7 dias úteis nas capitais.' },
    { q: 'Posso devolver minha compra?', a: 'Sim — você tem até 30 dias a partir do recebimento para iniciar uma devolução, desde que o produto esteja em condições originais.' },
    { q: 'Como rastreio meu pedido?', a: 'Após o despacho enviamos o código de rastreamento por e-mail. Utilize o site da transportadora ou nos contate para suporte.' },
    { q: 'E se o produto chegar com defeito?', a: 'Entre em contato pelo Atendimento com fotos do defeito. Vamos orientar os próximos passos e agilizar a solução.' }
  ];

  return (
    <div className="pt-24 min-h-screen bg-white">
      <section className="relative h-48 flex items-center justify-center overflow-hidden mb-12">
        <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-pink-400" />
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="relative z-10 text-center text-white px-6">
          <h1 className="text-4xl md:text-6xl">Perguntas Frequentes</h1>
          <p className="mt-2 text-gray-200 max-w-2xl mx-auto">Respostas diretas para as dúvidas mais comuns sobre compras, entregas e devoluções.</p>
        </motion.div>
      </section>

      <div className="max-w-4xl mx-auto px-6 pb-24">
        <div className="space-y-6">
          {faqs.map((f, i) => (
            <details key={i} className="bg-gray-50 p-6 rounded-lg">
              <summary className="font-semibold cursor-pointer">{f.q}</summary>
              <p className="mt-3 text-gray-700">{f.a}</p>
            </details>
          ))}
        </div>

        <div className="mt-8 text-center">
          <Link to="/atendimento" className="px-6 py-3 bg-purple-600 text-white rounded-full">Ainda com dúvidas? Fale conosco</Link>
        </div>
      </div>
    </div>
  );
}
