'use client';

import { useState } from 'react';
import { Sparkles, CheckCircle2, Clock, AlertTriangle, User, ChevronRight, Camera, Filter } from 'lucide-react';

type TaskStatus = 'all' | 'pending' | 'in_progress' | 'completed';

const demoWorkerTasks = [
  { id: 1, type: 'deep_clean', vehicle: 'VW Grand California', plate: '1234-ABC', priority: 'high', status: 'in_progress', assignee: 'Juan T.', dueTime: '12:00', notes: 'Cliente sale hoy, limpieza rápida' },
  { id: 2, type: 'prep', vehicle: 'Mercedes Marco Polo', plate: '5678-DEF', priority: 'medium', status: 'pending', assignee: 'Juan T.', dueTime: '14:00', notes: 'Preparar para entrega mañana' },
  { id: 3, type: 'inspection', vehicle: 'Hymer B-MC', plate: '7890-MNO', priority: 'low', status: 'completed', assignee: 'Juan T.', dueTime: '09:00', notes: 'Inspección pre-ITV' },
  { id: 4, type: 'repair', vehicle: 'Fiat Ducato', plate: '9012-GHI', priority: 'high', status: 'pending', assignee: 'Juan T.', dueTime: '16:00', notes: 'Cambiar junta de grifo cocina' },
  { id: 5, type: 'restock', vehicle: 'Ford Nugget', plate: '3456-JKL', priority: 'medium', status: 'completed', assignee: 'Juan T.', dueTime: '10:30', notes: 'Reponer consumibles (papel, jabón)' },
];

const typeLabels: Record<string, { label: string; color: string }> = {
  deep_clean: { label: 'Limpieza profunda', color: '#6366f1' },
  prep: { label: 'Preparación', color: '#10b981' },
  inspection: { label: 'Inspección', color: '#3b82f6' },
  repair: { label: 'Reparación', color: '#ef4444' },
  restock: { label: 'Reposición', color: '#f59e0b' },
};

export default function WorkerTasksPage() {
  const [filter, setFilter] = useState<TaskStatus>('all');

  const filtered = demoWorkerTasks.filter((t) => filter === 'all' || t.status === filter);

  return (
    <div className="space-y-5">
      <div className="animate-fade-in">
        <h1 className="text-xl font-bold" style={{ color: 'var(--text-primary)' }}>Mis Tareas</h1>
        <p className="text-sm" style={{ color: 'var(--text-tertiary)' }}>
          {demoWorkerTasks.filter((t) => t.status !== 'completed').length} pendientes
        </p>
      </div>

      {/* Filters */}
      <div className="flex gap-2 overflow-x-auto animate-fade-in">
        {[
          { key: 'all', label: 'Todas' },
          { key: 'pending', label: 'Pendientes' },
          { key: 'in_progress', label: 'En curso' },
          { key: 'completed', label: 'Completadas' },
        ].map((f) => (
          <button
            key={f.key}
            onClick={() => setFilter(f.key as TaskStatus)}
            className="btn btn-sm shrink-0"
            style={{
              background: filter === f.key ? 'rgba(16,185,129,0.1)' : 'var(--surface-2)',
              color: filter === f.key ? '#10b981' : 'var(--text-tertiary)',
              border: `1px solid ${filter === f.key ? 'rgba(16,185,129,0.3)' : 'var(--border-subtle)'}`,
            }}
          >
            {f.label}
          </button>
        ))}
      </div>

      {/* Task List */}
      <div className="space-y-3 stagger-children">
        {filtered.map((task) => {
          const type = typeLabels[task.type] || { label: task.type, color: '#71717a' };
          const statusIcon = task.status === 'completed' ? CheckCircle2 : task.status === 'in_progress' ? Clock : AlertTriangle;
          const statusColor = task.status === 'completed' ? '#10b981' : task.status === 'in_progress' ? '#f59e0b' : 'var(--text-tertiary)';

          return (
            <div
              key={task.id}
              className="p-4 rounded-xl"
              style={{
                background: 'var(--surface-1)',
                border: `1px solid ${task.status === 'in_progress' ? 'rgba(245,158,11,0.3)' : 'var(--border-subtle)'}`,
                opacity: task.status === 'completed' ? 0.6 : 1,
              }}
            >
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <div className="badge" style={{ color: type.color, background: `${type.color}14`, borderColor: `${type.color}30` }}>
                    {type.label}
                  </div>
                  {task.priority === 'high' && (
                    <span className="text-xs font-bold" style={{ color: '#ef4444' }}>⚡ Urgente</span>
                  )}
                </div>
                <div className="flex items-center gap-1">
                  {(() => { const Icon = statusIcon; return <Icon size={14} style={{ color: statusColor }} />; })()}
                  <span className="text-xs" style={{ color: statusColor }}>
                    {task.status === 'completed' ? 'Hecho' : task.status === 'in_progress' ? 'En curso' : task.dueTime}
                  </span>
                </div>
              </div>
              <div className="text-sm font-semibold mb-1" style={{ color: 'var(--text-primary)' }}>
                {task.vehicle}
              </div>
              <div className="text-xs mb-2" style={{ color: 'var(--text-tertiary)' }}>
                {task.plate} · {task.notes}
              </div>
              {task.status !== 'completed' && (
                <button
                  className="btn btn-sm w-full"
                  style={{
                    background: task.status === 'in_progress' ? '#10b981' : 'var(--surface-3)',
                    color: task.status === 'in_progress' ? 'white' : 'var(--text-primary)',
                    border: `1px solid ${task.status === 'in_progress' ? '#10b981' : 'var(--border-default)'}`,
                  }}
                >
                  {task.status === 'in_progress' ? '✓ Marcar como completada' : 'Iniciar tarea'}
                </button>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
