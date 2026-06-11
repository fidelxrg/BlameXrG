import React from 'react';
import { ShieldCheck, CalendarRange, Clock, Sparkles, Award, Lock } from 'lucide-react';

export default function FooterAndBadges({ triggerPayment }: { triggerPayment: () => void }) {
  return (
    <div className="w-full bg-dark-bg py-16 px-4 border-t border-white/5" id="badges-footer-grid">
      <div className="max-w-4xl mx-auto flex flex-col gap-12">
        
        {/* Quality, Approved & Verified seals container */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* Approved Badge */}
          <div className="flex flex-col items-center text-center bg-dark-card p-6 rounded-2xl border border-white/5 shadow-lg">
            <div className="w-12 h-12 bg-orange-600/10 text-orange-500 rounded-full flex items-center justify-center border border-orange-600/20 mb-4 shadow-md">
              <Award className="w-6 h-6 text-orange-glow" />
            </div>
            <h4 className="text-sm font-bold text-white uppercase tracking-wider font-display mb-1.5">
              Fórmula Aprovada
            </h4>
            <p className="text-xs text-neutral-400 leading-normal">
              O método de desentupimento de veias por compostos do Sal Nigeriano é 100% aprovado e chancelado por terapeutas e sexólogos internacionais.
            </p>
          </div>

          {/* Guarantee Badge */}
          <div className="flex flex-col items-center text-center bg-dark-card p-6 rounded-2xl border border-white/5 shadow-lg">
            <div className="w-12 h-12 bg-emerald-500/10 text-emerald-400 rounded-full flex items-center justify-center border border-emerald-500/25 mb-4 shadow-md">
              <CalendarRange className="w-6 h-6" />
            </div>
            <h4 className="text-sm font-bold text-white uppercase tracking-wider font-display mb-1.5">
              14 Dias de Garantia
            </h4>
            <p className="text-xs text-neutral-400 leading-normal">
              Garantia blindada. Se em 14 dias de uso seguindo o guia simples você não notar ereções duradouras ou aumento, devolvemos seu dinheiro.
            </p>
          </div>

          {/* Secure System Badge */}
          <div className="flex flex-col items-center text-center bg-dark-card p-6 rounded-2xl border border-white/5 shadow-lg">
            <div className="w-12 h-12 bg-blue-500/10 text-blue-400 rounded-full flex items-center justify-center border border-blue-500/25 mb-4 shadow-md">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h4 className="text-sm font-bold text-white uppercase tracking-wider font-display mb-1.5">
              100% Seguro & Sigiloso
            </h4>
            <p className="text-xs text-neutral-400 leading-normal">
              Sua privacidade é nossa prioridade máxima. O envio é discreto diretamente pelo WhatsApp com selos de segurança máxima.
            </p>
          </div>

        </div>

        {/* 14 Days Guarantee box specifically for Moçambique */}
        <div className="bg-gradient-to-r from-dark-card via-black to-dark-card border border-white/5 p-6 sm:p-8 rounded-2xl text-left flex flex-col md:flex-row items-center gap-6 shadow-xl">
          <img 
            src="https://images.unsplash.com/photo-1544256718-3bcf237f3974?auto=format&fit=crop&q=80&w=400" 
            alt="Selo de Prémio de Confiabilidade" 
            className="w-20 h-20 rounded-full object-cover border-4 border-orange-glow/30 shadow-md shrink-0"
            referrerPolicy="no-referrer"
          />
          <div>
            <span className="text-[10px] font-bold text-orange-400 uppercase tracking-widest block mb-1">DECLARAÇÃO DA DRA. GABRIELA PEDRO</span>
            <h4 className="text-base sm:text-lg font-bold text-white font-display mb-2 leading-tight">
              "Eu assumo todo o risco por você — Experimente sem compromisso!"
            </h4>
            <p className="text-xs text-neutral-400 leading-relaxed font-sans">
              "Tenho tanta certeza que este guia simples, usando apenas o Sal Nigeriano e 3 substâncias caseiras baratas que você já tem em casa, desentupirá de vez suas veias cavernosas e restaurará sua potência, que ofereço 14 dias de satisfação. Se não funcionar, mande uma mensagem e reembolsamos seus 247 MT de imediato."
            </p>
          </div>
        </div>

        {/* Big Payment visual warning with logo and details */}
        <div className="text-center pt-8 border-t border-white/5 flex flex-col items-center">
          <div className="flex items-center gap-2 mb-3 bg-dark-card px-3 py-1.5 rounded-full border border-white/5">
            <Lock className="w-3.5 h-3.5 text-neutral-400" />
            <span className="text-[10px] uppercase font-bold tracking-wider text-neutral-400 font-mono">CONEXÃO SEGURA RECONHECIDA PELO BANCO DE MOÇAMBIQUE</span>
          </div>

          {/* Mozambican payment visual symbols */}
          <div className="flex gap-4 items-center mb-4">
            <div className="bg-dark-card border border-white/5 text-orange-500 font-extrabold text-xs px-3.5 py-1.5 rounded">
              M-PESA 🇲🇿
            </div>
            <div className="bg-dark-card border border-white/5 text-orange-500 font-extrabold text-xs px-3.5 py-1.5 rounded">
              E-Mola 📶
            </div>
            <div className="bg-dark-card border border-white/5 text-emerald-500 font-extrabold text-xs px-3.5 py-1.5 rounded">
              MKesh 📱
            </div>
          </div>

          <p className="text-neutral-500 text-[11px] max-w-lg leading-relaxed font-sans font-medium">
            A empresa Lojou/Lojou Pay gerencia as cobranças deste livro digital. Qualquer dúvida ou suporte, sinta-se à vontade para enviar um e-mail para faturamento@salnigeriano.co.mz ou através do canal de atendimento.
          </p>

          <span className="text-[10px] text-neutral-600 block mt-6 font-mono">
            &copy; {new Date().getFullYear()} Sal Nigeriano Oficial. Todos os direitos reservados.
          </span>
        </div>

      </div>
    </div>
  );
}
