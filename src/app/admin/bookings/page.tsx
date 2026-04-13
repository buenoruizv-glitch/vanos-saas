'use client';

import { useState } from 'react';
import {
  Calendar,
  Search,
  Plus,
  Filter,
  Eye,
  MoreHorizontal,
  Clock,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  ArrowUpRight,
  User,
  Truck,
  MapPin,
  CreditCard,
  Plane,
} from 'lucide-react';
import { demoBookings, demoVehicles } from '@/lib/demo-data';
import { formatCurrency, formatDate, getStatusLabel } from '@/lib/utils/format';

type BookingFilter = 'all' | 'pending' | 'confirmed' | 'active' | 'completed' | 'cancelled';

const statusColors: Record<string, { color: string; bg: string; border: string }> = {
  pending: { color: '#f59e0b', bg: 'rgba(245, 158, 11, 0.1)', border: 'rgba(245, 158, 11, 0.25)' },
  confirmed: { color: '#3b82f6', bg: 'rgba(59, 130, 246, 0.1)', border: 'rgba(59, 130, 246, 0.25)' },
  active: { color: '#10b981', bg: 'rgba(16, 185, 129, 0.1)', border: 'rgba(16, 185, 129, 0.25)' },
  completed: { color: '#71717a', bg: 'rgba(113, 113, 122, 0.1)', border: 'rgba(113, 113, 122, 0.25)' },
  cancelled: { color: '#ef4444', bg: 'rgba(239, 68, 68, 0.1)', border: 'rgba(239, 68, 68, 0.25)' },
};

const statusIcons: Record<string, React.ElementType> = {
  pending: Clock,
  confirmed: CheckCircle2,
  active: Plane,
  completed: CheckCircle2,
  cancelled: XCircle,
};

