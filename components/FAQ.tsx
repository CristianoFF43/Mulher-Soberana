import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, HelpCircle, MessageCircle } from 'lucide-react';

const faqs = [
  {
    q: "O método serve para quem está solteira ou em um relacionamento?",
    a: "Para ambas! Se você está solteira, aprenderá a ser feliz consigo mesma e a não aceitar menos do que merece. Se está em um relacionamento, aprenderá a impor limites e a construir uma dinâmica de respeito e admiração mútua."
  },
  {
    q: "Como será o acesso ao Método?",
    a: "O acesso é de forma imediata, assim que efetuar o pagamento você recebe o material premium e ainda terá direito a todas as atualizações de forma vitalícia sem custo algum a mais."
  },
  {
    q: "E se eu não gostar? Tenho garantia?",
    a: "Sim! Você tem 7 dias de garantia incondicional. Se por qualquer motivo sentir que o método não é para você, basta enviar um e-mail e devolvemos 100% do seu investimento, sem perguntas."
  },
  {
    q: "Existe algum material de apoio?",
    a: "Sim, possuímos um material de apoio que permite um acompanhamento controlado e progressivo, não é parte integrante do material; porém você terá acesso a nossa comunidade exclusiva onde pode sanar todas as dúvidas e ainda interagir com uma rede de apoio mútua."
  },
  {
    q: "Quais são as formas de pagamento?",
    a: "Você pode pagar via cartão de crédito em até 10x ou via PIX. A compra é 100% segura e processada pela maior plataforma de pagamentos do Brasil."
  }
];

export const FAQ: React.FC<{ onCtaClick?: () => void }> = ({ onCtaClick }) => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="py-24 bg-dark-900 scroll-mt-28">
      <div className="container mx-auto px-6 max-w-4xl">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-purple-900/30 px-4 py-2 rounded-full mb-4">
            <HelpCircle className="w-5 h-5 text-purple-400" />
            <span className="text-purple-300 font-bold text-sm uppercase">Suporte</span>
          </div>
          <h2 className="font-display text-4xl md:text-5xl text-white mb-6">
            Dúvidas Frequentes
          </h2>
          <p className="text-gray-400">
            Tire todas as suas dúvidas sobre o Método Mulher Soberana e sinta-se segura para dar o próximo passo.
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div 
              key={index} 
              className={`border rounded-xl transition-all duration-300 ${
                openIndex === index 
                ? 'bg-dark-800 border-gold-500/30' 
                : 'bg-transparent border-white/10 hover:border-white/20'
              }`}
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full flex items-center justify-between p-6 text-left"
              >
                <span className={`font-bold text-lg ${openIndex === index ? 'text-white' : 'text-gray-300'}`}>
                  {faq.q}
                </span>
                <ChevronDown 
                  className={`w-5 h-5 transition-transform duration-300 ${openIndex === index ? 'rotate-180 text-gold-500' : 'text-gray-500'}`} 
                />
              </button>
              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden"
                  >
                    <div className="p-6 pt-0 text-gray-400 leading-relaxed border-t border-white/5 mt-2">
                      {faq.a}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>

        <div className="mt-12 bg-dark-800 p-8 rounded-2xl flex flex-col md:flex-row items-center justify-between gap-6 border border-white/5">
            <div>
                <h4 className="text-xl font-bold text-white mb-2">Ainda restou alguma dúvida?</h4>
                <p className="text-gray-400 text-sm">Nossa equipe de suporte está pronta para te ajudar a dar esse passo importante.</p>
            </div>
            <button 
              onClick={onCtaClick}
              className="w-full md:w-auto flex items-center justify-center gap-2 bg-purple-600 hover:bg-purple-500 text-white px-5 py-3 md:px-6 md:py-3 rounded-lg font-bold transition-colors text-sm md:text-base"
            >
                <MessageCircle size={20} />
                Falar com Suporte
            </button>
        </div>
      </div>
    </section>
  );
};