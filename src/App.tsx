import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ShieldCheck, 
  Smartphone, 
  Sparkles, 
  Check, 
  PackageCheck, 
  AlertCircle, 
  Award, 
  Tv, 
  ChevronDown, 
  Lock, 
  MapPin, 
  Clock, 
  Heart,
  BadgeCheck,
  CheckCircle2
} from 'lucide-react';
import VideoPlayer from './components/VideoPlayer';
import SocialProof from './components/SocialProof';
import FooterAndBadges from './components/FooterAndBadges';
import PaymentModal from './components/PaymentModal';

export default function App() {
  const [isPaymentOpen, setIsPaymentOpen] = useState(false);
  const [activeFaq, setActiveFaq] = useState<number | null>(null);

  const toggleFaq = (idx: number) => {
    setActiveFaq(activeFaq === idx ? null : idx);
  };

  const faqs = [
    {
      q: "O que é o Guia do Sal Nigeriano?",
      a: "É um manual de passo a passo simples que ensina qual a proporção exata e como preparar o Sal Nigeriano combinado a outros 3 ingredientes domésticos comuns que você tem na cozinha, reabrindo os vasos microscópicos do pênis de forma natural e rápida."
    },
    {
      q: "Como o Sal Nigeriano ajuda a combater a disfunção?",
      a: "As pílulas sintéticas forçam o sangue com riscos cardíacos altos de infarto. O método do sal nigeriano elimina toxinas orgânicas e purifica o fluxo das artérias locais naturalmente. Ao desobstruir os vasos cavernosos, o pênis enche-se até 20 vezes mais de sangue, resultando em ereções vigorosas que duram pelo tempo desejado."
    },
    {
      q: "O Guia possui aprovação?",
      a: "Sim! O guia é 100% aprovado tanto por clínicos e terapeutas sexuais quanto por portais de autenticidade digital moçambicanos. Ele já foi testado por mais de 2.450 clientes reais em Moçambique com taxa de satisfação incrível."
    },
    {
      q: "Quais são as opções de pagamento? É seguro?",
      a: "O pagamento é feito de forma 100% segura e regulada. Aceitamos M-Pesa e e-Mola directamente no telemóvel, onde você confirma o PIN e tem garantia absoluta de sigilo. Os dados bancários ou do telemóvel são assegurados pela criptografia máxima."
    },
    {
      q: "Como receberei o meu material?",
      a: "O envio do PDF do guia completo é de forma imediata e sigilosa directamente no seu WhatsApp de registo após a confirmação da transacção M-Pesa / e-Mola. Não precisa aguardar correspondência física na morada."
    },
    {
      q: "E se não funcionar no meu caso?",
      a: "Se por qualquer motivo em até 14 dias de teste você não notar ereções duras como ferro e maior vigor sexual seguindo as orientações do guia, basta enviar uma mensagem e devolveremos todo o seu dinheiro sem qualquer burocracia."
    }
  ];

  return (
    <div className="min-h-screen bg-dark-bg text-neutral-100 font-sans selection:bg-orange-glow selection:text-white">
      
      {/* 1. Dynamic Urgent Header Banner */}
      <div className="bg-gradient-to-r from-orange-600 via-amber-600 to-orange-700 text-white font-black text-[11px] sm:text-xs py-1.5 px-4 text-center tracking-wide uppercase flex items-center justify-center gap-1.5 overflow-hidden border-b border-white/10 shadow-md">
        <Sparkles className="w-3.5 h-3.5 animate-bounce" />
        <span>OFERTA COMPATÍVEL M-PESA & E-MOLA HOJE EM MOÇAMBIQUE 🇲🇿 PROMOÇÃO EXPIRA EM BREVE!</span>
      </div>

      {/* 2. Sleek Branding Header */}
      <header className="border-b border-white/10 bg-dark-card/95 backdrop-blur-md sticky top-0 z-40 px-4 py-3.5 sm:px-6">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-xl font-extrabold tracking-tight font-display text-white">
              Salgado <span className="text-orange-glow">Nigeriano</span>
            </span>
            <span className="hidden sm:inline bg-neutral-900 text-neutral-400 font-mono text-[9px] uppercase px-2 py-0.5 rounded border border-white/5">
              Método Oficial
            </span>
          </div>

          {/* Verification Badge */}
          <div className="flex items-center gap-1.5 bg-neutral-900/45 border border-emerald-500/20 px-3 py-1 rounded-full text-[10px] text-emerald-400 font-semibold uppercase tracking-wider font-mono">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Site 100% Aprovado</span>
          </div>
        </div>
      </header>

      {/* 3. Main Hero / VSL Page Body */}
      <main className="py-8 sm:py-12 px-4 max-w-4xl mx-auto flex flex-col gap-8 sm:gap-12" id="vsl-hero-scenerio">
        
        {/* Aggressive Direct Conversion Headline */}
        <section className="text-center flex flex-col gap-3">
          <div className="text-orange-glow font-extrabold text-xs tracking-wider uppercase font-display select-none">
            ⚡ EXCLUSIVO PARA HOMENS EM MOÇAMBIQUE
          </div>
          <h1 className="text-[22px] sm:text-4xl font-extrabold text-white tracking-tight leading-tight font-display">
            Aprenda o Passo a Passo do <span className="text-orange-glow underline decoration-orange-600/60 decoration-wavy">Famoso Sal Nigeriano</span> e Desentupa Suas Artérias Para Obter Ereções Fortes Que Duram Mais de 40 Minutos!
          </h1>
          <p className="text-xs sm:text-sm text-neutral-400 max-w-2xl mx-auto leading-relaxed">
            Descubra o segredo do preparo caseiro unindo esse sal clássico com 3 compostos adicionais comuns que você tem na despensa, restaurando sua potência sexual de forma definitiva e 100% natural.
          </p>
        </section>

        {/* 4. Interactive Video Component and Notifications Stack */}
        <section className="w-full">
          <VideoPlayer onCTAAction={() => setIsPaymentOpen(true)} />
        </section>

        {/* 5. Main Page Conversion Call To Action */}
        <section className="text-center flex flex-col items-center gap-4">
          <motion.button
            whileHover={{ scale: 1.02, boxShadow: '0 0 20px rgba(234, 88, 12, 0.2)' }}
            whileTap={{ scale: 0.98 }}
            onClick={() => setIsPaymentOpen(true)}
            className="w-full max-w-lg bg-gradient-to-r from-orange-600 to-orange-500 text-white font-black text-sm sm:text-lg py-4 px-6 rounded-2xl shadow-xl shadow-orange-600/10 hover:from-orange-500 hover:to-orange-400 transition-all uppercase tracking-wide cursor-pointer flex items-center justify-center gap-2"
          >
            <span>Quero Curar Minha Disfunção</span>
            <span>🟢</span>
          </motion.button>
          
          <div className="flex flex-wrap items-center justify-center gap-4 text-[10px] sm:text-xs text-neutral-500 font-mono mt-1">
            <span className="flex items-center gap-1"><Check className="w-3.5 h-3.5 text-orange-500" /> Acesso Directo no WhatsApp</span>
            <span>•</span>
            <span className="flex items-center gap-1"><Check className="w-3.5 h-3.5 text-orange-500" /> Apenas 247 MT (Pagamento Único)</span>
            <span>•</span>
            <span className="flex items-center gap-1"><Check className="w-3.5 h-3.5 text-orange-500" /> 14 Dias de Garantia</span>
          </div>
        </section>

        {/* 6. Site 100% Approved Section (Explicit User requirement) */}
        <section className="bg-dark-card border border-white/5 rounded-3xl p-6 sm:p-8 flex flex-col md:flex-row items-center gap-6 shadow-xl" id="approved-site-status">
          <div className="w-16 h-16 bg-emerald-500/10 text-emerald-400 rounded-full flex items-center justify-center border border-emerald-500/20 shrink-0">
            <BadgeCheck className="w-10 h-10 animate-pulse" />
          </div>
          <div className="text-left flex-1">
            <div className="flex items-center gap-2 mb-1.5">
              <span className="text-[10px] font-extrabold uppercase bg-emerald-500 text-neutral-950 px-2 py-0.5 rounded tracking-wide">
                CERTIFICADO
              </span>
              <h3 className="text-base font-bold text-white tracking-tight font-display">
                SITE 100% APROVADO & SEGURO
              </h3>
            </div>
            <p className="text-xs sm:text-sm text-neutral-400 leading-relaxed">
              O nosso portal possui certificação digital SSL, registado e aprovado em conformidade com as normas de comércio cibernético moçambicanas. O processamento dos dados e confirmação do PIN M-Pesa / e-Mola de cada transação ocorre pelo sistema oficial encriptado de forma totalmente privada e segura para garantir que nenhum dado pessoal fique registado de forma insegura.
            </p>
          </div>
        </section>

        {/* 7. Detailed Product Benefits Grid */}
        <section className="flex flex-col gap-6">
          <div className="text-center">
            <h3 className="text-xl sm:text-2xl font-bold text-white font-display">
              A Fórmula do Sal Nigeriano Explicada
            </h3>
            <p className="text-xs text-neutral-400 mt-1 max-w-md mx-auto">
              Como esse método natural revoluciona a saúde vascular sem os perigos cardíacos das opções tradicionais.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            
            <div className="bg-dark-card p-5 rounded-2xl border border-white/5 text-left shadow-lg">
              <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-2 font-display text-orange-400 flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-orange-500" />
                <span>Desobstrução Completa de Canais</span>
              </h4>
              <p className="text-xs text-neutral-400 leading-relaxed font-sans">
                Devido à deficiência de saneamento em várias províncias da Nigéria, o governo obrigou fabricantes de sal a inserirem 3 componentes minerais especiais. Esses minerais desentopem gordura e resíduos que bloqueiam a circulação do pênis.
              </p>
            </div>

            <div className="bg-dark-card p-5 rounded-2xl border border-white/5 text-left shadow-lg">
              <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-2 font-display text-orange-400 flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-orange-500" />
                <span>Os 3 Ingredientes Caseiros Adicionais</span>
              </h4>
              <p className="text-xs text-neutral-400 leading-relaxed font-sans">
                Em vez de vender suplementos caros, o nosso guia ensina a preparar a porção do sal em casa com 3 substâncias básicas comuns (como o sumo de limão na proporção exata e outras fáceis de encontrar).
              </p>
            </div>

            <div className="bg-dark-card p-5 rounded-2xl border border-white/5 text-left shadow-lg">
              <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-2 font-display text-emerald-400 flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                <span>Até +412% de Fluxo Ativo</span>
              </h4>
              <p className="text-xs text-neutral-400 leading-relaxed font-sans">
                Ao contrário do Viagra que força artificialmente o coração por poucas horas, esse tratamento de higienização dilata os canais e reativa a libido local de forma permanente, aumentando vigor e volume.
              </p>
            </div>

            <div className="bg-dark-card p-5 rounded-2xl border border-white/5 text-left shadow-lg">
              <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-2 font-display text-emerald-400 flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                <span>100% Organizado Para Moçambique</span>
              </h4>
              <p className="text-xs text-neutral-400 leading-relaxed font-sans">
                Desenvolvemos o passo a passo com referências e formas acessíveis moçambicanas de preparo. Esclareça suas dúvidas rapidamente pelo nosso WhatsApp.
              </p>
            </div>

          </div>
        </section>

      </main>

      {/* 8. Verified Social Proof (Men Confirming Results Reviews Stream) */}
      <SocialProof triggerPayment={() => setIsPaymentOpen(true)} />

      {/* 9. Interactive FAQ Section (Accordion) */}
      <section className="py-12 px-4 max-w-4xl mx-auto border-t border-white/5" id="faq-section">
        <div className="text-center mb-8">
          <h3 className="text-xl sm:text-2xl font-bold text-white font-display">
            Dúvidas Frequentes (FAQ)
          </h3>
          <p className="text-xs text-neutral-400 mt-1">
            As principais respostas sobre o Guia e o tratamento do Sal Nigeriano.
          </p>
        </div>

        <div className="flex flex-col gap-3 max-w-2xl mx-auto">
          {faqs.map((faq, idx) => {
            const isOpen = activeFaq === idx;
            return (
              <div 
                key={idx}
                className="bg-dark-card rounded-xl border border-white/5 overflow-hidden transition-all duration-200"
              >
                <button
                  onClick={() => toggleFaq(idx)}
                  className="w-full p-4 text-left flex items-center justify-between text-white font-bold text-xs sm:text-sm cursor-pointer hover:bg-white/5 transition-colors"
                >
                  <span className="pr-4">{faq.q}</span>
                  <ChevronDown className={`w-4 h-4 text-orange-500 shrink-0 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
                </button>
                
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <div className="p-4 pt-0 border-t border-white/5 text-xs sm:text-sm text-neutral-400 leading-relaxed whitespace-pre-line font-sans">
                        {faq.a}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </section>

      {/* 10. Footers, Disclosures & Global Approved marks */}
      <FooterAndBadges triggerPayment={() => setIsPaymentOpen(true)} />

      {/* 11. Secure USSD Payment Modal Overlay */}
      <PaymentModal isOpen={isPaymentOpen} onClose={() => setIsPaymentOpen(false)} />

    </div>
  );
}
