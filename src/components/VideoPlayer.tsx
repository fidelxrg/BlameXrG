import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Play, Pause, Volume2, VolumeX, Maximize2, Settings, Subtitles, HelpCircle } from 'lucide-react';
import LiveNotification from './LiveNotification';

const subtitlesData = [
  { start: 0, end: 4, text: "Este simples truque do Sal Nigeriano guarda o segredo natural para ter ereções duras..." },
  { start: 4, end: 8, text: "Isso deixará qualquer parceira maravilhada com seu desempenho por mais de 40 minutos!" },
  { start: 8, end: 12, text: "Meu nome é Dra. Gabriela Pedro, sou terapeuta sexual há mais de 6 anos..." },
  { start: 12, end: 16, text: "E ajudei centenas de homens em Moçambique a recuperarem a virilidade total." },
  { start: 16, end: 21, text: "Hoje revelo o segredo ocultado pela grande indústria de comprimidos azuis perigosos." },
  { start: 21, end: 26, text: "A verdadeira origem da fraqueza não é a idade ou hormônios, mas sim veias entupidas." },
  { start: 26, end: 31, text: "O Sal Nigeriano combinado a outros 3 ingredientes limpa o sistema e desentope os vasos." },
  { start: 31, end: 36, text: "Até 412% de aumento no fluxo sanguíneo nativo em apenas alguns minutos de uso." },
  { start: 36, end: 41, text: "Sem receitas caras, sem efeitos colaterais e com ingredientes de cozinha normais!" },
  { start: 41, end: 46, text: "Ao seguir o passo a passo passo do nosso guia, os resultados vêm na primeira semana." },
  { start: 46, end: 50, text: "Vários pacientes garantiram o acesso e finalmente disseram adeus à vergonha." },
  { start: 50, end: 55, text: "Clique no botão verde abaixo para garantir seu envio imediato via WhatsApp por apenas 247 MT!" }
];

