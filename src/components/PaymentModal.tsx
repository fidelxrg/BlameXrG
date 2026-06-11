import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ShoppingBag, BadgeAlert, ShieldAlert, Check, Loader2, KeyRound } from 'lucide-react';

interface PaymentModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function PaymentModal({ isOpen, onClose }: PaymentModalProps) {
  const [step, setStep] = useState<'details' | 'pin_prompt' | 'processing' | 'success'>('details');
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [phone, setPhone] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'mpesa' | 'emola'>('mpesa');
  const [pin, setPin] = useState('');
  const [pinError, setPinError] = useState('');

  const price = 247; // 247 MT

  const handleNextStep = (e: React.FormEvent) => {
    e.preventDefault();
    if (!nome || !whatsapp || !phone) {
      alert('Por favor, preencha todos os campos obrigatórios!');
      return;
    }
    setStep('pin_prompt');
  };

  const handlePinSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (pin.length < 4) {
      setPinError('Insira o seu PIN de segurança válido (mínimo de 4 dígitos)');
      return;
    }
    setPinError('');
    setStep('processing');
    
    // Simulate payment confirmation
    setTimeout(() => {
      setStep('success');
    }, 2500);
  };

  // Re-initialize state
  const handleReset = () => {
    setStep('details');
    setNome('');
    setEmail('');
    setWhatsapp('');
    setPhone('');
    setPin('');
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
      <div 
        className="relative w-full max-w-lg bg-neutral-900 rounded-3xl border border-neutral-800 shadow-2xl overflow-hidden text-left"
        id="payment-modal-card"
      >
        
        {/* Header decoration */}
        <div className="bg-gradient-to-r from-amber-500 to-amber-600 px-6 py-4 flex items-center justify-between text-neutral-950">
          <div className="flex items-center gap-2">
            <ShoppingBag className="w-5 h-5 font-bold" />
            <span className="font-extrabold text-sm sm:text-base tracking-tight font-display">
              FINALIZAR PEDIDO SEGURO
            </span>
          </div>
          <button 
            type="button"
            onClick={onClose}
            className="p-1 rounded-full text-neutral-950 hover:bg-black/10 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Area dynamic step switching */}
        <div className="p-6">
          
          {step === 'details' && (
            <form onSubmit={handleNextStep} className="flex flex-col gap-4">
              
              {/* Product and Price card */}
              <div className="bg-neutral-950 p-4 rounded-xl border border-neutral-800/80 flex items-center justify-between">
                <div>
                  <h4 className="text-white text-xs sm:text-sm font-bold font-display">
                    Guia Receita do Sal Nigeriano
                  </h4>
                  <p className="text-[10px] text-amber-500 font-semibold uppercase tracking-wider">
                    Envio imediato via WhatsApp 🟢
                  </p>
                </div>
                <div className="text-right">
                  <span className="text-neutral-500 text-[10px] block line-through">
                    500.00 MT
                  </span>
                  <span className="text-emerald-400 font-extrabold text-base sm:text-lg font-mono">
                    {price.toFixed(2)} MT
                  </span>
                </div>
              </div>

              {/* Order form */}
              <div className="flex flex-col gap-3">
                
                <div>
                  <label className="block text-[11px] text-neutral-400 font-bold mb-1 uppercase font-display">
                    Nome Completo <span className="text-amber-500">*</span>
                  </label>
                  <input 
                    type="text"
                    required
                    placeholder="Ex: Alfredo Pedro da Silva"
                    value={nome}
                    onChange={(e) => setNome(e.target.value)}
                    className="w-full bg-neutral-950 border border-neutral-800 rounded-lg px-3 py-2 text-xs sm:text-sm text-white focus:outline-none focus:border-amber-500 font-sans"
                  />
                </div>

                <div>
                  <label className="block text-[11px] text-neutral-400 font-bold mb-1 uppercase font-display">
                    E-mail <span className="text-neutral-500">(Opcional)</span>
                  </label>
                  <input 
                    type="email"
                    placeholder="Ex: alfredo@gmail.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-neutral-950 border border-neutral-800 rounded-lg px-3 py-2 text-xs sm:text-sm text-white focus:outline-none focus:border-amber-500 font-sans"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] text-neutral-400 font-bold mb-1 uppercase font-display">
                      WhatsApp (+258) <span className="text-amber-500">*</span>
                    </label>
                    <div className="flex">
                      <span className="bg-neutral-950 border border-neutral-800 border-r-0 rounded-l-lg px-2.5 py-2 text-xs sm:text-sm text-neutral-400 flex items-center font-mono">+258</span>
                      <input 
                        type="tel"
                        required
                        maxLength={9}
                        placeholder="871234567"
                        value={whatsapp}
                        onChange={(e) => setWhatsapp(e.target.value.replace(/\D/g, ''))}
                        className="w-full bg-neutral-950 border border-neutral-800 rounded-r-lg px-3 py-2 text-xs sm:text-sm text-white focus:outline-none focus:border-amber-500 font-mono"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] text-neutral-400 font-bold mb-1 uppercase font-display">
                      Método de Pagamento <span className="text-amber-500">*</span>
                    </label>
                    <div className="flex gap-2 h-[38px] justify-between">
                      <button
                        type="button"
                        onClick={() => setPaymentMethod('mpesa')}
                        className={`flex-1 flex items-center justify-center gap-1.5 border rounded-lg text-xs font-bold transition-all ${paymentMethod === 'mpesa' ? 'bg-amber-500/10 border-amber-500 text-amber-500' : 'bg-neutral-950 border-neutral-800 text-neutral-400 hover:text-white'}`}
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-yellow-400" />
                        <span>M-Pesa</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setPaymentMethod('emola')}
                        className={`flex-1 flex items-center justify-center gap-1.5 border rounded-lg text-xs font-bold transition-all ${paymentMethod === 'emola' ? 'bg-orange-500/10 border-orange-500 text-orange-500' : 'bg-neutral-950 border-neutral-800 text-neutral-400 hover:text-white'}`}
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-orange-500" />
                        <span>E-Mola</span>
                      </button>
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] text-neutral-400 font-bold mb-1 uppercase font-display">
                    Número de cobrança ({paymentMethod === 'mpesa' ? 'M-Pesa' : 'e-Mola'}) <span className="text-amber-500">*</span>
                  </label>
                  <div className="flex">
                    <span className="bg-neutral-950 border border-neutral-800 border-r-0 rounded-l-lg px-2.5 py-2 text-xs sm:text-sm text-neutral-400 flex items-center font-mono">+258</span>
                    <input 
                      type="tel"
                      required
                      maxLength={9}
                      placeholder="841234567"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value.replace(/\D/g, ''))}
                      className="w-full bg-neutral-950 border border-neutral-800 rounded-r-lg px-3 py-2 text-xs sm:text-sm text-white focus:outline-none focus:border-amber-500 font-mono"
                    />
                  </div>
                </div>

              </div>

              {/* Secure Check labels */}
              <div className="mt-2 flex items-center gap-2 text-[10px] text-neutral-400 bg-neutral-950/50 p-3 rounded-lg border border-neutral-800/40">
                <ShieldAlert className="w-4 h-4 text-emerald-500 shrink-0 animate-pulse" />
                <span>Cobrança segura regulada pelo regulamento de transacções bancárias de Moçambique. Seu saldo M-Pesa/e-Mola só será deduzido após confirmação do PIN.</span>
              </div>

              {/* Submit CTA button */}
              <button
                type="submit"
                className="w-full bg-emerald-500 text-neutral-950 font-extrabold text-sm py-3 px-5 rounded-xl hover:bg-emerald-400 transition-colors uppercase tracking-wide flex items-center justify-center gap-2 cursor-pointer shadow-lg shadow-emerald-500/5"
              >
                <span>Avançar para Pagamento Seguro</span>
                <span>👉</span>
              </button>
            </form>
          )}

          {/* SIMULATED PIN PROMPT - Mimics the exact USSD video request */}
          {step === 'pin_prompt' && (
            <div className="flex flex-col items-center py-4">
              <div className="bg-neutral-950 border border-neutral-800 rounded-2xl p-6 w-full max-w-sm shadow-inner flex flex-col gap-4">
                
                {/* Simulated Gray background box looking like phone dialog pop-up */}
                <div className="bg-neutral-800 p-4 rounded-xl text-center border border-neutral-700/50">
                  <div className="w-8 h-8 rounded-full bg-amber-500/10 text-amber-500 flex items-center justify-center mx-auto mb-2.5">
                    <KeyRound className="w-4 h-4" />
                  </div>
                  <p className="text-white text-xs sm:text-sm leading-relaxed whitespace-pre-line font-mono font-medium">
                    Insira o PIN do {paymentMethod === 'mpesa' ? 'M-Pesa' : 'e-Mola'}. {"\n"}
                    Pagamento a Lojou com ref: <span className="text-amber-400 font-bold">39slagy7ama</span>. {"\n"}
                    Valor: <span className="text-emerald-400 font-bold">{price.toFixed(2)} MT</span>
                  </p>
                </div>

                <form onSubmit={handlePinSubmit} className="flex flex-col gap-3">
                  <input
                    type="password"
                    required
                    maxLength={6}
                    placeholder="•••••"
                    value={pin}
                    onChange={(e) => setPin(e.target.value.replace(/\D/g, ''))}
                    className="w-full bg-neutral-900 border border-neutral-700 text-center tracking-widest text-lg py-2.5 text-white/95 rounded-lg focus:outline-none focus:border-amber-500 font-mono"
                  />
                  
                  {pinError && (
                    <span className="text-[10px] text-red-400 font-mono text-center block">
                      {pinError}
                    </span>
                  )}

                  <div className="flex gap-2 mt-2">
                    <button
                      type="button"
                      onClick={() => setStep('details')}
                      className="flex-1 bg-neutral-800 hover:bg-neutral-700 text-white text-xs font-bold py-2.5 rounded-lg transition-colors font-sans"
                    >
                      Cancelar
                    </button>
                    <button
                      type="submit"
                      className="flex-1 bg-amber-500 hover:bg-amber-400 text-neutral-950 text-xs font-extrabold py-2.5 rounded-lg transition-colors font-sans"
                    >
                      Confirmar Pagamento
                    </button>
                  </div>
                </form>

              </div>
              <p className="text-[10px] text-neutral-400 mt-4 text-center leading-normal max-w-xs font-sans">
                🛡️ Conexão de USSD directa e encriptada. Seus dados estão protegidos por criptografia SSL.
              </p>
            </div>
          )}

          {/* PROCESSING STATE WITH SPINNING LOADER */}
          {step === 'processing' && (
            <div className="flex flex-col items-center justify-center py-12 gap-4">
              <Loader2 className="w-12 h-12 text-amber-500 animate-spin" />
              <div className="text-center">
                <h4 className="text-white font-bold text-base font-display">
                  Confirmando Transação...
                </h4>
                <p className="text-xs text-neutral-400 mt-1">
                  Enviando pedido ao servidor de {paymentMethod === 'mpesa' ? 'M-Pesa' : 'e-Mola'}. Por favor, aguarde alguns segundos.
                </p>
              </div>
            </div>
          )}

          {/* SUCCESS STATE */}
          {step === 'success' && (
            <div className="flex flex-col items-center text-center py-6 gap-5">
              <div className="w-16 h-16 bg-emerald-500/10 border-2 border-emerald-500 rounded-full flex items-center justify-center text-emerald-400 shadow-lg animate-bounce">
                <Check className="w-10 h-10 stroke-[3]" />
              </div>
              
              <div>
                <h4 className="text-xl font-bold text-white tracking-tight leading-snug font-display">
                  PAGAMENTO CONFIRMADO COM SUCESSO! 🎉
                </h4>
                <div className="text-xs text-amber-400 font-semibold mt-1">
                  Pedido Nº {Math.floor(100000 + Math.random() * 900000)} • Recibo Lojou Pay
                </div>
                <p className="text-xs text-neutral-400 mt-3 max-w-sm mx-auto leading-relaxed">
                  Parabéns, <span className="text-white font-bold">{nome}</span>! O seu acesso ao <span className="text-white font-bold">Guia Completo do Método do Sal Nigeriano</span> + os 3 ingredientes adicionais foi enviado diretamente para o seu WhatsApp cadastrado <span className="text-emerald-400 font-bold font-mono">+{whatsapp}</span>.
                </p>
              </div>

              <div className="bg-neutral-950 p-4 rounded-xl border border-neutral-800/85 w-full max-w-md text-left text-xs text-neutral-300 leading-relaxed gap-2 flex flex-col font-sans">
                <span className="font-bold text-white uppercase text-[10px] tracking-wider text-amber-500">INSTRUÇÕES DE ACESSO:</span>
                <span>1. Abra o seu aplicativo WhatsApp.</span>
                <span>2. Você recebeu uma mensagem da Dra. Gabriela Pedro com um arquivo em formato PDF contendo o guia completo.</span>
                <span>3. Siga o passo a passo de preparação diária dos ingredientes domésticos comuns.</span>
              </div>

              <button
                onClick={handleReset}
                className="w-full max-w-sm bg-emerald-500 text-neutral-950 font-black text-xs sm:text-sm py-3.5 px-6 rounded-xl hover:bg-emerald-400 transition-colors uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg"
              >
                <span>Aceder via WhatsApp Agora</span>
                <span>🟢</span>
              </button>
            </div>
          )}

        </div>

      </div>
    </div>
  );
}
