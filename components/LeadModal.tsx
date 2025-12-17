import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Loader2, CheckCircle, Diamond, Mail, User, ArrowRight, Lock } from 'lucide-react';

interface Props {
  isOpen: boolean;
  onClose: () => void;
}

export const LeadModal: React.FC<Props> = ({ isOpen, onClose }) => {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', story: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    // Simulate Backend API Call
    setTimeout(() => {
      setLoading(false);
      setSuccess(true);
    }, 2000);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/95 backdrop-blur-sm"
          />
          
          <motion.div
            initial={{ scale: 0.9, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 20 }}
            className="relative bg-dark-900 border border-white/10 w-full max-w-lg rounded-3xl overflow-hidden shadow-2xl"
          >
            {/* Modal Header Decoration */}
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-purple-500 via-gold-500 to-purple-500" />
            
            <button 
              onClick={onClose}
              className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors z-10"
            >
              <X size={24} />
            </button>

            {success ? (
              <div className="p-10 text-center">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring" }}
                  className="w-24 h-24 bg-purple-600 rounded-full flex items-center justify-center mx-auto mb-6 shadow-[0_0_30px_rgba(147,51,234,0.5)]"
                >
                  <CheckCircle className="w-12 h-12 text-white" />
                </motion.div>
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                >
                    <h3 className="font-display text-3xl font-bold text-white mb-2">Bem-vinda! 🎉</h3>
                    <p className="text-gray-300 mb-6 text-lg">
                    Enviamos os primeiros passos para <span className="text-white font-bold bg-white/10 px-2 py-0.5 rounded">{formData.email}</span>.
                    </p>
                    
                    <div className="bg-dark-800 rounded-xl p-4 mb-8 border border-white/5 text-left flex items-start gap-3">
                        <div className="bg-purple-500/20 p-2 rounded-lg shrink-0">
                            <Mail size={20} className="text-purple-400"/>
                        </div>
                        <p className="text-sm text-gray-400">Confira sua caixa de entrada (e a pasta de spam ou promoções) para não perder nada importante.</p>
                    </div>

                    <button 
                        onClick={() => window.location.href = '#'} 
                        className="w-full bg-gradient-to-r from-purple-600 to-purple-800 text-white font-bold py-3 md:py-4 rounded-xl hover:brightness-110 transition-all shadow-lg flex items-center justify-center gap-2"
                    >
                        Quero Acesso Completo Agora <ArrowRight size={20}/>
                    </button>
                    <p className="text-xs text-gray-600 mt-4">Oferta especial por tempo limitado.</p>
                </motion.div>
              </div>
            ) : (
              <div className="p-8 md:p-10">
                <div className="text-center mb-8">
                  <div className="w-12 h-12 bg-dark-800 rounded-full flex items-center justify-center mx-auto mb-4 border border-white/5">
                     <Diamond className="text-purple-500 w-6 h-6" />
                  </div>
                  <h3 className="font-display text-2xl md:text-3xl font-bold text-white mb-2">
                    Método Mulher Soberana
                  </h3>
                  <p className="text-gray-400 text-sm">
                    O Fim da Dependência Emocional
                  </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-purple-300 uppercase ml-1">Nome Completo *</label>
                    <div className="relative">
                        <User className="absolute left-4 top-3.5 text-gray-500 w-5 h-5" />
                        <input
                        required
                        type="text"
                        className="w-full bg-dark-800 border border-white/10 rounded-xl pl-12 pr-4 py-3.5 text-white placeholder-gray-600 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-all"
                        placeholder="Digite seu nome"
                        value={formData.name}
                        onChange={(e) => setFormData({...formData, name: e.target.value})}
                        />
                    </div>
                  </div>
                  
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-purple-300 uppercase ml-1">E-mail *</label>
                    <div className="relative">
                        <Mail className="absolute left-4 top-3.5 text-gray-500 w-5 h-5" />
                        <input
                        required
                        type="email"
                        className="w-full bg-dark-800 border border-white/10 rounded-xl pl-12 pr-4 py-3.5 text-white placeholder-gray-600 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-all"
                        placeholder="seu@email.com"
                        value={formData.email}
                        onChange={(e) => setFormData({...formData, email: e.target.value})}
                        />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-bold text-purple-300 uppercase ml-1">Qual seu maior desafio hoje? <span className="text-gray-500 font-normal lowercase">(Opcional)</span></label>
                    <textarea
                      className="w-full bg-dark-800 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-all h-24 resize-none"
                      placeholder="Conte brevemente sua história..."
                      value={formData.story}
                      onChange={(e) => setFormData({...formData, story: e.target.value})}
                    />
                  </div>

                  <div className="flex items-start gap-3 pt-2">
                    <input type="checkbox" required className="mt-1 rounded border-gray-600 bg-dark-800 text-purple-600 focus:ring-purple-500" />
                    <p className="text-xs text-gray-400">Concordo em receber comunicações e ofertas do Método Mulher Soberana de acordo com a Política de Privacidade.</p>
                  </div>

                  <button
                    disabled={loading}
                    className="w-full bg-purple-600 hover:bg-purple-500 text-white font-bold py-3 md:py-4 rounded-xl transition-all transform active:scale-95 flex items-center justify-center gap-2 shadow-lg shadow-purple-900/20"
                  >
                    {loading ? <Loader2 className="animate-spin" /> : (
                        <>
                            Quero Acesso aos Primeiros Passos Grátis 
                            <ArrowRight size={18} />
                        </>
                    )}
                  </button>
                </form>
                
                <div className="mt-6 flex justify-center items-center gap-2 text-[10px] text-gray-600 uppercase tracking-wider">
                    <Lock size={12} /> Seus dados estão 100% seguros
                </div>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};