export default function BookingsPage() {
  const [filter, setFilter] = useState<BookingFilter>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredBookings = demoBookings.filter((b) => {
    const matchesFilter = filter === 'all' || b.status === filter;
    const matchesSearch =
      searchQuery === '' ||
      b.bookingNumber.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const stats = {
    total: demoBookings.length,
    active: demoBookings.filter((b) => b.status === 'active').length,
    confirmed: demoBookings.filter((b) => b.status === 'confirmed').length,
    revenue: demoBookings.reduce((sum, b) => sum + b.pricing.totalPrice, 0),
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between animate-fade-in">
        <div>
          <h1 className="text-2xl font-bold" style={{ color: 'var(--text-primary)' }}>
            Reservas
          </h1>
          <p className="text-sm mt-1" style={{ color: 'var(--text-tertiary)' }}>
            {stats.total} reservas totales · {stats.active} activas · {formatCurrency(stats.revenue)} facturado
          </p>
        </div>
        <button className="btn btn-primary">
          <Plus size={16} />
          Nueva Reserva
        </button>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 stagger-children">
        <div className="stat-card">
          <div className="text-xs font-medium" style={{ color: 'var(--text-tertiary)' }}>Total Reservas</div>
          <div className="text-2xl font-bold mt-1" style={{ color: 'var(--text-primary)' }}>{stats.total}</div>
        </div>
        <div className="stat-card">
          <div className="text-xs font-medium" style={{ color: 'var(--text-tertiary)' }}>En Ruta</div>
          <div className="text-2xl font-bold mt-1" style={{ color: '#10b981' }}>{stats.active}</div>
        </div>
        <div className="stat-card">
          <div className="text-xs font-medium" style={{ color: 'var(--text-tertiary)' }}>Confirmadas</div>
          <div className="text-2xl font-bold mt-1" style={{ color: '#3b82f6' }}>{stats.confirmed}</div>
        </div>
        <div className="stat-card">
          <div className="text-xs font-medium" style={{ color: 'var(--text-tertiary)' }}>Facturado</div>
          <div className="text-2xl font-bold mt-1" style={{ color: 'var(--brand-400)' }}>
            {formatCurrency(stats.revenue)}
          </div>
        </div>
      </div>

      {/* Toolbar */}
      <div
        className="flex items-center justify-between p-3 rounded-xl animate-fade-in"
        style={{ background: 'var(--surface-1)', border: '1px solid var(--border-subtle)' }}
      >
        <div className="flex items-center gap-3 flex-1">
          <div className="relative" style={{ width: 260 }}>
            <Search
              size={15}
              className="absolute left-3 top-1/2 -translate-y-1/2"
              style={{ color: 'var(--text-tertiary)' }}
            />
            <input
              type="text"
              placeholder="Buscar por nº de reserva..."
              className="input"
              style={{ paddingLeft: 34, height: 36, fontSize: '0.8rem' }}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <div className="flex items-center gap-1">
            {(['all', 'active', 'confirmed', 'pending', 'completed'] as BookingFilter[]).map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className="btn btn-sm"
                style={{
                  background: filter === f ? 'var(--surface-4)' : 'transparent',
                  color: filter === f ? 'var(--text-primary)' : 'var(--text-tertiary)',
                  border: 'none',
                }}
              >
                {f === 'all' ? 'Todas' : getStatusLabel(f)}
              </button>
            ))}
          </div>
        </div>
        <button className="btn btn-sm btn-secondary">
          <Filter size={13} />
          Más filtros
        </button>
      </div>

      {/* Bookings Table */}
      <div className="glass-card overflow-hidden animate-fade-in" style={{ animationDelay: '150ms' }}>
        <table className="data-table">
          <thead>
            <tr>
              <th>Reserva</th>
              <th>Vehículo</th>
              <th>Fechas</th>
              <th>Estado</th>
              <th>Recogida</th>
              <th>Importe</th>
              <th>Depósito</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {filteredBookings.map((booking, i) => {
              const vehicle = demoVehicles.find((v) => v.id === booking.vehicleId);
              const style = statusColors[booking.status] || statusColors.pending;
              const StatusIcon = statusIcons[booking.status] || Clock;
              const days = Math.ceil(
                (booking.endDate.getTime() - booking.startDate.getTime()) / (1000 * 60 * 60 * 24)
              );

              return (
                <tr key={booking.id} className="animate-fade-in" style={{ animationDelay: `${i * 50}ms` }}>
                  <td>
                    <div className="flex items-center gap-3">
                      <div
                        className="w-9 h-9 rounded-lg flex items-center justify-center"
                        style={{ background: style.bg, color: style.color }}
                      >
                        <StatusIcon size={16} />
                      </div>
                      <div>
                        <div className="text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>
                          {booking.bookingNumber}
                        </div>
                        <div className="text-xs" style={{ color: 'var(--text-tertiary)' }}>
                          {days} días
                        </div>
                      </div>
                    </div>
                  </td>
                  <td>
                    {vehicle && (
                      <div className="flex items-center gap-2">
                        <Truck size={14} style={{ color: 'var(--text-tertiary)' }} />
                        <div>
                          <div className="text-sm" style={{ color: 'var(--text-primary)' }}>
                            {vehicle.brand} {vehicle.model}
                          </div>
                          <div className="text-xs font-mono" style={{ color: 'var(--text-tertiary)' }}>
                            {vehicle.plate}
                          </div>
                        </div>
                      </div>
                    )}
                  </td>
                  <td>
                    <div>
                      <div className="text-sm" style={{ color: 'var(--text-primary)' }}>
                        {formatDate(booking.startDate, 'short')}
                      </div>
                      <div className="text-xs" style={{ color: 'var(--text-tertiary)' }}>
                        → {formatDate(booking.endDate, 'short')}
                      </div>
                    </div>
                  </td>
                  <td>
                    <div
                      className="badge"
                      style={{
                        color: style.color,
                        background: style.bg,
                        borderColor: style.border,
                      }}
                    >
                      <StatusIcon size={11} />
                      {getStatusLabel(booking.status)}
                    </div>
                  </td>
                  <td>
                    <div className="flex items-center gap-1.5">
                      <MapPin size={12} style={{ color: 'var(--text-tertiary)' }} />
                      <span className="text-sm" style={{ color: 'var(--text-secondary)' }}>
                        Madrid
                      </span>
                    </div>
                  </td>
                  <td>
                    <div className="text-sm font-bold" style={{ color: 'var(--text-primary)' }}>
                      {formatCurrency(booking.pricing.totalPrice)}
                    </div>
                    {booking.pricing.dynamicAdjustment > 0 && (
                      <div className="flex items-center gap-0.5">
                        <ArrowUpRight size={10} style={{ color: '#f59e0b' }} />
                        <span className="text-xs" style={{ color: '#f59e0b' }}>
                          +{booking.pricing.dynamicAdjustment}%
                        </span>
                      </div>
                    )}
                  </td>
                  <td>
                    <div
                      className="badge"
                      style={{
                        color: booking.pricing.depositStatus === 'held' ? '#f59e0b' : '#10b981',
                        background: booking.pricing.depositStatus === 'held' ? 'rgba(245, 158, 11, 0.1)' : 'rgba(16, 185, 129, 0.1)',
                        borderColor: booking.pricing.depositStatus === 'held' ? 'rgba(245, 158, 11, 0.2)' : 'rgba(16, 185, 129, 0.2)',
                      }}
                    >
                      <CreditCard size={10} />
                      {formatCurrency(booking.pricing.deposit)}
                    </div>
                  </td>
                  <td>
                    <div className="flex items-center gap-1">
                      <button className="btn btn-sm btn-primary" style={{ padding: '4px 10px' }}>
                        <Eye size={13} />
                      </button>
                      <button className="btn btn-sm btn-ghost" style={{ padding: '4px 8px' }}>
                        <MoreHorizontal size={14} style={{ color: 'var(--text-tertiary)' }} />
                      </button>
                    </div>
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
