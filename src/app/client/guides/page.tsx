'use client';

import { useState } from 'react';
import { Play, BookOpen, Clock, ChevronRight, Flame, Droplets, Zap, Wind, Truck, Wrench, X } from 'lucide-react';

const guideCategories = [
  {
    title: 'Sistemas del Vehículo',
    guides: [
      { id: 'gas', icon: Flame, title: 'Sistema de Gas', desc: 'Cómo conectar y cambiar la bombona', duration: '3 min', type: 'video', color: '#ef4444' },
      { id: 'water', icon: Droplets, title: 'Sistema de Agua', desc: 'Llenar depósitos, vaciar aguas grises', duration: '4 min', type: 'video', color: '#3b82f6' },
      { id: 'elec', icon: Zap, title: 'Electricidad y Batería', desc: 'Panel solar, baterías, enchufes', duration: '5 min', type: 'video', color: '#f59e0b' },
      { id: 'clima', icon: Wind, title: 'Calefacción y Clima', desc: 'Uso de la calefacción estacionaria', duration: '2 min', type: 'text', color: '#a855f7' },
    ],
  },
  {
    title: 'Conducción y Seguridad',
    guides: [
      { id: 'conduccion', icon: Truck, title: 'Conducción Campervan', desc: 'Consejos para maniobras y aparcamiento', duration: '6 min', type: 'video', color: '#10b981' },
      { id: 'emergencia', icon: Wrench, title: 'Kit de emergencia', desc: 'Extintores, botiquín, triángulos', duration: '2 min', type: 'text', color: '#ec4899' },
    ],
  },
];

export default function GuidesPage() {
  const [selectedGuide, setSelectedGuide] = useState<any>(null);

  return (
    <div className="space-y-5">
      <div className="animate-fade-in">
        <h1 className="text-xl font-bold" style={{ color: 'var(--text-primary)' }}>Guías del Vehículo</h1>
        <p className="text-sm" style={{ color: 'var(--text-tertiary)' }}>
          Vídeos y tutoriales para tu VW Grand California
        </p>
      </div>

      {guideCategories.map((category, ci) => (
        <div key={category.title} className="animate-fade-in" style={{ animationDelay: `${ci * 100}ms` }}>
          <h3 className="text-xs font-semibold uppercase mb-3" style={{ color: 'var(--text-tertiary)', letterSpacing: '0.06em' }}>
            {category.title}
          </h3>
          <div className="space-y-3">
            {category.guides.map((guide) => (
              <button
                key={guide.title}
                onClick={() => setSelectedGuide(guide)}
                className="w-full flex items-center gap-4 p-4 rounded-xl text-left transition-all hover:bg-zinc-50 dark:hover:bg-zinc-800/40"
                style={{ background: 'var(--surface-1)', border: '1px solid var(--border-subtle)', cursor: 'pointer' }}
              >
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0 relative"
                  style={{ background: `${guide.color}14`, border: `1px solid ${guide.color}25` }}
                >
                  <guide.icon size={20} style={{ color: guide.color }} />
                  {guide.type === 'video' && (
                    <div
                      className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full flex items-center justify-center"
                      style={{ background: guide.color }}
                    >
                      <Play size={10} className="text-white" style={{ marginLeft: 1 }} />
                    </div>
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>{guide.title}</div>
                  <div className="text-xs" style={{ color: 'var(--text-tertiary)' }}>{guide.desc}</div>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <div className="flex items-center gap-1">
                    <Clock size={11} style={{ color: 'var(--text-tertiary)' }} />
                    <span className="text-xs" style={{ color: 'var(--text-tertiary)' }}>{guide.duration}</span>
                  </div>
                  <ChevronRight size={14} style={{ color: 'var(--text-tertiary)' }} />
                </div>
              </button>
            ))}
          </div>
        </div>
      ))}

      {/* Guide Detail Modal */}
      {selectedGuide && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fade-in">
          <div className="w-full max-w-2xl bg-zinc-900 rounded-3xl overflow-hidden shadow-2xl animate-scale-in border border-white/10">
            <div className="p-4 flex items-center justify-between border-b border-white/5">
              <div className="flex items-center gap-3">
                <div 
                  className="w-8 h-8 rounded-lg flex items-center justify-center"
                  style={{ background: `${selectedGuide.color}14` }}
                >
                  <selectedGuide.icon size={16} style={{ color: selectedGuide.color }} />
                </div>
                <div className="text-sm font-bold text-white">{selectedGuide.title}</div>
              </div>
              <button 
                onClick={() => setSelectedGuide(null)}
                className="p-1.5 hover:bg-white/10 rounded-full text-zinc-400 transition-colors"
              >
                <X size={20} />
              </button>
            </div>
            
            <div className="aspect-video bg-black flex items-center justify-center relative group">
              {selectedGuide.type === 'video' ? (
                <>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent pointer-events-none" />
                  <Play size={48} className="text-white opacity-40 group-hover:opacity-80 transition-opacity cursor-pointer" />
                  <div className="absolute bottom-4 left-4 right-4 h-1 bg-white/20 rounded-full overflow-hidden">
                    <div className="h-full bg-amber-500 w-1/3" />
                  </div>
                </>
              ) : (
                <div className="p-10 text-center">
                  <BookOpen size={48} className="text-zinc-700 mx-auto mb-4" />
                  <p className="text-zinc-400 max-w-xs mx-auto">Esta guía es en formato lectura. El contenido completo está disponible offline en tu panel del vehículo.</p>
                </div>
              )}
            </div>

            <div className="p-6">
              <p className="text-sm text-zinc-400 leading-relaxed mb-6">
                Este tutorial detalla paso a paso cómo operar el {selectedGuide.title.toLowerCase()} de tu VW Grand California. 
                Sigue las instrucciones marcadas en rojo para evitar daños en los sensores.
              </p>
              <button 
                onClick={() => setSelectedGuide(null)}
                className="w-full py-4 rounded-xl font-bold bg-white text-black hover:bg-zinc-200 transition-colors"
              >
                Entendido
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

