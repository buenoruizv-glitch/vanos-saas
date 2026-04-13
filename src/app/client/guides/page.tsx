'use client';

import { Play, BookOpen, Clock, ChevronRight, Flame, Droplets, Zap, Wind, Truck, Wrench } from 'lucide-react';

const guideCategories = [
  {
    title: 'Sistemas del Vehículo',
    guides: [
      { icon: Flame, title: 'Sistema de Gas', desc: 'Cómo conectar y cambiar la bombona', duration: '3 min', type: 'video', color: '#ef4444' },
      { icon: Droplets, title: 'Sistema de Agua', desc: 'Llenar depósitos, vaciar aguas grises', duration: '4 min', type: 'video', color: '#3b82f6' },
      { icon: Zap, title: 'Electricidad y Batería', desc: 'Panel solar, baterías, enchufes', duration: '5 min', type: 'video', color: '#f59e0b' },
      { icon: Wind, title: 'Calefacción y Clima', desc: 'Uso de la calefacción estacionaria', duration: '2 min', type: 'text', color: '#a855f7' },
    ],
  },
  {
    title: 'Conducción y Seguridad',
    guides: [
      { icon: Truck, title: 'Conducción Campervan', desc: 'Consejos para maniobras y aparcamiento', duration: '6 min', type: 'video', color: '#10b981' },
      { icon: Wrench, title: 'Kit de emergencia', desc: 'Extintores, botiquín, triángulos', duration: '2 min', type: 'text', color: '#ec4899' },
    ],
  },
];

export default function GuidesPage() {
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
                className="w-full flex items-center gap-4 p-4 rounded-xl text-left transition-all"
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
    </div>
  );
}
