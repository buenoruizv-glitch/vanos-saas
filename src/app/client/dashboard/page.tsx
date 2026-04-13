'use client';

import {
  MapPin, Calendar, Truck, Fuel, Droplets, Zap, Wind, Thermometer,
  Clock, ChevronRight, Star, ShoppingBag, BookOpen, Phone
} from 'lucide-react';

export default function ClientDashboard() {
  const rentalDays = { current: 4, total: 10 };
  const progressPercent = (rentalDays.current / rentalDays.total) * 100;

  return (
    <div className="space-y-5">
      {/* Hero Card */}
      <div
        className="p-5 rounded-2xl animate-fade-in"
        style={{
          background: 'linear-gradient(135deg, rgba(245, 158, 11, 0.12), rgba(217, 119, 6, 0.06))',
          border: '1px solid rgba(245, 158, 11, 0.2)',
        }}
      >
        <div className="flex items-center justify-between mb-3">
          <div>
            <p className="text-xs" style={{ color: '#f59e0b' }}>Tu aventura</p>
            <h2 className="text-lg font-bold" style={{ color: 'var(--text-primary)' }}>
              VW Grand California 🚐
            </h2>
          </div>
          <div className="badge" style={{ color: '#10b981', background: 'rgba(16,185,129,0.1)', borderColor: 'rgba(16,185,129,0.2)' }}>
            <span className="w-1.5 h-1.5 rounded-full" style={{ background: '#10b981' }} />
            En ruta
          </div>
        </div>

        <div className="flex items-center gap-2 mb-4">
          <MapPin size={14} style={{ color: '#f59e0b' }} />
          <span className="text-sm" style={{ color: 'var(--text-secondary)' }}>
            Ruta actual: Madrid → Costa Brava
          </span>
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center justify-between">
            <span className="text-xs" style={{ color: 'var(--text-tertiary)' }}>Día {rentalDays.current} de {rentalDays.total}</span>
            <span className="text-xs font-bold" style={{ color: '#f59e0b' }}>{progressPercent.toFixed(0)}%</span>
          </div>
          <div className="w-full rounded-full overflow-hidden" style={{ height: 6, background: 'var(--surface-3)' }}>
            <div className="h-full rounded-full" style={{ width: `${progressPercent}%`, background: 'linear-gradient(90deg, #f59e0b, #fbbf24)' }} />
          </div>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1"><Calendar size={11} style={{ color: 'var(--text-tertiary)' }} /><span className="text-xs" style={{ color: 'var(--text-tertiary)' }}>10/04</span></div>
            <div className="flex items-center gap-1"><Calendar size={11} style={{ color: 'var(--text-tertiary)' }} /><span className="text-xs" style={{ color: 'var(--text-tertiary)' }}>20/04</span></div>
          </div>
        </div>
      </div>

      {/* Live Telemetry Mini */}
      <div className="grid grid-cols-4 gap-2 stagger-children">
        {[
          { icon: Fuel, label: 'Combustible', value: '62%', color: '#10b981' },
          { icon: Droplets, label: 'Agua', value: '45%', color: '#3b82f6' },
          { icon: Zap, label: 'Batería', value: '88%', color: '#f59e0b' },
          { icon: Thermometer, label: 'Temp.', value: '24°C', color: '#a855f7' },
        ].map((metric) => (
          <div key={metric.label} className="p-3 rounded-xl text-center" style={{ background: 'var(--surface-1)', border: '1px solid var(--border-subtle)' }}>
            <metric.icon size={18} className="mx-auto mb-1" style={{ color: metric.color }} />
            <div className="text-sm font-bold" style={{ color: metric.color }}>{metric.value}</div>
            <div className="text-xs" style={{ color: 'var(--text-tertiary)', fontSize: '0.6rem' }}>{metric.label}</div>
          </div>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="space-y-2 animate-fade-in" style={{ animationDelay: '200ms' }}>
        <h3 className="text-xs font-semibold uppercase" style={{ color: 'var(--text-tertiary)', letterSpacing: '0.06em' }}>
          Acciones rápidas
        </h3>
        {[
          { icon: BookOpen, label: 'Guías del vehículo', desc: 'Gas, agua, electricidad, conducción', color: '#6366f1' },
          { icon: ShoppingBag, label: 'Marketplace de extras', desc: 'WiFi, sillas, camping...', color: '#10b981' },
          { icon: Star, label: 'Valorar experiencia', desc: 'Cuéntanos cómo va tu viaje', color: '#f59e0b' },
          { icon: Phone, label: 'Asistencia 24h', desc: 'Llamada directa con soporte', color: '#ef4444' },
        ].map((action) => (
          <button
            key={action.label}
            className="w-full flex items-center gap-4 p-4 rounded-xl text-left transition-all"
            style={{ background: 'var(--surface-1)', border: '1px solid var(--border-subtle)', cursor: 'pointer' }}
          >
            <div
              className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
              style={{ background: `${action.color}14`, border: `1px solid ${action.color}25` }}
            >
              <action.icon size={18} style={{ color: action.color }} />
            </div>
            <div className="flex-1">
              <div className="text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>{action.label}</div>
              <div className="text-xs" style={{ color: 'var(--text-tertiary)' }}>{action.desc}</div>
            </div>
            <ChevronRight size={16} style={{ color: 'var(--text-tertiary)' }} />
          </button>
        ))}
      </div>

      {/* Weather widget */}
      <div
        className="p-4 rounded-xl animate-fade-in flex items-center gap-4"
        style={{ background: 'var(--surface-1)', border: '1px solid var(--border-subtle)', animationDelay: '300ms' }}
      >
        <div className="text-3xl">☀️</div>
        <div className="flex-1">
          <div className="text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>Barcelona · 24°C</div>
          <div className="text-xs" style={{ color: 'var(--text-tertiary)' }}>Soleado · Viento 12 km/h</div>
        </div>
        <div className="text-right">
          <div className="text-xs" style={{ color: 'var(--text-tertiary)' }}>Mañana</div>
          <div className="text-sm" style={{ color: 'var(--text-primary)' }}>🌤 22°C</div>
        </div>
      </div>
    </div>
  );
}
