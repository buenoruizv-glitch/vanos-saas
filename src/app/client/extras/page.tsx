'use client';

import { useState } from 'react';
import { ShoppingBag, Plus, Check, Star, ChevronRight } from 'lucide-react';
import { formatCurrency } from '@/lib/utils/format';

const INITIAL_EXTRAS = [
  { id: 1, name: 'WiFi 4G Portátil', description: 'Router con 50GB · Cobertura en toda España', price: 8, unit: 'día', popular: true, added: false },
  { id: 2, name: 'Pack Camping Premium', description: 'Mesa, 4 sillas plegables, barbacoa', price: 12, unit: 'día', popular: true, added: true },
  { id: 3, name: 'Bicicletas plegables (x2)', description: 'Con portabicis trasero incluido', price: 18, unit: 'día', popular: false, added: false },
  { id: 4, name: 'GPS Campervan Premium', description: 'Rutas para autocaravanas con alertas', price: 6, unit: 'día', popular: false, added: false },
  { id: 5, name: 'Silla bebé grupo 0+', description: 'Homologada i-Size · Hasta 18 meses', price: 5, unit: 'día', popular: false, added: false },
  { id: 6, name: 'Juego de sábanas extra', description: 'Algodón 200 hilos para cama superior', price: 25, unit: 'reserva', popular: false, added: true },
];

export default function ClientExtrasPage() {
  const [extras, setExtras] = useState(INITIAL_EXTRAS);
  
  const toggleExtra = (id: number) => {
    setExtras(prev => prev.map(e => e.id === id ? { ...e, added: !e.added } : e));
  };

  const addedExtras = extras.filter((e) => e.added);
  const total = addedExtras.reduce((s, e) => s + e.price * (e.unit === 'reserva' ? 1 : 10), 0);

  return (
    <div className="space-y-5">
      <div className="animate-fade-in">
        <h1 className="text-xl font-bold" style={{ color: 'var(--text-primary)' }}>Extras</h1>
        <p className="text-sm" style={{ color: 'var(--text-tertiary)' }}>
          Mejora tu experiencia · {addedExtras.length} extras añadidos
        </p>
      </div>

      {addedExtras.length > 0 && (
        <div
          className="p-4 rounded-xl animate-fade-in flex items-center justify-between"
          style={{ background: 'rgba(16,185,129,0.06)', border: '1px solid rgba(16,185,129,0.15)' }}
        >
          <div>
            <span className="text-sm font-semibold" style={{ color: '#10b981' }}>
              Tus extras ({addedExtras.length})
            </span>
          </div>
          <span className="text-sm font-bold" style={{ color: '#10b981' }}>
            +{formatCurrency(total)}
          </span>
        </div>
      )}

      <div className="space-y-3 stagger-children">
        {extras.map((extra) => (
          <div
            key={extra.id}
            className="p-4 rounded-xl flex items-center gap-4 transition-all"
            style={{
              background: extra.added ? 'rgba(16,185,129,0.04)' : 'var(--surface-1)',
              border: `1px solid ${extra.added ? 'rgba(16,185,129,0.2)' : 'var(--border-subtle)'}`,
            }}
          >
            <div
              className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0"
              style={{ background: 'var(--surface-3)' }}
            >
              <ShoppingBag size={20} style={{ color: extra.added ? '#10b981' : 'var(--text-tertiary)' }} />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2">
                <span className="text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>{extra.name}</span>
                {extra.popular && (
                  <div className="badge flex items-center gap-1" style={{ color: '#f59e0b', background: 'rgba(245,158,11,0.1)', borderColor: 'rgba(245,158,11,0.2)', fontSize: '0.6rem' }}>
                    <Star size={8} fill="#f59e0b" />Popular
                  </div>
                )}
              </div>
              <div className="text-xs mt-0.5" style={{ color: 'var(--text-tertiary)' }}>{extra.description}</div>
              <div className="text-sm font-bold mt-1" style={{ color: 'var(--brand-400)' }}>
                {formatCurrency(extra.price)}/{extra.unit}
              </div>
            </div>
            <button
              onClick={() => toggleExtra(extra.id)}
              className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0 transition-all active:scale-90"
              style={{
                background: extra.added ? '#10b981' : 'var(--surface-3)',
                border: `1px solid ${extra.added ? '#10b981' : 'var(--border-default)'}`,
                cursor: 'pointer',
              }}
            >
              {extra.added ? (
                <Check size={16} className="text-white" />
              ) : (
                <Plus size={16} style={{ color: 'var(--text-secondary)' }} />
              )}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

