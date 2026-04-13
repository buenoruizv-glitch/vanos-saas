'use client';

import {
  BarChart3, TrendingUp, DollarSign, Users, Calendar, Target, Zap, ArrowUpRight,
  ArrowDownRight, Globe, ChevronRight
} from 'lucide-react';
import { demoDashboardStats } from '@/lib/demo-data';
import { formatCurrency, formatPercent } from '@/lib/utils/format';

function InsightCard({
  title, value, change, insight, color, delay,
}: {
  title: string; value: string; change: number; insight: string; color: string; delay: number;
}) {
  const isPositive = change >= 0;
  return (
    <div className="glass-card p-5 animate-fade-in" style={{ animationDelay: `${delay}ms` }}>
      <div className="flex items-center justify-between mb-3">
        <span className="text-xs font-medium" style={{ color: 'var(--text-tertiary)' }}>{title}</span>
        <div
          className="flex items-center gap-0.5 px-2 py-0.5 rounded-full text-xs font-semibold"
          style={{
            background: isPositive ? 'rgba(16, 185, 129, 0.1)' : 'rgba(239, 68, 68, 0.1)',
            color: isPositive ? '#10b981' : '#ef4444',
          }}
        >
          {isPositive ? <ArrowUpRight size={11} /> : <ArrowDownRight size={11} />}
          {Math.abs(change)}%
        </div>
      </div>
      <div className="text-2xl font-bold mb-2" style={{ color }}>{value}</div>
      <div className="flex items-center gap-2">
        <Zap size={12} style={{ color: 'var(--brand-400)' }} />
        <span className="text-xs" style={{ color: 'var(--text-secondary)' }}>{insight}</span>
      </div>
    </div>
  );
}

