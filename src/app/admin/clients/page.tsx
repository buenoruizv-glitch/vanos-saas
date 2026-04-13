'use client';

import { Users, Search, Plus, Mail, Phone, Eye, MoreHorizontal, Star, Calendar, DollarSign } from 'lucide-react';
import { formatCurrency, formatDate } from '@/lib/utils/format';

const demoClients = [
  { id: 'c1', name: 'María García López', email: 'maria@email.com', phone: '+34 654 321 098', bookings: 4, totalSpent: 5840, rating: 4.9, lastBooking: new Date('2026-04-10'), status: 'active' },
  { id: 'c2', name: 'Pedro Ruiz Hernández', email: 'pedro@email.com', phone: '+34 678 234 567', bookings: 2, totalSpent: 1875, rating: 4.5, lastBooking: new Date('2026-04-18'), status: 'upcoming' },
  { id: 'c3', name: 'Ana Martín Sanz', email: 'ana@email.com', phone: '+34 612 456 789', bookings: 7, totalSpent: 12200, rating: 5.0, lastBooking: new Date('2026-03-20'), status: 'inactive' },
  { id: 'c4', name: 'Javier López Torres', email: 'javier@email.com', phone: '+34 698 765 432', bookings: 1, totalSpent: 958, rating: 4.2, lastBooking: new Date('2026-04-12'), status: 'active' },
  { id: 'c5', name: 'Elena Fernández Díaz', email: 'elena@email.com', phone: '+34 634 567 890', bookings: 3, totalSpent: 4320, rating: 4.7, lastBooking: new Date('2026-02-15'), status: 'inactive' },
];

export default function ClientsPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between animate-fade-in">
        <div>
          <h1 className="text-2xl font-bold" style={{ color: 'var(--text-primary)' }}>Clientes</h1>
          <p className="text-sm mt-1" style={{ color: 'var(--text-tertiary)' }}>
            {demoClients.length} clientes registrados · CRM integrado
          </p>
        </div>
        <button className="btn btn-primary"><Plus size={16} />Nuevo Cliente</button>
      </div>

      <div className="grid-stats stagger-children">
        <div className="stat-card">
          <div className="text-xs" style={{ color: 'var(--text-tertiary)' }}>Total Clientes</div>
          <div className="text-2xl font-bold mt-1" style={{ color: 'var(--text-primary)' }}>{demoClients.length}</div>
        </div>
        <div className="stat-card">
          <div className="text-xs" style={{ color: 'var(--text-tertiary)' }}>Activos</div>
          <div className="text-2xl font-bold mt-1" style={{ color: '#10b981' }}>
            {demoClients.filter(c => c.status === 'active').length}
          </div>
        </div>
        <div className="stat-card">
          <div className="text-xs" style={{ color: 'var(--text-tertiary)' }}>LTV Medio</div>
          <div className="text-2xl font-bold mt-1" style={{ color: 'var(--brand-400)' }}>
            {formatCurrency(demoClients.reduce((s, c) => s + c.totalSpent, 0) / demoClients.length)}
          </div>
        </div>
        <div className="stat-card">
          <div className="text-xs" style={{ color: 'var(--text-tertiary)' }}>Satisfacción</div>
          <div className="text-2xl font-bold mt-1 flex items-center gap-1" style={{ color: '#eab308' }}>
            <Star size={18} /> 4.66
          </div>
        </div>
      </div>

      <div className="glass-card overflow-hidden animate-fade-in" style={{ animationDelay: '200ms' }}>
        <div className="p-4" style={{ borderBottom: '1px solid var(--border-subtle)' }}>
          <div className="relative" style={{ width: 300 }}>
            <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: 'var(--text-tertiary)' }} />
            <input type="text" placeholder="Buscar cliente..." className="input" style={{ paddingLeft: 34, height: 36, fontSize: '0.8rem' }} />
          </div>
        </div>
        <table className="data-table">
          <thead>
            <tr><th>Cliente</th><th>Contacto</th><th>Reservas</th><th>Total Gastado</th><th>Rating</th><th>Última Reserva</th><th></th></tr>
          </thead>
          <tbody>
            {demoClients.map((client, i) => (
              <tr key={client.id} className="animate-fade-in" style={{ animationDelay: `${i * 50}ms` }}>
                <td>
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold text-white"
                      style={{ background: 'linear-gradient(135deg, var(--brand-600), var(--brand-400))' }}>
                      {client.name.split(' ').map(n => n[0]).join('').slice(0, 2)}
                    </div>
                    <span className="text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>{client.name}</span>
                  </div>
                </td>
                <td>
                  <div className="space-y-0.5">
                    <div className="flex items-center gap-1"><Mail size={11} style={{ color: 'var(--text-tertiary)' }} /><span className="text-xs" style={{ color: 'var(--text-secondary)' }}>{client.email}</span></div>
                    <div className="flex items-center gap-1"><Phone size={11} style={{ color: 'var(--text-tertiary)' }} /><span className="text-xs" style={{ color: 'var(--text-secondary)' }}>{client.phone}</span></div>
                  </div>
                </td>
                <td className="text-sm font-medium" style={{ color: 'var(--text-primary)' }}>{client.bookings}</td>
                <td className="text-sm font-bold" style={{ color: '#10b981' }}>{formatCurrency(client.totalSpent)}</td>
                <td>
                  <div className="flex items-center gap-1">
                    <Star size={12} style={{ color: '#eab308', fill: '#eab308' }} />
                    <span className="text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>{client.rating}</span>
                  </div>
                </td>
                <td className="text-sm" style={{ color: 'var(--text-secondary)' }}>{formatDate(client.lastBooking, 'short')}</td>
                <td>
                  <div className="flex items-center gap-1">
                    <button className="btn btn-sm btn-primary" style={{ padding: '4px 10px' }}><Eye size={13} /></button>
                    <button className="btn btn-sm btn-ghost"><MoreHorizontal size={14} /></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
