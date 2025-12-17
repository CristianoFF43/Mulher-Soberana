import React from 'react';
import { motion } from 'framer-motion';
import { Gift, BookOpen, MessageCircle, Video, ArrowRight } from 'lucide-react';

export const Bonus: React.FC<{ onCtaClick?: () => void }> = ({ onCtaClick }) => {
  const bonuses = [
    {
      title: "Planner da Autoestima Blindada",
      desc: "O passo a passo diário para nunca mais aceitar migalhas emocionais. Organize sua rotina priorizando você.",
      value: "R$ 47,00",
      icon: BookOpen
    },
    {
      title: "Áudios de Reprogramação Mental",
      desc: "Substitua crenças limitantes por pensamentos de poder enquanto dorme. Uma ferramenta passiva de transformação.",
      value: "R$ 97,00",
      icon: MessageCircle
    },
    {
      title: "Masterclass: O Poder do Não",
      desc: "Aprenda a impor limites sem culpa e seja respeitada imediatamente em seus relacionamentos e trabalho.",
      value: "R$ 197,00",
      icon: Video
    }
  ];

  return (
    <section id="bonus" className="py-16 md:py-24 bg-purple-950/20 relative overflow-hidden scroll-mt-28">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/dark-matter.png')] opacity-30"></div>
      <div className="absolute -left-20 top-20 w-72 h-72 bg-purple-600/20 rounded-full blur-[100px]" />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-10 md:mb-16">
          <span className="text-gold-400 font-bold tracking-widest text-xs md:text-sm uppercase mb-2 block">
            Oferta por Tempo Limitado
          </span>
          <h2 className="font-display text-3xl md:text-5xl text-white mb-4 md:mb-6">
            Bônus Exclusivos da <br className="md:hidden" /><span className="text-purple-400">Mulher Soberana</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-sm md:text-base">
            Presentes selecionados a dedo para acelerar sua jornada de cura emocional e te colocar no controle da sua vida.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 md:gap-8">
          {bonuses.map((bonus, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              whileHover={{ 
                scale: 1.03, 
                backgroundColor: "rgba(0,0,0,0.6)", 
                borderColor: "rgba(168, 85, 247, 0.5)",
                boxShadow: "0 0 30px rgba(168, 85, 247, 0.15)"
              }}
              transition={{ delay: i * 0.15, type: "spring", stiffness: 200 }}
              viewport={{ once: true }}
              className="bg-black/40 backdrop-blur-sm border border-purple-500/30 p-6 md:p-8 rounded-2xl relative group transition-colors cursor-default"
            >
              <div className="absolute -top-3 right-5 md:-top-5 bg-gold-500 text-black text-[10px] md:text-xs font-bold px-2 py-0.5 md:px-3 md:py-1 rounded-full uppercase tracking-wide shadow-lg">
                Grátis
              </div>
              
              <div className="w-12 h-12 md:w-16 md:h-16 bg-gradient-to-br from-purple-600 to-purple-900 rounded-xl flex items-center justify-center mb-4 md:mb-6 shadow-lg transform group-hover:scale-110 transition-transform duration-300">
                <bonus.icon className="text-white w-6 h-6 md:w-8 md:h-8" />
              </div>

              <h3 className="text-lg md:text-xl font-bold text-white mb-2 md:mb-3">{bonus.title}</h3>
              <p className="text-gray-400 text-xs md:text-sm mb-4 md:mb-6 leading-relaxed">{bonus.desc}</p>
              
              <div className="pt-4 border-t border-white/10 flex items-center justify-between text-xs md:text-sm">
                <span className="text-gray-500 line-through">Valor: {bonus.value}</span>
                <span className="text-gold-400 font-bold">Hoje: R$ 0,00</span>
              </div>
            </motion.div>
          ))}
        </div>
        
        <div className="mt-10 md:mt-16 bg-dark-800/80 rounded-2xl p-6 md:p-8 max-w-4xl mx-auto border border-gold-500/20 text-center">
            <h3 className="text-xl md:text-2xl font-display text-white mb-3 md:mb-4">Não perca esses presentes exclusivos</h3>
            <p className="text-gray-400 mb-6 text-sm md:text-base">Esses bônus somados valem mais de <span className="text-white font-bold">R$ 340,00</span>, mas hoje eles são seus <span className="text-gold-400 font-bold">gratuitamente</span> ao entrar para o método.</p>
        
            {/* Preço - Consistente com VSL */}
            <div className="flex flex-col items-center justify-center mb-6">
                 <span className="text-gray-500 text-xs line-through block mb-1">De R$ 149,90</span>
                 <motion.div 
                    animate={{ scale: [1, 1.05, 1] }}
                    transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                    className="flex items-center gap-3"
                 >
                    <span className="text-3xl font-bold text-white tracking-tight">R$ 29,90</span>
                    <span className="bg-green-600/20 text-green-400 border border-green-600/30 text-xs font-bold px-2 py-0.5 rounded">-80% OFF</span>
                 </motion.div>
            </div>

            <button 
              onClick={onCtaClick}
              className="w-full sm:w-auto bg-gold-500 hover:bg-gold-400 text-black px-6 py-3.5 md:px-10 md:py-3.5 rounded-full font-bold uppercase tracking-wider transition-all shadow-[0_0_20px_rgba(234,179,8,0.3)] hover:shadow-[0_0_40px_rgba(234,179,8,0.5)] inline-flex items-center justify-center gap-2 text-sm md:text-base"
            >
              Garantir Meus Bônus Agora <ArrowRight size={20} className="w-5 h-5" />
            </button>
        </div>
      </div>
    </section>
  );
};