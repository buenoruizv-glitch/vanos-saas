'use client';

import { useState } from 'react';
import { MessageCircle, Send, Phone, ChevronLeft, User, Clock } from 'lucide-react';

const demoMessages = [
  { id: 1, from: 'admin', name: 'Carlos M.', text: '¿Puedes revisar el nivel de aceite del Fiat Ducato antes de que salga?', time: '09:15' },
  { id: 2, from: 'worker', name: 'Juan T.', text: 'Sí, ahora voy a comprobarlo. Creo que está justo en el mínimo.', time: '09:18' },
  { id: 3, from: 'admin', name: 'Carlos M.', text: 'Si está bajo, rellénalo con el 5W-30 que hay en el almacén. Avisa cuando esté.', time: '09:20' },
  { id: 4, from: 'worker', name: 'Juan T.', text: 'Hecho, rellenado hasta máximo. Quedan 3 litros en almacén.', time: '09:45' },
  { id: 5, from: 'admin', name: 'Carlos M.', text: 'Perfecto, apúntalo en inventario. Gracias Juan 👍', time: '09:47' },
];

export default function WorkerChatPage() {
  const [message, setMessage] = useState('');

  return (
    <div className="flex flex-col" style={{ height: 'calc(100vh - 180px)', marginTop: -8 }}>
      {/* Chat header */}
      <div
        className="flex items-center gap-3 p-4 rounded-xl mb-3 animate-fade-in"
        style={{ background: 'var(--surface-1)', border: '1px solid var(--border-subtle)' }}
      >
        <div
          className="w-10 h-10 rounded-full flex items-center justify-center text-xs font-bold text-white"
          style={{ background: 'linear-gradient(135deg, var(--brand-600), var(--brand-400))' }}
        >
          CM
        </div>
        <div className="flex-1">
          <div className="text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>Carlos Martínez · Admin</div>
          <div className="flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full" style={{ background: '#10b981' }} />
            <span className="text-xs" style={{ color: '#10b981' }}>En línea</span>
          </div>
        </div>
        <button className="btn btn-sm btn-ghost">
          <Phone size={18} style={{ color: 'var(--text-secondary)' }} />
        </button>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto space-y-3 px-1 stagger-children" style={{ paddingBottom: 12 }}>
        {demoMessages.map((msg) => {
          const isMine = msg.from === 'worker';
          return (
            <div
              key={msg.id}
              className="flex"
              style={{ justifyContent: isMine ? 'flex-end' : 'flex-start' }}
            >
              <div
                className="p-3 rounded-2xl max-w-[80%]"
                style={{
                  background: isMine
                    ? 'linear-gradient(135deg, #10b981, #059669)'
                    : 'var(--surface-2)',
                  borderBottomRightRadius: isMine ? 4 : 20,
                  borderBottomLeftRadius: isMine ? 20 : 4,
                }}
              >
                {!isMine && (
                  <div className="text-xs font-semibold mb-1" style={{ color: 'var(--brand-400)' }}>{msg.name}</div>
                )}
                <p className="text-sm" style={{ color: isMine ? 'white' : 'var(--text-primary)', lineHeight: 1.5 }}>
                  {msg.text}
                </p>
                <div className="text-right mt-1">
                  <span className="text-xs" style={{ color: isMine ? 'rgba(255,255,255,0.6)' : 'var(--text-tertiary)', fontSize: '0.65rem' }}>
                    {msg.time}
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Input */}
      <div
        className="flex items-center gap-2 p-3 rounded-xl"
        style={{ background: 'var(--surface-1)', border: '1px solid var(--border-subtle)' }}
      >
        <input
          type="text"
          placeholder="Escribe un mensaje..."
          className="input flex-1"
          style={{ border: 'none', background: 'transparent', height: 36 }}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
        />
        <button
          className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0"
          style={{ background: '#10b981', border: 'none', cursor: 'pointer' }}
        >
          <Send size={16} className="text-white" />
        </button>
      </div>
    </div>
  );
}
