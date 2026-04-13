'use client';

import {
  TrendingUp, DollarSign, Zap, Calendar, ArrowUpRight, ArrowDownRight,
  BarChart3, Target, Percent, Settings, ChevronRight
} from 'lucide-react';
import { formatCurrency } from '@/lib/utils/format';

export default function RevenuePage() {
  const seasons = [
    { name: 'Baja', period: 'Nov - Feb', factor: 0.75, color: '#3b82f6', avg: 99 },
    { name: 'Media', period: 'Mar - May, Oct', factor: 1.0, color: '#f59e0b', avg: 139 },
    { name: 'Alta', period: 'Jun, Sep', factor: 1.3, color: '#ef4444', avg: 179 },
    { name: 'Pico', period: 'Jul - Ago', factor: 1.6, color: '#a855f7', avg: 229 },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between animate-fade-in">
        <div>
          <h1 className="text-2xl font-bold" style={{ color: 'var(--text-primary)' }}>Revenue Management</h1>
          <p className="text-sm mt-1" style={{ color: 'var(--text-tertiary)' }}>
            Motor de pricing dinámico impulsado por IA — Maximiza ingresos por vehículo
          </p>
        </div>
        <div className="flex items-center gap-2">
          <div className="badge badge-success">
            <Zap size={10} />
            Motor activo
          </div>
          <button className="btn btn-primary btn-sm"><Settings size={14} />Configurar</button>
        </div>
      </div>

      {/* Revenue KPIs */}
      <div className="grid-stats stagger-children">
        {[
          { title: 'RevPAV', value: '€347', change: 15.2, color: '#10b981', subtitle: 'Revenue per Available Vehicle' },
          { title: 'ADR', value: '€152', change: 8.3, color: '#6366f1', subtitle: 'Average Daily Rate' },
          { title: 'Yield', value: '89.3%', change: 3.1, color: '#f59e0b', subtitle: 'Revenue vs. Potential' },
          { title: 'RevPAVAC', value: '€312', change: 12.5, color: '#a855f7', subtitle: 'RevPAV Adjusted to Capacity' },
        ].map((kpi, i) => (
          <div key={kpi.title} className="stat-card animate-fade-in" style={{ animationDelay: `${i * 60}ms` }}>
            <div className="text-xs" style={{ color: 'var(--text-tertiary)' }}>{kpi.subtitle}</div>
            <div className="text-2xl font-bold mt-1" style={{ color: kpi.color }}>{kpi.value}</div>
            <div className="flex items-center gap-1 mt-2">
              <ArrowUpRight size={12} style={{ color: '#10b981' }} />
              <span className="text-xs font-semibold" style={{ color: '#10b981' }}>+{kpi.change}%</span>
              <span className="text-xs" style={{ color: 'var(--text-tertiary)' }}>vs mes anterior</span>
            </div>
          </div>
        ))}
      </div>

      {/* Seasons */}
      <div className="glass-card p-6 animate-fade-in" style={{ animationDelay: '200ms' }}>
        <h3 className="text-base font-semibold mb-1" style={{ color: 'var(--text-primary)' }}>Temporadas Configuradas</h3>
        <p className="text-sm mb-5" style={{ color: 'var(--text-tertiary)' }}>Factor multiplicador por temporada</p>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {seasons.map((s, i) => (
            <div
              key={s.name}
              className="p-4 rounded-xl"
              style={{
                background: `${s.color}08`,
                border: `1px solid ${s.color}25`,
              }}
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-semibold" style={{ color: s.color }}>{s.name}</span>
                <span className="text-xs font-mono" style={{ color: 'var(--text-tertiary)' }}>x{s.factor}</span>
              </div>
              <div className="text-lg font-bold mb-1" style={{ color: 'var(--text-primary)' }}>
                {formatCurrency(s.avg)}/día
              </div>
              <div className="text-xs" style={{ color: 'var(--text-tertiary)' }}>{s.period}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Dynamic pricing factors */}
      <div className="glass-card p-6 animate-fade-in" style={{ animationDelay: '300ms' }}>
        <h3 className="text-base font-semibold mb-4" style={{ color: 'var(--text-primary)' }}>Factores de Ajuste Dinámico</h3>
        <div className="space-y-4">
          {[
            { name: 'Ocupación de flota', desc: 'Sube precios cuando la ocupación supera el 80%', active: true, factor: '+10-25%' },
            { name: 'Eventos locales', desc: 'Ajuste automático por eventos y festivos detectados', active: true, factor: '+5-15%' },
            { name: 'Última hora (≤3 días)', desc: 'Descuento o premium según demanda residual', active: true, factor: '±10%' },
            { name: 'Early bird (≥30 días)', desc: 'Descuento por reserva anticipada para asegurar ocupación', active: false, factor: '-5-10%' },
            { name: 'Duración del alquiler', desc: 'Descuento progresivo por estancias largas', active: true, factor: '-3-12%' },
          ].map((factor, i) => (
            <div
              key={factor.name}
              className="flex items-center justify-between p-4 rounded-lg"
              style={{ background: 'var(--surface-2)', border: '1px solid var(--border-subtle)' }}
            >
              <div className="flex items-center gap-4">
                <div
                  className="w-2 h-2 rounded-full"
                  style={{ background: factor.active ? '#10b981' : 'var(--text-tertiary)' }}
                />
                <div>
                  <div className="text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>{factor.name}</div>
                  <div className="text-xs" style={{ color: 'var(--text-tertiary)' }}>{factor.desc}</div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-sm font-mono font-bold" style={{ color: 'var(--brand-400)' }}>{factor.factor}</span>
                <button className="btn btn-sm btn-ghost">
                  <Settings size={13} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