const visualSlides = [
  { time: 0, title: "O SEGREDO NATURAL", desc: "Guia Completo da Fórmula de Sal Nigeriano", badge: "Aprovado", type: "promo" },
  { time: 8, title: "DRA. GABRIELA PEDRO", desc: "Terapeuta Sexual & Psicóloga Clinica", image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=600", type: "host" },
  { time: 21, title: "SISTEMA VASCULAR OBSTRUÍDO", desc: "Como resíduos de gorduras bloqueiam os corpos cavernosos", anatomy: true, type: "anatomy" },
  { time: 31, title: "+412% FLUXO ATIVO", desc: "Ampliação da circulação cavernosa na primeira aplicação", graph: true, type: "stats" },
  { time: 41, title: "ENVIO IMEDIATO WHATSAPP", desc: "Acesse o passo a passo seguro para Moçambique", whatsapp: true, type: "delivery" }
];

export default function VideoPlayer({ onCTAAction }: { onCTAAction: () => void }) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [showSubtitles, setShowSubtitles] = useState(true);
  const [progress, setProgress] = useState(0);
  const duration = 55; // 55 seconds simulation

  const progressIntervalRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (isPlaying) {
      progressIntervalRef.current = setInterval(() => {
        setCurrentTime(prev => {
          if (prev >= duration) {
            setIsPlaying(false);
            return 0;
          }
          return prev + 1;
        });
      }, 1000);
    } else {
      if (progressIntervalRef.current) clearInterval(progressIntervalRef.current);
    }

    return () => {
      if (progressIntervalRef.current) clearInterval(progressIntervalRef.current);
    };
  }, [isPlaying]);

  useEffect(() => {
    setProgress((currentTime / duration) * 100);
  }, [currentTime]);

  const handlePlayPause = () => {
    setIsPlaying(!isPlaying);
  };

  const handleTimelineChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = parseFloat(e.target.value);
    setCurrentTime(Math.floor((value / 100) * duration));
  };

  // Get active subtitle
  const activeSubtitle = subtitlesData.find(
    sub => currentTime >= sub.start && currentTime < sub.end
  );

  // Get active slide
  const activeSlide = [...visualSlides]
    .reverse()
    .find(slide => currentTime >= slide.time) || visualSlides[0];

  return (
    <div className="relative w-full max-w-4xl mx-auto bg-dark-card rounded-2xl overflow-hidden border border-white/10 shadow-2xl flex flex-col" id="vsl-vido-container">
      
      {/* Upper informational bar */}
      <div className="bg-red-950/20 px-4 py-2 text-center text-[10px] sm:text-xs text-red-500 font-semibold flex items-center justify-center gap-2 border-b border-white/5">
        <span className="flex h-2 w-2 rounded-full bg-red-500 animate-pulse"></span>
        <span>Atenção: Assista a este vídeo até o fim antes que seja retirado do ar pela indústria farmacêutica!</span>
      </div>

      {/* Main Video Viewport */}
      <div 
        className="relative aspect-video w-full h-full bg-neutral-900/60 cursor-pointer flex items-center justify-center select-none"
        onClick={handlePlayPause}
      >
        {/* Floating live notifications upper left */}
        <LiveNotification />

        {/* Dynamic slides inside simulated video */}
        <div className="absolute inset-0 flex items-center justify-center p-4">
          <AnimatePresence mode="wait">
            {activeSlide.type === 'promo' && (
              <motion.div
                key="promo"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="text-center flex flex-col items-center justify-center h-full max-w-lg"
              >
                <div className="bg-amber-600/20 text-orange-500 border border-orange-600/30 text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full mb-3">
                  {activeSlide.badge}
                </div>
                <h3 className="text-xl sm:text-3xl font-extrabold text-white tracking-tight leading-tight font-display">
                  {activeSlide.title}
                </h3>
                <p className="text-xs sm:text-sm text-neutral-400 mt-2">
                  {activeSlide.desc}
                </p>
                <div className="mt-4 flex items-center gap-2 text-[10px] font-mono text-neutral-500">
                  <span>Duração: 55s</span>
                  <span>•</span>
                  <span>Para maiores de 18 anos</span>
                </div>
              </motion.div>
            )}

            {activeSlide.type === 'host' && (
              <motion.div
                key="host"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="flex flex-col sm:flex-row items-center gap-4 max-w-xl text-left"
              >
                <img 
                  src={activeSlide.image} 
                  alt="Dra Gabriela Pedro" 
                  className="w-16 h-16 sm:w-24 sm:h-24 rounded-full object-cover border-2 border-orange-glow shadow-lg"
                  referrerPolicy="no-referrer"
                />
                <div>
                  <h4 className="text-lg md:text-xl font-bold text-white font-display">
                    {activeSlide.title}
                  </h4>
                  <p className="text-xs text-orange-400 font-semibold">
                    {activeSlide.desc}
                  </p>
                  <p className="text-[11px] sm:text-xs text-neutral-400 mt-1 leading-relaxed">
                    Pesquisadora sexual ensinando como usar a fórmula tradicional de Sal Nigeriano com ingredientes domésticos comuns.
                  </p>
                </div>
              </motion.div>
            )}

            {activeSlide.type === 'anatomy' && (
              <motion.div
                key="anatomy"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex flex-col md:flex-row items-center gap-4 max-w-xl text-left"
              >
                <div className="flex gap-2">
                  <div className="bg-red-950/40 p-2.5 rounded-lg border border-red-500/20 flex flex-col items-center justify-center text-center">
                    <span className="text-[9px] text-red-400 font-mono font-bold uppercase">Entupido</span>
                    <div className="w-12 h-1.5 bg-red-600 rounded-full my-2 animate-pulse" />
                    <span className="text-[10px] text-neutral-400">Fluxo: 12%</span>
                  </div>
                  <div className="bg-emerald-950/40 p-2.5 rounded-lg border border-emerald-500/20 flex flex-col items-center justify-center text-center">
                    <span className="text-[9px] text-emerald-400 font-mono font-bold uppercase">Desobstruído</span>
                    <div className="w-12 h-3.5 bg-emerald-500 rounded-full my-1" />
                    <span className="text-[10px] text-neutral-400">Fluxo: 100%</span>
                  </div>
                </div>
                <div>
                  <h4 className="text-sm sm:text-base font-bold text-white font-display uppercase tracking-wide">
                    {activeSlide.title}
                  </h4>
                  <p className="text-xs text-neutral-400 mt-1">
                    {activeSlide.desc}
                  </p>
                  <p className="text-[11px] text-red-400 mt-1">
                    ⚠️ Os comprimidos normais forçam o sangue mas agravam os danos nas artérias a longo prazo.
                  </p>
                </div>
              </motion.div>
            )}

            {activeSlide.type === 'stats' && (
              <motion.div
                key="stats"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="text-center max-w-md"
              >
                <div className="text-emerald-400 font-extrabold text-2xl sm:text-4xl tracking-tight leading-none font-display">
                  {activeSlide.title}
                </div>
                <h4 className="text-white text-xs sm:text-sm font-semibold mt-1.5">
                  {activeSlide.desc}
                </h4>
                <div className="mt-3 flex gap-1 justify-center">
                  {[45, 62, 78, 92, 100].map((val, idx) => (
                    <div key={idx} className="flex flex-col items-center">
                      <div className="w-8 bg-emerald-500/20 rounded-t-sm flex items-end justify-center" style={{ height: `${val * 0.6}px` }}>
                        <div className="w-full bg-emerald-500 rounded-t-sm" style={{ height: `${val}%` }} />
                      </div>
                      <span className="text-[8px] text-neutral-400 mt-1">Dia {idx+1}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            {activeSlide.type === 'delivery' && (
              <motion.div
                key="delivery"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="text-center max-w-sm"
              >
                <div className="w-10 h-10 bg-emerald-600 rounded-full flex items-center justify-center mx-auto mb-2 text-white">
                  🚀
                </div>
                <h4 className="text-base font-bold text-white tracking-tight">
                  {activeSlide.title}
                </h4>
                <p className="text-xs text-neutral-400 mt-1">
                  {activeSlide.desc}
                </p>
                <button 
                  onClick={(e) => {
                    e.stopPropagation();
                    onCTAAction();
                  }}
                  className="mt-3 bg-emerald-500 text-neutral-950 font-bold text-xs px-4 py-1.5 rounded-full hover:bg-emerald-400 transition-colors pointer-events-auto"
                >
                  Liberar Guia Agora 📲
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Big Center Play Button Overlay */}
        <AnimatePresence>
          {!isPlaying && (
            <motion.div 
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              className="absolute inset-0 bg-black/60 flex flex-col items-center justify-center gap-3 z-20"
            >
              <div id="play-btn-circle" className="w-16 h-16 sm:w-20 sm:h-20 bg-orange-glow rounded-full flex items-center justify-center border-4 border-white/10 shadow-lg text-white hover:bg-orange-500 transition-colors transform hover:scale-110 duration-200">
                <Play className="w-6 h-6 sm:w-10 sm:h-10 fill-current translate-x-1" />
              </div>
              <div className="text-center">
                <p className="text-sm font-bold text-white font-display tracking-tight uppercase">
                  Clique para iniciar a apresentação
                </p>
                <p className="text-xs text-neutral-400 mt-0.5">
                  Ligue seu som em Moçambique 🇲🇿
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Audio Active Notice floating top right */}
        <div className="absolute top-3 right-3 z-30 bg-black/75 backdrop-blur-md px-2.5 py-1 rounded-md border border-white/10 flex items-center gap-1.5 text-[9px] sm:text-[10px] text-neutral-300">
          {isMuted ? <VolumeX className="w-3.5 h-3.5 text-red-400" /> : <Volume2 className="w-3.5 h-3.5 text-emerald-400 animate-pulse" />}
          <span className="font-mono">ÁUDIO {isMuted ? 'MUTADO' : 'ATIVO'}</span>
        </div>

        {/* Subtitles Overlay at bottom of video */}
        {showSubtitles && activeSubtitle && isPlaying && (
          <div className="absolute bottom-14 left-4 right-4 z-20 text-center pointer-events-none">
            <span className="bg-black/85 backdrop-blur-sm text-yellow-300 text-xs sm:text-sm font-medium px-3.5 py-1.5 rounded-lg border border-white/5 leading-snug inline-block max-w-full">
              {activeSubtitle.text}
            </span>
          </div>
        )}

      </div>

      {/* Video Custom Controller Bar */}
      <div className="bg-dark-card px-4 py-3 border-t border-white/5 flex flex-col gap-2 select-none">
        
        {/* Timeline Slider with buffer and pointer */}
        <div className="flex items-center gap-3 w-full">
          <span className="text-[10px] font-mono text-neutral-400">
            {Math.floor(currentTime / 60)}:{(currentTime % 60).toString().padStart(2, '0')}
          </span>
          <input 
            type="range"
            min="0"
            max="100"
            value={progress}
            onChange={handleTimelineChange}
            className="w-full h-1 bg-neutral-800 rounded-lg appearance-none cursor-pointer accent-orange-500"
          />
          <span className="text-[10px] font-mono text-neutral-400">
            {Math.floor(duration / 60)}:{(duration % 60).toString().padStart(2, '0')}
          </span>
        </div>

        {/* Lower row controls */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button 
              onClick={handlePlayPause}
              className="text-white hover:text-orange-500 transition-colors"
              title={isPlaying ? "Pausar" : "Reproduzir"}
            >
              {isPlaying ? <Pause className="w-4 h-4 fill-current" /> : <Play className="w-4 h-4 fill-current" />}
            </button>

            <div className="flex items-center gap-1.5">
              <button 
                onClick={(e) => {
                  e.stopPropagation();
                  setIsMuted(!isMuted);
                }}
                className="text-white hover:text-orange-500 transition-colors"
                title={isMuted ? "Desmutar" : "Mutar"}
              >
                {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
              </button>
              <div className="w-12 h-1 bg-neutral-800 rounded overflow-hidden">
                <div className={`h-full ${isMuted ? 'w-0' : 'w-4/5'} bg-neutral-400`} />
              </div>
            </div>

            <div className="hidden sm:flex items-center gap-1 text-[9px] font-mono text-neutral-400 bg-[#161616] border border-white/5 px-1.5 py-0.5 rounded">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
              <span>Transmissão HD H.264</span>
            </div>
          </div>

          <div className="flex items-center gap-3 text-neutral-400">
            <button
              onClick={() => setShowSubtitles(!showSubtitles)}
              className={`transition-colors ${showSubtitles ? 'text-orange-500' : 'hover:text-white'}`}
              title="Legendas (CC)"
            >
              <Subtitles className="w-4 h-4" />
            </button>
            <button className="hover:text-white transition-colors" title="Definições">
              <Settings className="w-4 h-4" />
            </button>
            <button className="hover:text-white transition-colors" title="Ecrã Inteiro">
              <Maximize2 className="w-4 h-4" />
            </button>
          </div>
        </div>

      </div>

    </div>
  );
}
