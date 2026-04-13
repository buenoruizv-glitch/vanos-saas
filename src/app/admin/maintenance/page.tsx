'use client';

import {
  Wrench, Plus, Calendar, AlertTriangle, CheckCircle2,
  Clock, Truck, MapPin, DollarSign, Eye, Filter,
} from 'lucide-react';
import { demoVehicles } from '@/lib/demo-data';
import { formatCurrency, formatDate, formatKm } from '@/lib/utils/format';

const demoTasks = [
  { id: 1, type: 'itv', vehicle: 'Fiat Ducato (9012-GHI)', due: new Date('2026-04-28'), status: 'scheduled', priority: 'high', cost: 120 },
  { id: 2, type: 'oil_change', vehicle: 'VW Grand California (1234-ABC)', due: new Date('2026-05-10'), status: 'scheduled', priority: 'medium', cost: 280 },
  { id: 3, type: 'tire_rotation', vehicle: 'Ford Nugget (3456-JKL)', due: new Date('2026-05-15'), status: 'pending', priority: 'low', cost: 90 },
  { id: 4, type: 'repair', vehicle: 'Fiat Ducato (9012-GHI)', due: new Date('2026-04-14'), status: 'in_progress', priority: 'high', cost: 450 },
  { id: 5, type: 'cleaning', vehicle: 'Hymer B-MC (7890-MNO)', due: new Date('2026-04-13'), status: 'completed', priority: 'medium', cost: 99 },
];

const typeLabels: Record<string, string> = {
  itv: 'ITV', oil_change: 'Cambio de aceite', tire_rotation: 'Rotación neumáticos',
  repair: 'Reparación', cleaning: 'Limpieza profunda', inspection: 'Inspección',
};

const statusStyles: Record<string, { color: string; label: string }> = {
  scheduled: { color: '#3b82f6', label: 'Programado' },
  in_progress: { color: '#f59e0b', label: 'En curso' },
  pending: { color: '#71717a', label: 'Pendiente' },
  completed: { color: '#10b981', label: 'Completado' },
};

export default function MaintenancePage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between animate-fade-in">
        <div>
          <h1 className="text-2xl font-bold" style={{ color: 'var(--text-primary)' }}>Mantenimiento</h1>
          <p className="text-sm mt-1" style={{ color: 'var(--text-tertiary)' }}>
            Gestión preventiva y correctiva de la flota
          </p>
        </div>
        <button className="btn btn-primary"><Plus size={16} />Nueva Tarea</button>
      </div>

      {/* Stats */}
      <div className="grid-stats stagger-children">
        {[
          { title: 'En curso', value: 1, color: '#f59e0b', icon: Wrench },
          { title: 'Programadas', value: 2, color: '#3b82f6', icon: Calendar },
          { title: 'Alertas', value: 1, color: '#ef4444', icon: AlertTriangle },
          { title: 'Gasto este mes', value: '€1,039', color: 'var(--text-primary)', icon: DollarSign },
        ].map((s, i) => (
          <div key={s.title} className="stat-card">
            <s.icon size={18} style={{ color: s.color, marginBottom: 8 }} />
            <div className="text-xs" style={{ color: 'var(--text-tertiary)' }}>{s.title}</div>
            <div className="text-2xl font-bold mt-1" style={{ color: s.color }}>{s.value}</div>
          </div>
        ))}
      </div>

      {/* Maintenance Tasks */}
      <div className="glass-card overflow-hidden animate-fade-in" style={{ animationDelay: '200ms' }}>
        <table className="data-table">
          <thead>
            <tr>
              <th>Tarea</th>
              <th>Vehículo</th>
              <th>Estado</th>
              <th>Prioridad</th>
              <th>Fecha</th>
              <th>Coste est.</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {demoTasks.map((task, i) => {
              const style = statusStyles[task.status] || statusStyles.pending;
              const priorityColors: Record<string, string> = { high: '#ef4444', medium: '#f59e0b', low: '#10b981' };
              return (
                <tr key={task.id} className="animate-fade-in" style={{ animationDelay: `${i * 50}ms` }}>
                  <td>
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-lg flex items-center justify-center" style={{ background: 'var(--surface-3)' }}>
                        <Wrench size={16} style={{ color: 'var(--text-tertiary)' }} />
                      </div>
                      <span className="text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>
                        {typeLabels[task.type] || task.type}
                      </span>
                    </div>
                  </td>
                  <td>
                    <div className="flex items-center gap-1.5">
                      <Truck size={13} style={{ color: 'var(--text-tertiary)' }} />
                      <span className="text-sm" style={{ color: 'var(--text-secondary)' }}>{task.vehicle}</span>
                    </div>
                  </td>
                  <td>
                    <div className="badge" style={{ color: style.color, background: `${style.color}14`, borderColor: `${style.color}30` }}>
                      {style.label}
                    </div>
                  </td>
                  <td>
                    <div className="flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full" style={{ background: priorityColors[task.priority] }} />
                      <span className="text-sm capitalize" style={{ color: 'var(--text-secondary)' }}>
                        {task.priority === 'high' ? 'Alta' : task.priority === 'medium' ? 'Media' : 'Baja'}
                      </span>
                    </div>
                  </td>
                  <td className="text-sm" style={{ color: 'var(--text-secondary)' }}>
                    {formatDate(task.due, 'short')}
                  </td>
                  <td className="text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>
                    {formatCurrency(task.cost)}
                  </td>
                  <td>
                    <button className="btn btn-sm btn-ghost"><Eye size={14} /></button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
