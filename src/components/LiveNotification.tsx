import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Users, Wifi } from 'lucide-react';

interface NotificationMessage {
  id: string;
  name: string;
  location: string;
  actionText: string;
  time: string;
}

const namesPool = [
  'Teresa Magaia', 'Alfredo Pedro', 'Sérgio Nhaca', 'Amélia Mondlane', 'Júlio Cossa',
  'Celeste Malengue', 'Augusto Sigaúque', 'Filomena Macamo', 'Salomão Langa',
  'Laura Matsinhe', 'Armando Chichava', 'Afonso Mucavele', 'Isabel Coana',
  'Sulemane Aly', 'Guilherme Ubisse', 'Delfina Langa', 'Zacarias Mondlane',
  'Beatriz Matsolo', 'Estêvão Tembe', 'Joana Tembe', 'Mateus Cossa', 'Gabriela Pedro'
];

const locationsPool = [
  'Nampula', 'Maputo', 'Beira', 'Chimoio', 'Quelimane', 'Tete',
  'Xai-Xai', 'Inhambane', 'Lichinga', 'Pemba', 'Matola', 'Nacala',
  'Maxixe', 'Mocuba', 'Gurúè', 'Angoche', 'Dondo', 'Manhiça'
];

const actionTexts = [
  'entrou na live 🟢',
  'acabou de entrar na live ♦️',
  'está assistindo agora 📱',
  'entrou na transmissão de Moçambique 🇲🇿',
  'acabou de garantir o Guia Oficial 🚀',
  'começou a assistir de Moçambique 🔥'
];

export default function LiveNotification() {
  const [notifications, setNotifications] = useState<NotificationMessage[]>([
    {
      id: 'initial-1',
      name: 'Teresa Magaia',
      location: 'Nampula',
      actionText: 'entrou na live 🟢',
      time: 'Agora'
    }
  ]);
  const [viewers, setViewers] = useState(3421);

  useEffect(() => {
    // Viewer count fluctuating naturally
    const viewerInterval = setInterval(() => {
      setViewers(prev => {
        const change = Math.floor(Math.random() * 21) - 10; // -10 to +10 change
        return Math.max(2800, prev + change);
      });
    }, 4000);

    // Dynamic notifications adding
    const notificationInterval = setInterval(() => {
      const randomName = namesPool[Math.floor(Math.random() * namesPool.length)];
      const randomLocation = locationsPool[Math.floor(Math.random() * locationsPool.length)];
      
      // Weight entries higher than purchases to keep it simulated active live
      const dice = Math.random();
      let randomAction = actionTexts[0];
      if (dice < 0.4) {
        randomAction = actionTexts[0];
      } else if (dice < 0.6) {
        randomAction = actionTexts[1];
      } else if (dice < 0.8) {
        randomAction = actionTexts[2];
      } else if (dice < 0.9) {
        randomAction = actionTexts[3];
      } else {
        randomAction = actionTexts[4]; // purchase alert!
      }

      const newNotif: NotificationMessage = {
        id: Math.random().toString(),
        name: randomName,
        location: randomLocation,
        actionText: randomAction,
        time: 'Agora'
      };

      setNotifications(prev => {
        const updated = [newNotif, ...prev];
        return updated.slice(0, 3); // keep up to 3 for vertical scrolling feed
      });
    }, 3200);

    return () => {
      clearInterval(viewerInterval);
      clearInterval(notificationInterval);
    };
  }, []);

  return (
    <div className="absolute top-3 left-3 z-30 flex flex-col gap-1.5 max-w-[280px] sm:max-w-xs pointer-events-none">
      {/* Live Stream Red Capsule */}
      <div className="flex items-center gap-2 bg-black/80 backdrop-blur-md px-2.5 py-1 rounded-full border border-red-500/40 w-fit">
        <span className="relative flex h-2 w-2">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500"></span>
        </span>
        <span className="text-[10px] uppercase font-bold tracking-wider text-red-500 font-display">
          EM DIRETO
        </span>
        <div className="h-3 w-[1px] bg-white/20" />
        <div className="flex items-center gap-1.5 text-white/95 text-[10px] font-medium font-mono">
          <Users className="w-3 h-3 text-red-400" />
          <span>{viewers.toLocaleString('pt')} assistindo</span>
        </div>
      </div>

      {/* Real-time entering notifications stack */}
      <div className="flex flex-col gap-1 overflow-hidden h-[120px] justify-start mt-1">
        <AnimatePresence initial={false}>
          {notifications.map((notif, idx) => {
            const isPurchase = notif.actionText.includes('garantir');
            return (
              <motion.div
                key={notif.id}
                initial={{ opacity: 0, x: -20, y: -10 }}
                animate={{ opacity: 1, x: 0, y: 0 }}
                exit={{ opacity: 0, x: 20, y: 10, scale: 0.9 }}
                transition={{ type: 'spring', stiffness: 300, damping: 25 }}
                className={`flex items-center gap-2 py-1.5 px-3 rounded-lg shadow-lg text-[10px] sm:text-xs tracking-tight border backdrop-blur-md transition-all ${
                  isPurchase
                    ? 'bg-emerald-950/90 text-emerald-100 border-emerald-500/50'
                    : idx === 0
                    ? 'bg-black/75 text-white border-white/20'
                    : 'bg-black/45 text-white/70 border-white/5 opacity-60 scale-95'
                }`}
              >
                <div className="flex flex-col w-full">
                  <div className="flex items-center justify-between gap-1.5">
                    <span className="font-bold text-white font-sans">
                      {notif.name}
                    </span>
                    <span className="text-[9px] text-gray-400 font-mono">
                      {notif.location}
                    </span>
                  </div>
                  <div className="text-[10px] text-gray-300 mt-0.5 font-sans flex items-center gap-1 justify-between">
                    <span>{notif.actionText}</span>
                    <Wifi className={`w-2.5 h-2.5 ${isPurchase ? 'text-emerald-400' : 'text-gray-500'}`} />
                  </div>
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>
    </div>
  );
}
