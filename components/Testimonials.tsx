import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';

const testimonials = [
  {
    id: 1,
    name: "Mariana",
    age: "29 anos",
    location: "São Paulo, SP",
    image: "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?q=80&w=200&auto=format&fit=crop",
    text: "Eu achava que nunca ia superar meu ex, mas em 3 semanas eu me reencontrei. O método foi a chave para minha liberdade e hoje sou minha melhor companhia."
  },
  {
    id: 2,
    name: "Fernanda",
    age: "34 anos",
    location: "Rio de Janeiro, RJ",
    image: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?q=80&w=200&auto=format&fit=crop",
    text: "O método me ensinou a dizer não sem culpa. Minha autoestima está nas alturas e pela primeira vez sinto que estou no comando da minha própria vida."
  },
  {
    id: 3,
    name: "Carla",
    age: "41 anos",
    location: "Belo Horizonte, MG",
    image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=200&auto=format&fit=crop",
    text: "A dependência emocional era uma prisão invisível. Hoje sou livre, feliz e construí relacionamentos saudáveis baseados no respeito mútuo."
  },
  {
    id: 4,
    name: "Juliana",
    age: "36 anos",
    location: "Curitiba, PR",
    image: "https://images.unsplash.com/photo-1589156280159-27698a70f29e?q=80&w=200&auto=format&fit=crop",
    text: "Sempre fui muito insegura e aceitava qualquer migalha de atenção. O curso abriu meus olhos. Hoje sei o meu valor e não aceito nada menos do que transbordo."
  },
  {
    id: 5,
    name: "Patrícia",
    age: "45 anos",
    location: "Salvador, BA",
    image: "https://images.unsplash.com/photo-1567532939604-b6b5b0db2604?q=80&w=200&auto=format&fit=crop",
    text: "Depois do meu divórcio, achei que minha vida tinha acabado. O Mulher Soberana me resgatou do fundo do poço. Me sinto mais bonita, forte e feliz do que aos 20 anos."
  }
];

const TestimonialContent: React.FC<{ t: typeof testimonials[0] }> = ({ t }) => {
  const [expanded, setExpanded] = useState(false);
  const CHAR_LIMIT = 100;
  const isLong = t.text.length > CHAR_LIMIT;

  return (
    <>
      <div className="absolute -top-6 w-12 h-12 bg-gold-500 rounded-full flex items-center justify-center text-black shadow-lg shadow-gold-500/20 z-10">
          <Quote size={20} fill="currentColor" />
      </div>
      <img 
          src={t.image} 
          alt={t.name} 
          className="w-24 h-24 rounded-full border-4 border-dark-800 mb-6 object-cover shadow-2xl relative z-0"
      />
      <div className="flex gap-1 mb-4 text-gold-400">
          {[1,2,3,4,5].map(s => <Star key={s} size={16} fill="currentColor" />)}
      </div>
      <div className="mb-6 flex-grow">
          <p className="text-gray-300 italic inline leading-relaxed">
            "{expanded || !isLong ? t.text : `${t.text.slice(0, CHAR_LIMIT)}...`}"
          </p>
          {isLong && (
            <button 
              onClick={() => setExpanded(!expanded)}
              className="ml-2 text-gold-400 hover:text-gold-300 text-xs font-bold uppercase tracking-wider transition-colors inline-block"
            >
              {expanded ? 'Ler menos' : 'Ler mais'}
            </button>
          )}
      </div>
      <div className="mt-auto">
          <h4 className="font-bold text-white text-lg">{t.name}, {t.age}</h4>
          <p className="text-sm text-gray-500">{t.location}</p>
      </div>
    </>
  );
};