export default function AnalyticsPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between animate-fade-in">
        <div>
          <h1 className="text-2xl font-bold gradient-text">Analytics Oracle</h1>
          <p className="text-sm mt-1" style={{ color: 'var(--text-tertiary)' }}>
            Inteligencia de negocio en tiempo real impulsada por IA
          </p>
        </div>
        <div className="flex items-center gap-2">
          <div className="badge badge-info">
            <Zap size={10} />
            Powered by Vertex AI
          </div>
          <button className="btn btn-primary btn-sm">
            <BarChart3 size={14} />
            Generar Informe
          </button>
        </div>
      </div>

      {/* AI Insights */}
      <div
        className="p-5 rounded-xl animate-fade-in"
        style={{
          background: 'linear-gradient(135deg, rgba(99, 102, 241, 0.06), rgba(168, 85, 247, 0.06), rgba(236, 72, 153, 0.04))',
          border: '1px solid rgba(99, 102, 241, 0.15)',
        }}
      >
        <div className="flex items-center gap-2 mb-3">
          <Zap size={16} style={{ color: 'var(--brand-400)' }} />
          <span className="text-sm font-semibold" style={{ color: 'var(--brand-400)' }}>Insight de IA</span>
        </div>
        <p className="text-sm" style={{ color: 'var(--text-secondary)', lineHeight: 1.7 }}>
          📊 <strong>Predicción:</strong> Basándonos en la tendencia actual y eventos del calendario (Semana Santa, puentes de mayo),
          estimamos un <strong style={{ color: '#10b981' }}>+23% de incremento en ingresos</strong> para los próximos 30 días.
          Recomendamos activar el pricing dinámico con un factor de 1.2x para la flota de Barcelona.
        </p>
        <div className="flex items-center gap-3 mt-3">
          <button className="btn btn-sm btn-primary">Aplicar Recomendación</button>
          <button className="btn btn-sm btn-ghost" style={{ color: 'var(--text-tertiary)' }}>
            Ver análisis completo
            <ChevronRight size={14} />
          </button>
        </div>
      </div>

      {/* KPI Grid */}
      <div className="grid-stats stagger-children">
        <InsightCard title="RevPAV (Revenue per Available Vehicle)" value="€347/día" change={15.2} insight="+€45 vs. media del sector" color="#10b981" delay={0} />
        <InsightCard title="LTV Cliente Medio" value="€2,340" change={8.7} insight="3.2 reservas/cliente de media" color="var(--brand-400)" delay={60} />
        <InsightCard title="Tasa de Conversión" value="12.8%" change={3.1} insight="Web + API directas" color="#f59e0b" delay={120} />
        <InsightCard title="NPS (Net Promoter Score)" value="72" change={5.0} insight="Excelente — Top 10% del sector" color="#a855f7" delay={180} />
      </div>

      {/* Predictive Charts placeholder */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="glass-card p-6 animate-fade-in" style={{ animationDelay: '200ms' }}>
          <h3 className="text-base font-semibold mb-1" style={{ color: 'var(--text-primary)' }}>
            Predicción de Demanda (30 días)
          </h3>
          <p className="text-sm mb-6" style={{ color: 'var(--text-tertiary)' }}>
            Modelo predictivo basado en históricos, eventos y meteorología
          </p>
          <div className="flex items-end gap-1" style={{ height: 160 }}>
            {Array.from({ length: 30 }).map((_, i) => {
              const base = 40 + Math.sin(i / 3) * 20 + Math.random() * 15;
              const isPeak = [8, 9, 10, 18, 19, 20, 25, 26].includes(i);
              const height = isPeak ? Math.min(base + 30, 100) : base;
              return (
                <div key={i} className="flex-1 flex flex-col items-center">
                  <div
                    className="w-full rounded-t-sm"
                    style={{
                      height: `${height}%`,
                      background: isPeak
                        ? 'linear-gradient(to top, #6366f1, #818cf8)'
                        : 'linear-gradient(to top, var(--surface-4), var(--surface-5))',
                      minHeight: 4,
                      transition: 'height 0.5s ease',
                    }}
                  />
                </div>
              );
            })}
          </div>
          <div className="flex items-center justify-between mt-3">
            <span className="text-xs" style={{ color: 'var(--text-tertiary)' }}>Hoy</span>
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1.5">
                <div className="w-2 h-2 rounded-full" style={{ background: '#6366f1' }} />
                <span className="text-xs" style={{ color: 'var(--text-tertiary)' }}>Pico esperado</span>
              </div>
              <div className="flex items-center gap-1.5">
                <div className="w-2 h-2 rounded-full" style={{ background: 'var(--surface-5)' }} />
                <span className="text-xs" style={{ color: 'var(--text-tertiary)' }}>Normal</span>
              </div>
            </div>
            <span className="text-xs" style={{ color: 'var(--text-tertiary)' }}>+30 días</span>
          </div>
        </div>

        <div className="glass-card p-6 animate-fade-in" style={{ animationDelay: '300ms' }}>
          <h3 className="text-base font-semibold mb-1" style={{ color: 'var(--text-primary)' }}>
            Segmentación de Clientes
          </h3>
          <p className="text-sm mb-6" style={{ color: 'var(--text-tertiary)' }}>
            Distribución por tipo y valor de cliente
          </p>
          <div className="space-y-4">
            {[
              { name: 'Premium (Familias)', value: 42, color: '#6366f1', revenue: '54.200€' },
              { name: 'Aventureros (Parejas)', value: 31, color: '#10b981', revenue: '38.100€' },
              { name: 'Nómadas Digitales', value: 18, color: '#f59e0b', revenue: '22.500€' },
              { name: 'Eventos / Corporativo', value: 9, color: '#a855f7', revenue: '13.050€' },
            ].map((segment, i) => (
              <div key={segment.name}>
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-sm font-medium" style={{ color: 'var(--text-primary)' }}>{segment.name}</span>
                  <div className="flex items-center gap-3">
                    <span className="text-xs" style={{ color: 'var(--text-tertiary)' }}>{segment.revenue}</span>
                    <span className="text-sm font-bold" style={{ color: segment.color }}>{segment.value}%</span>
                  </div>
                </div>
                <div className="w-full rounded-full overflow-hidden" style={{ height: 6, background: 'var(--surface-3)' }}>
                  <div
                    className="h-full rounded-full"
                    style={{
                      width: `${segment.value}%`,
                      background: `linear-gradient(90deg, ${segment.color}88, ${segment.color})`,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
