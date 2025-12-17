import React, { useState, useEffect, useRef } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { ChevronDown, Sparkles, Shield, Heart, BookOpen, PlayCircle, FileText } from 'lucide-react';

export const Hero: React.FC<{ onCtaClick: () => void }> = ({ onCtaClick }) => {
  const { scrollY } = useScroll();
  const yContent = useTransform(scrollY, [0, 500], [0, 200]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);
  const yBackground = useTransform(scrollY, [0, 1000], [0, 400]);

  const [showProgram, setShowProgram] = useState(false);
  const [expandedModule, setExpandedModule] = useState<number | null>(null);
  
  const programRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  const programContent = [
    {
      title: "Introdução: Bem-vinda à Sua Nova Vida",
      topics: [
        "O compromisso com você mesma",
        "Como usar este manual com segurança total",
        "Como este guia foi criado: Base científica, inspiração e por que funciona"
      ]
    },
    {
      title: "Módulo 0: O Protocolo de Segurança",
      topics: [
        "0.1 Navegação Invisível: O guia de rastros digitais",
        "0.2 O Cofre Virtual: Criando seu e-mail e nuvem secretos",
        "0.3 Sinais de Alerta: Como saber se seu celular está grampeado"
      ]
    },
    {
      title: "Módulo 1: O Diagnóstico Silencioso",
      topics: [
        "1.1 A Química do Apego: Por que 'amor' e 'vício' se confundem",
        "1.2 O Ciclo da Esperança: Entendendo os altos e baixos",
        "1.3 Desvendando a Manipulação: O que é Gaslighting",
        "1.4 Seu Tipo de Vínculo: Teste rápido"
      ]
    },
    {
      title: "Módulo 2: Desintoxicação Emocional",
      topics: [
        "2.1 A Técnica da Pedra Cinza: Evitando conflitos",
        "2.2 O Inventário da Realidade: Fato vs. Ficção",
        "2.3 Recuperando a Sanidade: Confie em você"
      ]
    },
    {
      title: "Módulo 3: Reconstrução da Identidade",
      topics: [
        "3.1 Quem era você antes de tudo isso?",
        "3.2 Autoestima Blindada: Silenciando a crítica interna",
        "3.3 O Poder do 'Não': Limites sem medo"
      ]
    },
    {
      title: "Módulo 4: A Fortaleza Financeira",
      topics: [
        "4.1 Sua Reserva de Liberdade: Dinheiro em segredo",
        "4.2 Renda Extra Digital: Trabalhos pelo celular",
        "4.3 Blindagem Patrimonial: Protegendo o que é seu"
      ]
    },
    {
      title: "Módulo 5: Estratégia Jurídica e Logística",
      topics: [
        "5.1 Traduzindo seus Direitos: Guarda e pensão",
        "5.2 Documentação Essencial: Checklist",
        "5.3 O Dia D: O roteiro passo a passo da sua saída"
      ]
    },
    {
      title: "Módulo 6: Pós-Término e Manutenção",
      topics: [
        "6.1 A Crise de Abstinência: As primeiras 2 semanas",
        "6.2 Contato Zero Inteligente",
        "6.3 A Armadilha da 'Lua de Mel'"
      ]
    },
    {
      title: "Bônus e Extras",
      topics: [
        "Maternidade em Situação de Abuso",
        "Sono e Ansiedade",
        "O Radar de Relacionamentos (Red Flags)",
        "Sua Biblioteca de Apoio"
      ]
    }
  ];

  const toggleModule = (index: number) => {
    setExpandedModule(expandedModule === index ? null : index);
  };

  useEffect(() => {
    if (!showProgram) return;

    const handleInteraction = (e: Event) => {
      if (
        programRef.current && programRef.current.contains(e.target as Node) ||
        buttonRef.current && buttonRef.current.contains(e.target as Node)
      ) {
        return;
      }
      setShowProgram(false);
      setExpandedModule(null);
    };

    const handleScroll = () => {
      setShowProgram(false);
      setExpandedModule(null);
    };

    const timeoutId = setTimeout(() => {
        window.addEventListener('click', handleInteraction);
        window.addEventListener('scroll', handleScroll, { passive: true });
        window.addEventListener('touchmove', handleScroll, { passive: true });
    }, 50);

    return () => {
      clearTimeout(timeoutId);
      window.removeEventListener('click', handleInteraction);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('touchmove', handleScroll);
    };
  }, [showProgram]);

  const journeyCards = [
    {
      title: "Blindagem Emocional",
      icon: Shield,
      text: "Aprenda a não ser mais refém das atitudes alheias. Construa uma barreira impenetrável contra manipulações."
    },
    {
      title: "Autoestima Inabalável",
      icon: Sparkles,
      text: "Reconstrua sua autoimagem e sinta-se poderosa. Olhe no espelho e ame profundamente a mulher que você vê."
    },
    {
      title: "Relacionamentos Saudáveis",
      icon: Heart,
      text: "Pare de atrair problemas. Torne-se um ímã para pessoas que valorizam, respeitam e amam quem você realmente é."
    }
  ];

  const wordVariants = {
    hidden: { opacity: 0, scale: 0.85, y: 10 },
    visible: (i: number) => ({
      opacity: 1,
      scale: 1,
      y: 0,
      transition: {
        delay: 0.3 + (i * 0.15),
        duration: 0.8,
        ease: [0.2, 0.65, 0.3, 0.9] as [number, number, number, number],
      },
    }),
  };

  return (
    <>
      {/* 
         Alteração de Layout Mobile & Tablet:
         - Mobile (< md): justify-end, pb-32 (Mantido)
         - Tablet (md até lg): AGORA 'justify-end' também (era center), com 'md:pb-48'.
           Isso força o conteúdo para baixo no Tablet, deixando o rosto livre.
         - Desktop (lg+): justify-center, pb-0 (Centralizado padrão)
      */}
      <section className="relative h-screen flex flex-col justify-end lg:justify-center pb-32 md:pb-48 lg:pb-0 overflow-visible">
        {/* Background */}
        <motion.div 
          className="absolute inset-0 z-0 overflow-hidden"
          style={{ y: yBackground }}
        >
          <div 
            className="absolute inset-0 bg-cover bg-center bg-no-repeat scale-110" 
            style={{
              backgroundImage: 'url("https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=2864&auto=format&fit=crop")',
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-dark-900" />
        </motion.div>

        {/* Content */}
        <div className="container mx-auto px-6 relative z-10 text-center">
          <motion.div 
            style={{ y: yContent, opacity }}
            className="max-w-5xl mx-auto"
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="flex items-center justify-center gap-2 mb-4 md:mb-6"
            >
              <Sparkles className="text-gold-400 w-4 h-4 md:w-5 md:h-5" />
              <span className="text-gold-400 font-bold tracking-[0.2em] uppercase text-xs md:text-sm shadow-black drop-shadow-md">
                Método Exclusivo
              </span>
              <Sparkles className="text-gold-400 w-4 h-4 md:w-5 md:h-5" />
            </motion.div>

            {/* Typography */}
            <h1 className="font-display font-bold text-white leading-none mb-6 md:mb-8 uppercase flex flex-col w-fit mx-auto md:block md:w-full drop-shadow-lg">
              <motion.span 
                custom={0}
                variants={wordVariants}
                initial="hidden"
                animate="visible"
                className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl block self-start pr-4 md:pr-0 md:inline-block md:mr-4"
              >
                DESPERTE 
              </motion.span>
              
              <motion.span 
                custom={1}
                variants={wordVariants}
                initial="hidden"
                animate="visible"
                className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl block self-end pl-4 md:pl-0 md:inline-block"
              >
                EM VOCÊ
              </motion.span>
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
              className="text-gray-200 text-base md:text-xl leading-relaxed mb-8 md:mb-10 max-w-2xl mx-auto px-4 md:px-0 drop-shadow-md"
            >
              O caminho definitivo para eliminar a dependência emocional, 
              resgatar sua autoestima e governar sua própria vida.
            </motion.p>

            <motion.button
              onClick={onCtaClick}
              whileHover={{ scale: 1.05, boxShadow: "0 0 30px rgba(234,179,8,0.4)" }}
              whileTap={{ scale: 0.95 }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.0 }}
              className="bg-gradient-to-r from-gold-600 to-gold-400 text-black font-extrabold text-sm md:text-lg px-8 py-3.5 md:px-10 md:py-4 rounded-full shadow-lg uppercase tracking-wide w-full sm:w-auto"
            >
              Quero Minha Coroa
            </motion.button>
          </motion.div>
        </div>
        
        {!showProgram && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1, y: [0, 10, 0] }}
            transition={{ delay: 1.5, duration: 2, repeat: Infinity }}
            className="absolute bottom-6 md:bottom-10 left-1/2 -translate-x-1/2 text-white/50 pointer-events-none"
          >
            <ChevronDown size={24} className="md:w-8 md:h-8" />
          </motion.div>
        )}
      </section>

      {/* Jornada Section */}
      <section className="bg-black py-16 md:py-24 relative overflow-visible z-20">
        <div className="container mx-auto px-6 relative z-10">
          <div className="text-center mb-10 md:mb-16">
            <h2 className="font-display text-3xl md:text-5xl text-white mb-4 md:mb-6">
              Sua Jornada de <span className="text-gold-400 bg-gold-500/10 px-2 rounded">Transformação</span>
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto text-base md:text-lg">
              O método foi desenhado para você que cansou de aceitar menos do que merece.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 md:gap-8 mb-10 md:mb-12">
            {journeyCards.map((card, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ y: -15 }}
                transition={{ duration: 0.3 }}
                viewport={{ once: true }}
                className="bg-dark-800 border border-white/10 p-6 md:p-8 rounded-3xl cursor-default"
              >
                <div className="w-12 h-12 md:w-14 md:h-14 bg-dark-900 rounded-2xl flex items-center justify-center mb-4 md:mb-6 border border-white/5">
                  <card.icon className="text-gold-400 w-6 h-6 md:w-7 md:h-7" />
                </div>
                <h3 className="text-lg md:text-xl font-bold text-white mb-3 md:mb-4">{card.title}</h3>
                <p className="text-gray-400 leading-relaxed text-sm md:text-base">
                  {card.text}
                </p>
              </motion.div>
            ))}
          </div>

          <div className="text-center relative z-50">
            <motion.button
              ref={buttonRef}
              onClick={() => setShowProgram(!showProgram)}
              animate={!showProgram ? {
                scale: [1, 1.05, 1],
                boxShadow: ["0 0 0px rgba(234,179,8,0)", "0 0 25px rgba(234,179,8,0.5)", "0 0 0px rgba(234,179,8,0)"]
              } : {}}
              transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`relative z-30 inline-flex items-center justify-center gap-2 px-6 py-3 md:px-8 md:py-4 text-xs md:text-base rounded-full font-bold uppercase tracking-wider transition-all duration-300 border w-full sm:w-auto ${
                showProgram 
                  ? 'bg-gold-500 text-black border-gold-400' 
                  : 'bg-white text-black border-white'
              }`}
            >
              Ver Conteúdo Programático
              <motion.div animate={{ rotate: showProgram ? 180 : 0 }}>
                <ChevronDown size={20} />
              </motion.div>
            </motion.button>

            {/* Popover */}
            <AnimatePresence>
              {showProgram && (
                <motion.div
                  ref={programRef}
                  initial={{ opacity: 0, y: -20, scale: 0.95 }}
                  animate={{ opacity: 1, y: 10, scale: 1 }}
                  exit={{ opacity: 0, y: -20, scale: 0.95 }}
                  transition={{ duration: 0.2 }}
                  className="absolute left-0 right-0 md:left-1/2 md:-translate-x-1/2 md:w-[700px] w-full mx-auto z-[60] bg-dark-900/95 backdrop-blur-xl border border-gold-500/30 rounded-2xl shadow-2xl overflow-hidden mt-2 max-h-[70vh] md:max-h-[60vh] flex flex-col"
                >
                  <div className="p-1 bg-gradient-to-r from-purple-900 via-gold-500 to-purple-900 opacity-20 h-1 absolute top-0 w-full" />
                  
                  <div className="flex-1 overflow-y-auto custom-scrollbar p-4 md:p-6 text-left">
                    <div className="flex items-center gap-3 mb-4 md:mb-6 border-b border-white/10 pb-4 sticky top-0 bg-dark-900/95 z-10">
                        <BookOpen className="text-gold-500 w-5 h-5 md:w-6 md:h-6" />
                        <h3 className="text-white font-display font-bold text-lg md:text-xl">Estrutura do Curso</h3>
                    </div>
                    
                    <div className="space-y-2 md:space-y-3">
                      {programContent.map((module, index) => (
                        <div key={index} className="bg-dark-800/50 rounded-xl overflow-hidden border border-white/5">
                            <button 
                                onClick={() => toggleModule(index)}
                                className="w-full flex items-center justify-between p-3 md:p-4 text-left group"
                            >
                                <div className="flex items-center gap-3">
                                    <div className={`w-6 h-6 md:w-8 md:h-8 rounded-full flex items-center justify-center transition-colors shrink-0 ${expandedModule === index ? 'bg-gold-500 text-black' : 'bg-dark-700 text-gray-400'}`}>
                                        <PlayCircle size={14} className={expandedModule === index ? 'fill-black' : ''} />
                                    </div>
                                    <span className={`font-semibold text-xs md:text-base pr-2 ${expandedModule === index ? 'text-white' : 'text-gray-300'}`}>
                                        {module.title}
                                    </span>
                                </div>
                                <ChevronDown 
                                    size={16} 
                                    className={`text-gray-500 transition-transform ${expandedModule === index ? 'rotate-180 text-gold-500' : ''}`}
                                />
                            </button>

                            <AnimatePresence>
                                {expandedModule === index && (
                                    <motion.div
                                        initial={{ height: 0, opacity: 0 }}
                                        animate={{ height: 'auto', opacity: 1 }}
                                        exit={{ height: 0, opacity: 0 }}
                                    >
                                        <div className="px-3 pb-3 pl-[2.8rem] md:pl-[3.25rem] md:px-4 md:pb-4">
                                            <ul className="space-y-2 border-l-2 border-white/5 pl-3 md:pl-4">
                                                {module.topics.map((topic, tIndex) => (
                                                    <li key={tIndex} className="text-xs md:text-sm text-gray-400 flex items-start gap-2 leading-relaxed">
                                                        <FileText size={12} className="mt-0.5 text-gold-500/50 shrink-0" />
                                                        <span>{topic}</span>
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </section>
    </>
  );
};