export const Testimonials: React.FC = () => {
  // Mobile State
  const [mobileIndex, setMobileIndex] = useState(0);
  
  // Desktop State
  const [desktopIndex, setDesktopIndex] = useState(0);

  // Mobile Handlers
  const nextMobile = () => setMobileIndex((prev) => (prev + 1) % testimonials.length);
  const prevMobile = () => setMobileIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);

  // Desktop Handlers (Shows 3 at a time, so max index is length - 3)
  const maxDesktopIndex = testimonials.length - 3;
  
  const nextDesktop = () => {
    setDesktopIndex((prev) => (prev < maxDesktopIndex ? prev + 1 : 0)); // Loop back to start
  };

  const prevDesktop = () => {
    setDesktopIndex((prev) => (prev > 0 ? prev - 1 : maxDesktopIndex)); // Loop to end
  };

  return (
    <section id="depoimentos" className="py-24 bg-black relative scroll-mt-28">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="font-display text-4xl md:text-5xl text-white mb-6">
            Histórias de quem <br/><span className="text-gold-400">reassumiu o controle</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Veja como o Método Mulher Soberana transformou a vida dessas mulheres e as libertou da dependência emocional.
          </p>
        </div>

        <div className="relative max-w-7xl mx-auto">
          
          {/* Desktop Slider View (Hidden on mobile) */}
          <div className="hidden md:block relative px-12">
            
            {/* Nav Buttons Desktop */}
            <button 
              onClick={prevDesktop} 
              className="absolute left-0 top-1/2 -translate-y-1/2 z-20 w-10 h-10 bg-dark-800 border border-white/10 rounded-full flex items-center justify-center text-white hover:bg-gold-500 hover:text-black transition-all shadow-lg"
            >
              <ChevronLeft size={24} />
            </button>
            <button 
              onClick={nextDesktop} 
              className="absolute right-0 top-1/2 -translate-y-1/2 z-20 w-10 h-10 bg-dark-800 border border-white/10 rounded-full flex items-center justify-center text-white hover:bg-gold-500 hover:text-black transition-all shadow-lg"
            >
              <ChevronRight size={24} />
            </button>

            {/* Slider Track - Adicionado py-10 para evitar corte do ícone flutuante */}
            <div className="overflow-hidden py-10">
               <motion.div 
                  className="flex -mx-4"
                  animate={{ x: `-${desktopIndex * 33.333}%` }}
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
               >
                 {testimonials.map((t) => (
                    <div key={t.id} className="w-1/3 px-4 flex-shrink-0">
                        <motion.div 
                            whileHover={{ y: -8, borderColor: "rgba(234, 179, 8, 0.3)" }}
                            className="bg-dark-900 border border-white/5 p-8 rounded-2xl relative flex flex-col items-center text-center h-full transition-all"
                        >
                            <TestimonialContent t={t} />
                        </motion.div>
                    </div>
                 ))}
               </motion.div>
            </div>
            
            {/* Desktop Dots */}
            <div className="flex justify-center gap-2 mt-2">
                {Array.from({ length: maxDesktopIndex + 1 }).map((_, i) => (
                    <button 
                        key={i} 
                        onClick={() => setDesktopIndex(i)}
                        className={`w-2 h-2 rounded-full transition-all ${i === desktopIndex ? 'bg-gold-500 w-6' : 'bg-gray-700 hover:bg-gray-500'}`} 
                    />
                ))}
            </div>
          </div>

          {/* Mobile Slider View */}
          <div className="md:hidden relative pt-8">
            <AnimatePresence mode="wait">
             <motion.div
                key={mobileIndex}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                className="bg-dark-900 border border-white/5 p-8 rounded-2xl relative flex flex-col items-center text-center min-h-[400px]"
             >
                <TestimonialContent t={testimonials[mobileIndex]} />
             </motion.div>
            </AnimatePresence>
             
             <div className="flex justify-center gap-4 mt-6">
                <button onClick={prevMobile} className="p-3 bg-dark-800 rounded-full text-white hover:bg-gold-500 hover:text-black transition-colors"><ChevronLeft size={20}/></button>
                <div className="flex gap-2 items-center">
                    {testimonials.map((_, i) => (
                        <div key={i} className={`w-2 h-2 rounded-full transition-all ${i === mobileIndex ? 'bg-gold-500 w-4' : 'bg-gray-700'}`} />
                    ))}
                </div>
                <button onClick={nextMobile} className="p-3 bg-dark-800 rounded-full text-white hover:bg-gold-500 hover:text-black transition-colors"><ChevronRight size={20}/></button>
             </div>
          </div>
        </div>

        <div className="text-center mt-12">
            <div className="flex items-center justify-center gap-2 text-gold-400 text-sm font-bold uppercase tracking-widest">
                <Star size={16} fill="currentColor" />
                <span>Mais de 1.200 alunas transformadas</span>
                <Star size={16} fill="currentColor" />
            </div>
        </div>
      </div>
    </section>
  );
};