'use client';

import {
  ClipboardCheck, Truck, AlertTriangle, CheckCircle2, Clock,
  Camera, Sparkles, Package, ArrowRight, Bell
} from 'lucide-react';

const todayTasks = [
  { id: 1, type: 'checkin', vehicle: 'VW Grand California', plate: '1234-ABC', time: '10:00', client: 'María García', status: 'pending' },
  { id: 2, type: 'checkout', vehicle: 'Ford Nugget', plate: '3456-JKL', time: '14:00', client: 'Javier López', status: 'pending' },
  { id: 3, type: 'cleaning', vehicle: 'Hymer B-MC', plate: '7890-MNO', time: '16:30', client: null, status: 'in_progress' },
];

const alerts = [
  { id: 1, text: 'ITV Fiat Ducato vence en 15 días', type: 'warning' },
  { id: 2, text: 'Nivel de gas bajo — VW Grand California', type: 'alert' },
];

export default function WorkerDashboard() {
  const completed = 5;
  const total = 8;

  return (
    <div className="space-y-5">
      {/* Greeting */}
      <div className="animate-fade-in">
        <h1 className="text-xl font-bold" style={{ color: 'var(--text-primary)' }}>
          Buenos días, Juan 👋
        </h1>
        <p className="text-sm mt-0.5" style={{ color: 'var(--text-tertiary)' }}>
          Lunes, 13 de abril de 2026 · Sede Madrid
        </p>
      </div>

      {/* Progress card */}
      <div
        className="p-5 rounded-2xl animate-fade-in"
        style={{
          background: 'linear-gradient(135deg, rgba(16, 185, 129, 0.1), rgba(5, 150, 105, 0.05))',
          border: '1px solid rgba(16, 185, 129, 0.2)',
        }}
      >
        <div className="flex items-center justify-between mb-3">
          <span className="text-sm font-semibold" style={{ color: '#10b981' }}>Progreso del día</span>
          <span className="text-sm font-bold" style={{ color: 'var(--text-primary)' }}>{completed}/{total}</span>
        </div>
        <div className="w-full rounded-full overflow-hidden" style={{ height: 8, background: 'var(--surface-3)' }}>
          <div
            className="h-full rounded-full transition-all"
            style={{
              width: `${(completed / total) * 100}%`,
              background: 'linear-gradient(90deg, #10b981, #34d399)',
            }}
          />
        </div>
        <div className="flex items-center gap-4 mt-3">
          <div className="flex items-center gap-1.5">
            <CheckCircle2 size={14} style={{ color: '#10b981' }} />
            <span className="text-xs" style={{ color: 'var(--text-secondary)' }}>{completed} completadas</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Clock size={14} style={{ color: '#f59e0b' }} />
            <span className="text-xs" style={{ color: 'var(--text-secondary)' }}>{total - completed} pendientes</span>
          </div>
        </div>
      </div>

      {/* Quick actions */}
      <div className="grid grid-cols-2 gap-3 stagger-children">
        {[
          { icon: ClipboardCheck, label: 'Check-in', color: '#10b981', bg: 'rgba(16,185,129,0.1)' },
          { icon: Camera, label: 'Foto Daños', color: '#f59e0b', bg: 'rgba(245,158,11,0.1)' },
          { icon: Sparkles, label: 'Limpieza', color: '#6366f1', bg: 'rgba(99,102,241,0.1)' },
          { icon: Package, label: 'Inventario', color: '#ec4899', bg: 'rgba(236,72,153,0.1)' },
        ].map((action) => (
          <button
            key={action.label}
            className="p-4 rounded-xl flex flex-col items-center gap-2 transition-all"
            style={{
              background: action.bg,
              border: `1px solid ${action.color}25`,
              cursor: 'pointer',
            }}
          >
            <action.icon size={24} style={{ color: action.color }} />
            <span className="text-sm font-semibold" style={{ color: action.color }}>{action.label}</span>
          </button>
        ))}
      </div>

      {/* Alerts */}
      {alerts.length > 0 && (
        <div className="space-y-2 animate-fade-in" style={{ animationDelay: '200ms' }}>
          <h3 className="text-xs font-semibold uppercase" style={{ color: 'var(--text-tertiary)', letterSpacing: '0.06em' }}>
            Alertas
          </h3>
          {alerts.map((alert) => (
            <div
              key={alert.id}
              className="flex items-center gap-3 p-3 rounded-lg"
              style={{
                background: alert.type === 'alert' ? 'rgba(239,68,68,0.08)' : 'rgba(245,158,11,0.08)',
                border: `1px solid ${alert.type === 'alert' ? 'rgba(239,68,68,0.2)' : 'rgba(245,158,11,0.2)'}`,
              }}
            >
              <AlertTriangle size={16} style={{ color: alert.type === 'alert' ? '#ef4444' : '#f59e0b' }} />
              <span className="text-sm flex-1" style={{ color: 'var(--text-secondary)' }}>{alert.text}</span>
              <ArrowRight size={14} style={{ color: 'var(--text-tertiary)' }} />
            </div>
          ))}
        </div>
      )}

      {/* Today's schedule */}
      <div className="animate-fade-in" style={{ animationDelay: '300ms' }}>
        <h3 className="text-xs font-semibold uppercase mb-3" style={{ color: 'var(--text-tertiary)', letterSpacing: '0.06em' }}>
          Agenda de hoy
        </h3>
        <div className="space-y-3">
          {todayTasks.map((task, i) => {
            const isCheckin = task.type === 'checkin';
            const isClean = task.type === 'cleaning';
            const color = isCheckin ? '#10b981' : isClean ? '#6366f1' : '#3b82f6';

            return (
              <div
                key={task.id}
                className="p-4 rounded-xl flex items-center gap-4"
                style={{ background: 'var(--surface-1)', border: '1px solid var(--border-subtle)' }}
              >
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                  style={{ background: `${color}14`, border: `1px solid ${color}25` }}
                >
                  {isClean ? <Sparkles size={18} style={{ color }} /> : <ClipboardCheck size={18} style={{ color }} />}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>
                    {task.type === 'checkin' ? 'Check-in' : task.type === 'checkout' ? 'Check-out' : 'Limpieza'} — {task.vehicle}
                  </div>
                  <div className="text-xs" style={{ color: 'var(--text-tertiary)' }}>
                    {task.plate} {task.client ? `· ${task.client}` : ''} · {task.time}
                  </div>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  {task.status === 'in_progress' ? (
                    <div className="badge" style={{ color: '#f59e0b', background: 'rgba(245,158,11,0.1)', borderColor: 'rgba(245,158,11,0.2)' }}>
                      <Clock size={10} />
                      En curso
                    </div>
                  ) : (
                    <button className="btn btn-sm btn-primary" style={{ background: color, borderColor: color }}>
                      Iniciar
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
