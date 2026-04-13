'use client';

import { ShoppingBag, Plus, Star, DollarSign, Eye, Tag, Package, TrendingUp, MoreHorizontal } from 'lucide-react';
import { formatCurrency } from '@/lib/utils/format';

const demoExtras = [
  { id: 1, name: 'Seguro Premium', description: 'Cobertura total sin franquicia', price: 15, unit: 'día', category: 'seguro', popularity: 78, revenue: 4200 },
  { id: 2, name: 'WiFi 4G Portátil', description: 'Router 4G con 50GB/mes', price: 8, unit: 'día', category: 'tech', popularity: 62, revenue: 2800 },
  { id: 3, name: 'Silla bebé (grupo 0+)', description: 'Silla homologada i-Size', price: 5, unit: 'día', category: 'infantil', popularity: 45, revenue: 1200 },
  { id: 4, name: 'Pack camping', description: 'Mesa, sillas, barbacoa portátil', price: 12, unit: 'día', category: 'outdoor', popularity: 55, revenue: 2100 },
  { id: 5, name: 'Juego de sábanas', description: 'Sábanas y almohadas premium', price: 25, unit: 'reserva', category: 'comfort', popularity: 72, revenue: 3100 },
  { id: 6, name: 'GPS tomtom Campervan', description: 'Rutas especiales para autocaravana', price: 6, unit: 'día', category: 'tech', popularity: 38, revenue: 900 },
  { id: 7, name: 'Bicicletas (x2)', description: 'Bicicletas plegables con portabicis', price: 18, unit: 'día', category: 'outdoor', popularity: 42, revenue: 1800 },
  { id: 8, name: 'Pack invierno', description: 'Calefacción extra + cadenas', price: 20, unit: 'reserva', category: 'seasonal', popularity: 25, revenue: 600 },
];

const categoryColors: Record<string, string> = {
  seguro: '#ef4444', tech: '#6366f1', infantil: '#ec4899', outdoor: '#10b981',
  comfort: '#f59e0b', seasonal: '#06b6d4',
};

export default function MarketplacePage() {
  const totalRevenue = demoExtras.reduce((s, e) => s + e.revenue, 0);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between animate-fade-in">
        <div>
          <h1 className="text-2xl font-bold" style={{ color: 'var(--text-primary)' }}>Marketplace de Extras</h1>
          <p className="text-sm mt-1" style={{ color: 'var(--text-tertiary)' }}>
            {demoExtras.length} productos · Upselling automático en el portal del cliente
          </p>
        </div>
        <button className="btn btn-primary"><Plus size={16} />Nuevo Extra</button>
      </div>

      <div className="grid-stats stagger-children">
        <div className="stat-card">
          <Package size={18} style={{ color: 'var(--text-tertiary)', marginBottom: 8 }} />
          <div className="text-xs" style={{ color: 'var(--text-tertiary)' }}>Productos</div>
          <div className="text-2xl font-bold mt-1" style={{ color: 'var(--text-primary)' }}>{demoExtras.length}</div>
        </div>
        <div className="stat-card">
          <DollarSign size={18} style={{ color: '#10b981', marginBottom: 8 }} />
          <div className="text-xs" style={{ color: 'var(--text-tertiary)' }}>Ingresos Extras</div>
          <div className="text-2xl font-bold mt-1" style={{ color: '#10b981' }}>{formatCurrency(totalRevenue)}</div>
        </div>
        <div className="stat-card">
          <TrendingUp size={18} style={{ color: 'var(--brand-400)', marginBottom: 8 }} />
          <div className="text-xs" style={{ color: 'var(--text-tertiary)' }}>Attachment Rate</div>
          <div className="text-2xl font-bold mt-1" style={{ color: 'var(--brand-400)' }}>68%</div>
        </div>
      </div>

      <div className="grid-cards stagger-children">
        {demoExtras.map((extra, i) => {
          const color = categoryColors[extra.category] || '#71717a';
          return (
            <div key={extra.id} className="glass-card p-5">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: `${color}14`, border: `1px solid ${color}25` }}>
                    <ShoppingBag size={18} style={{ color }} />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold" style={{ color: 'var(--text-primary)' }}>{extra.name}</h4>
                    <span className="text-xs" style={{ color: 'var(--text-tertiary)' }}>{extra.category}</span>
                  </div>
                </div>
                <MoreHorizontal size={16} style={{ color: 'var(--text-tertiary)', cursor: 'pointer' }} />
              </div>
              <p className="text-xs mb-4" style={{ color: 'var(--text-secondary)' }}>{extra.description}</p>
              <div className="grid grid-cols-3 gap-2 mb-3">
                <div className="p-2 rounded-lg text-center" style={{ background: 'var(--surface-2)' }}>
                  <div className="text-sm font-bold" style={{ color: 'var(--text-primary)' }}>{formatCurrency(extra.price)}</div>
                  <div className="text-xs" style={{ color: 'var(--text-tertiary)', fontSize: '0.6rem' }}>/{extra.unit}</div>
                </div>
                <div className="p-2 rounded-lg text-center" style={{ background: 'var(--surface-2)' }}>
                  <div className="text-sm font-bold" style={{ color }}>{extra.popularity}%</div>
                  <div className="text-xs" style={{ color: 'var(--text-tertiary)', fontSize: '0.6rem' }}>popularidad</div>
                </div>
                <div className="p-2 rounded-lg text-center" style={{ background: 'var(--surface-2)' }}>
                  <div className="text-sm font-bold" style={{ color: '#10b981' }}>{formatCurrency(extra.revenue)}</div>
                  <div className="text-xs" style={{ color: 'var(--text-tertiary)', fontSize: '0.6rem' }}>ingresos</div>
                </div>
              </div>
              <div className="w-full rounded-full overflow-hidden" style={{ height: 4, background: 'var(--surface-3)' }}>
                <div className="h-full rounded-full" style={{ width: `${extra.popularity}%`, background: `linear-gradient(90deg, ${color}88, ${color})` }} />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
