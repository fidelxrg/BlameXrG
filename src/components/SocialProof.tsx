import React, { useState } from 'react';
import { SocialProofComment } from '../types';
import { Star, ThumbsUp, CheckCircle, MessageSquare, Send, BadgeCheck } from 'lucide-react';
import { motion } from 'motion/react';

const initialComments: SocialProofComment[] = [
  {
    id: 'prop-1',
    name: 'Alfredo Pedro de Nampula',
    location: 'Nampula, Moçambique',
    rating: 5,
    date: 'Hoje, às 10h14',
    text: 'Comprei o guia há exatamente uma semana e já comecei a seguir o passo a passo com o Sal Nigeriano e os outros 3 ingredientes que eu já tinha aqui na cozinha. Gente, os resultados são verdadeiros! No terceiro dia notei que minhas ereções ficaram extremamente rígidas e duras como tronco. Ontem consegui aguentar mais de 45 minutos seguidos de relação sem falhar uma única vez! Minha vida mudou completamente, recomendo demais.',
    isVerified: true,
    likes: 124,
    replies: [
      {
        id: 'reply-1',
        name: 'Dra. Gabriela Pedro',
        location: 'Maputo (Terapeuta)',
        text: 'Incrível ver os seus resultados, Alfredo! Quando as veias são desobstruídas naturalmente com a proporção exata de sal, o fluxo retoma toda a força. Continue seguindo a rotina conforme o guia!',
        date: 'Hoje, às 11h30',
        likes: 32
      }
    ]
  },
  {
    id: 'prop-2',
    name: 'Mateus Cossa',
    location: 'Maputo, Moçambique',
    rating: 5,
    date: 'Ontem, às 17h40',
    text: 'Aos 52 anos eu já pensava em colocar prótese ou gastar milhões em cirurgias. Decidi arriscar esses 247 MT no guia do Sal Nigeriano. Melhor investimento que já fiz. Segui o passo a passo à risca, fiz a mistura do sal com os compostos caseiros e minha esposa ficou em choque. Agora duramos até cansar. O melhor de tudo é que não dá nenhuma dor de cabeça ou palpitação como no caso daquelas pílulas de farmácia.',
    isVerified: true,
    likes: 89
  },
  {
    id: 'prop-3',
    name: 'Augusto Sigaúque',
    location: 'Chimoio, Moçambique',
    rating: 5,
    date: 'Há 2 dias',
    text: 'O envio do guia pelo meu WhatsApp foi imediato após fazer o pagamento por M-Pesa. A leitura é muito direta e simples, sem enrolação. Ele te dá as quantidades certas do sal e os ingredientes extras. Já sinto também um ganho nítido de espessura e rigidez duradoura. Minha autoestima saiu do chão. Se você está com medo, faça um favor a você mesmo e compre.',
    isVerified: true,
    likes: 73,
    replies: [
      {
        id: 'reply-2',
        name: 'Sérgio Nhaca',
        location: 'Beira, Moçambique',
        text: 'Augusto, você comprou por M-Pesa? Funciona o envio na hora mesmo? Estou querendo fazer agora.',
        date: 'Ontem',
        likes: 8
      },
      {
        id: 'reply-3',
        name: 'Augusto Sigaúque',
        location: 'Chimoio, Moçambique',
        text: 'Sérgio, sim! Comprei e em menos de 1 minuto apareceu a confirmação no meu telemóvel e o guia chegou direto no meu WhatsApp oficial. Pode ir sem medo, irmão.',
        date: 'Ontem',
        likes: 15
      }
    ]
  },
  {
    id: 'prop-4',
    name: 'Felipe Matsolo',
    location: 'Beira, Moçambique',
    rating: 5,
    date: 'Há 4 dias',
    text: 'Eu sou prova viva que esse guia dá resultados de verdade. Sofria com impotência psicológica por causa de ansiedade. O sal nigeriano desintoxica o sangue e reativou tudo. Consigo durar mais de 40 minutos com facilidade total. Muito obrigado por compartilhar essa receita Dra. Gabriela.',
    isVerified: true,
    likes: 92
  },
  {
    id: 'prop-5',
    name: 'Anastácio Chichava',
    location: 'Quelimane, Moçambique',
    rating: 5,
    date: 'Há 1 semana',
    text: 'Muito fácil de preparar! Usei o sal da Nigéria que comprei e as outras 3 coisas básicas que a gente tem em casa. Sensacional!',
    isVerified: true,
    likes: 41
  }
];

export default function SocialProof({ triggerPayment }: { triggerPayment: () => void }) {
  const [comments, setComments] = useState<SocialProofComment[]>(initialComments);
  const [newCommentName, setNewCommentName] = useState('');
  const [newCommentLocation, setNewCommentLocation] = useState('Maputo');
  const [newCommentText, setNewCommentText] = useState('');
  const [newCommentRating, setNewCommentRating] = useState(5);
  const [likedIds, setLikedIds] = useState<Record<string, boolean>>({});

  const handleLike = (id: string) => {
    if (likedIds[id]) {
      setLikedIds(prev => ({ ...prev, [id]: false }));
      setComments(prev =>
        prev.map(c => (c.id === id ? { ...c, likes: c.likes - 1 } : c))
      );
    } else {
      setLikedIds(prev => ({ ...prev, [id]: true }));
      setComments(prev =>
        prev.map(c => (c.id === id ? { ...c, likes: c.likes + 1 } : c))
      );
    }
  };

  const handleAddComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCommentName.trim() || !newCommentText.trim()) return;

    const added: SocialProofComment = {
      id: Math.random().toString(),
      name: `${newCommentName} de ${newCommentLocation}`,
      location: `${newCommentLocation}, Moçambique`,
      rating: newCommentRating,
      date: 'Agora mesmo',
      text: newCommentText,
      isVerified: true, // as they took action
      likes: 1
    };

    setComments(prev => [added, ...prev]);
    setNewCommentName('');
    setNewCommentText('');
    setNewCommentRating(5);
  };

  return (
    <div className="w-full py-12 px-4 sm:px-6 bg-dark-bg border-y border-white/5" id="social-reviews-segment">
      <div className="max-w-4xl mx-auto">
        
        {/* Verification Headline and Site Approved Seal */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-10 pb-6 border-b border-white/5">
          <div>
            <div className="flex items-center gap-1.5 text-orange-500 font-bold mb-1 ml-0.5 text-xs sm:text-sm uppercase tracking-wider font-display">
              <Star className="w-4 h-4 fill-current text-orange-glow" />
              <span>Avaliações Reais de Moçambique</span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight leading-tight font-display">
              O Que Dizem os Homens Que Usaram o Guia
            </h3>
            <p className="text-sm text-neutral-400 mt-1">
              Resultados verdadeiros de clientes moçambicanos que seguiram o passo a passo.
            </p>
          </div>

          {/* Approved Site Badge */}
          <div className="flex items-center gap-3 bg-dark-card p-3.5 rounded-xl border border-emerald-500/20 shadow-lg min-w-[240px]">
            <div className="w-10 h-10 bg-emerald-500/10 text-emerald-400 rounded-full flex items-center justify-center border border-emerald-500/20 shrink-0">
              <BadgeCheck className="w-6 h-6" />
            </div>
            <div>
              <div className="text-emerald-400 font-extrabold text-sm uppercase tracking-wider font-display">
                SITE 100% APROVADO
              </div>
              <div className="text-[11px] text-neutral-400 font-medium">
                Verificado e testado com plena segurança digital moçambicana.
              </div>
            </div>
          </div>
        </div>

        {/* Big Numbers / Stats grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10 text-center">
          <div className="bg-dark-card p-4 rounded-xl border border-white/5 shadow-md">
            <span className="block text-2xl sm:text-3xl font-black text-orange-400 font-display">4.9 / 5</span>
            <span className="text-[10px] uppercase font-bold text-neutral-400 tracking-wider">Satisfação Geral</span>
          </div>
          <div className="bg-dark-card p-4 rounded-xl border border-white/5 shadow-md">
            <span className="block text-2xl sm:text-3xl font-black text-emerald-400 font-display">+2.450</span>
            <span className="text-[10px] uppercase font-bold text-neutral-400 tracking-wider">Homens Atendidos</span>
          </div>
          <div className="bg-dark-card p-4 rounded-xl border border-white/5 shadow-md">
            <span className="block text-2xl sm:text-3xl font-black text-blue-400 font-display">98.7%</span>
            <span className="text-[10px] uppercase font-bold text-neutral-400 tracking-wider">Eficiência Clinica</span>
          </div>
          <div className="bg-dark-card p-4 rounded-xl border border-white/5 shadow-md">
            <span className="block text-2xl sm:text-3xl font-black text-purple-400 font-display">45m+</span>
            <span className="text-[10px] uppercase font-bold text-neutral-400 tracking-wider">Duração Comercial</span>
          </div>
        </div>

        {/* Comment stream */}
        <div className="flex flex-col gap-6">
          {comments.map((comment) => (
            <div 
              key={comment.id}
              className="bg-dark-card p-5 rounded-2xl border border-white/5 shadow-md flex flex-col gap-3 hover:border-white/10 transition-all"
            >
              {/* Profile Details Header */}
              <div className="flex items-start justify-between">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-white text-base font-sans">
                      {comment.name}
                    </span>
                    <span className="flex items-center gap-1 text-[10px] text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-full border border-emerald-500/10 font-medium">
                      <CheckCircle className="w-2.5 h-2.5 fill-current" />
                      <span>Comprador Oficial</span>
                    </span>
                  </div>
                  <span className="text-xs text-neutral-400 block mt-0.5">
                    {comment.location} • {comment.date}
                  </span>
                </div>
                
                {/* Visual Stars */}
                <div className="flex gap-0.5 text-orange-400">
                  {Array.from({ length: comment.rating }).map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-current" />
                  ))}
                </div>
              </div>

              {/* Text content */}
              <p className="text-neutral-300 text-sm leading-relaxed whitespace-pre-line font-sans">
                {comment.text}
              </p>

              {/* Like / Reply Action buttons bar */}
              <div className="flex items-center gap-4 text-xs font-mono text-neutral-500 border-t border-white/5 pt-3 mt-1">
                <button 
                  onClick={() => handleLike(comment.id)}
                  className={`flex items-center gap-1.5 transition-colors ${likedIds[comment.id] ? 'text-emerald-400 font-semibold' : 'hover:text-neutral-300'}`}
                >
                  <ThumbsUp className="w-3.5 h-3.5" />
                  <span>Útil ({comment.likes})</span>
                </button>
                <span>•</span>
                <span className="flex items-center gap-1 text-neutral-400">
                  <MessageSquare className="w-3 h-3" />
                  <span>Respostas ({comment.replies?.length || 0})</span>
                </span>
              </div>

              {/* Nested replies if any */}
              {comment.replies && comment.replies.length > 0 && (
                <div className="bg-neutral-900/40 border-l-2 border-orange-glow pl-4 py-1.5 mt-2 flex flex-col gap-3 rounded-r-lg">
                  {comment.replies.map(reply => (
                    <div key={reply.id} className="text-xs">
                      <div className="flex items-center justify-between mb-1">
                        <span className="font-semibold text-white">
                          {reply.name}
                        </span>
                        <span className="text-[10px] text-neutral-400">{reply.date}</span>
                      </div>
                      <p className="text-neutral-300 leading-normal">{reply.text}</p>
                    </div>
                  ))}
                </div>
              )}

            </div>
          ))}
        </div>

        {/* Dynamic comment submission area / True interactive validation */}
        <div className="mt-12 bg-dark-card p-6 rounded-2xl border border-white/5 shadow-inner">
          <h4 className="text-lg font-bold text-white mb-2 font-display">
            Escrever um Depoimento Real
          </h4>
          <p className="text-xs text-neutral-400 mb-4 leading-relaxed">
            Se você já testou o guia do Sal Nigeriano, envie seu feedback. Suas informações de contacto nunca serão de domínio público.
          </p>
          
          <form onSubmit={handleAddComment} className="flex flex-col gap-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs text-neutral-400 font-bold mb-1 uppercase font-display">Nome Completo</label>
                <input 
                  type="text"
                  required
                  placeholder="Ex: Alfredo Pedro, Daniel Cossa..."
                  value={newCommentName}
                  onChange={(e) => setNewCommentName(e.target.value)}
                  className="w-full bg-[#161616] border border-white/10 text-white rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-orange-500"
                />
              </div>
              
              <div>
                <label className="block text-xs text-neutral-400 font-bold mb-1 uppercase font-display">Província / Cidade (Moçambique)</label>
                <select 
                  value={newCommentLocation}
                  onChange={(e) => setNewCommentLocation(e.target.value)}
                  className="w-full bg-[#161616] border border-white/10 text-white rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-orange-500"
                >
                  <option value="Nampula">Nampula</option>
                  <option value="Maputo">Maputo</option>
                  <option value="Beira">Beira</option>
                  <option value="Chimoio">Chimoio</option>
                  <option value="Quelimane">Quelimane</option>
                  <option value="Tete">Tete</option>
                  <option value="Xai-Xai">Xai-Xai</option>
                  <option value="Inhambane">Inhambane</option>
                  <option value="Lichinga">Lichinga</option>
                  <option value="Pemba">Pemba</option>
                  <option value="Matola">Matola</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs text-neutral-400 font-bold mb-1 uppercase font-display">Qual foi sua nota?</label>
              <div className="flex gap-2">
                {[1, 2, 3, 4, 5].map((stars) => (
                  <button
                    key={stars}
                    type="button"
                    onClick={() => setNewCommentRating(stars)}
                    className={`p-1.5 rounded transition-all ${newCommentRating >= stars ? 'text-orange-400' : 'text-neutral-700'}`}
                  >
                    <Star className="w-6 h-6 fill-current" />
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-xs text-neutral-400 font-bold mb-1 uppercase font-display">Depoimento Detalhado</label>
              <textarea 
                rows={4}
                required
                placeholder="Conte-nos: Após adquirir o guia, em quantos dias você obteve resultados? Como foi sua experiência usando a fórmula do Sal Nigeriano com os outros 3 ingredientes do dia a dia?"
                value={newCommentText}
                onChange={(e) => setNewCommentText(e.target.value)}
                className="w-full bg-[#161616] border border-white/10 text-white rounded-lg p-3 text-sm focus:outline-none focus:border-orange-500 font-sans leading-relaxed"
              />
            </div>

            <button 
              type="submit"
              className="bg-orange-glow hover:bg-orange-500 text-white font-bold text-sm px-5 py-2.5 rounded-lg transition-colors states self-end flex items-center gap-2 shadow-lg cursor-pointer"
            >
              <Send className="w-4 h-4" />
              <span>Publicar Comentário</span>
            </button>
          </form>
        </div>

        {/* Dynamic Purchase CTA floating or at bottom of social proofs */}
        <div className="mt-12 text-center bg-radial-gradient from-orange-950/20 to-neutral-950 p-8 rounded-3xl border border-white/5 shadow-lg flex flex-col items-center justify-center">
          <h4 className="text-xl font-extrabold text-white mb-2 font-display">
            Quer obter as mesmas ereções rígidas e duradouras?
          </h4>
          <p className="text-sm text-neutral-400 max-w-lg mb-5 leading-normal">
            Junte-se a mais de 2.000 moçambicanos que livraram-se da disfunção de forma 100% natural, segura e definitiva.
          </p>
          <motion.button 
            whileHover={{ scale: 1.03, boxShadow: '0 0 20px rgba(234, 88, 12, 0.2)' }}
            whileTap={{ scale: 0.98 }}
            onClick={triggerPayment}
            className="w-full max-w-md bg-gradient-to-r from-orange-600 to-orange-500 text-white font-black text-base py-4 rounded-xl shadow-xl shadow-orange-600/15 hover:from-orange-500 hover:to-orange-400 transition-all uppercase tracking-wide cursor-pointer"
          >
            QUERO CURAR MINHA DISFUNÇÃO AGORA! 👉
          </motion.button>
          <div className="text-[10px] sm:text-xs text-neutral-500 mt-3 font-mono">
            Acesso Imediato pelo WhatsApp Oficial • Valor Único De 247 MT
          </div>
        </div>

      </div>
    </div>
  );
}
