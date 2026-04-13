'use client';

import { useState } from 'react';
import {
  DollarSign,
  Calendar,
  Truck,
  TrendingUp,
  TrendingDown,
  ArrowUpRight,
  ArrowDownRight,
  Users,
  AlertTriangle,
  CheckCircle2,
  Clock,
  Zap,
  Activity,
  MapPin,
  Fuel,
  Gauge,
  Thermometer,
  Droplets,
  Eye,
  MoreHorizontal,
  Target,
  Star,
  Wrench,
} from 'lucide-react';
import { demoDashboardStats, demoVehicles, demoBookings, demoAlerts, demoLocations } from '@/lib/demo-data';
import { formatCurrency, formatPercent, formatDate, getStatusLabel } from '@/lib/utils/format';

// ─── Stat Card Component ────────────────────────────────────────

function StatCard({
  title,
  value,
  change,
  changeLabel,
  icon: Icon,
  iconColor,
  prefix,
  suffix,
  delay,
}: {
  title: string;
  value: string | number;
  change?: number;
  changeLabel?: string;
  icon: React.ElementType;
  iconColor: string;
  prefix?: string;
  suffix?: string;
  delay?: number;
}) {
  const isPositive = (change ?? 0) >= 0;

  return (
    <div className="stat-card animate-fade-in" style={{ animationDelay: `${delay || 0}ms` }}>
      <div className="flex items-start justify-between mb-3">
        <div
          className="flex items-center justify-center"
          style={{
            width: 42,
            height: 42,
            borderRadius: 'var(--radius-md)',
            background: `${iconColor}12`,
            color: iconColor,
          }}
        >
          <Icon size={22} />
        </div>
        <button className="btn-ghost btn-icon" style={{ width: 28, height: 28, borderRadius: 'var(--radius-sm)' }}>
          <MoreHorizontal size={14} style={{ color: 'var(--text-tertiary)' }} />
        </button>
      </div>
      <div className="text-xs font-medium mb-1" style={{ color: 'var(--text-tertiary)' }}>
        {title}
      </div>
      <div className="text-2xl font-bold mb-2" style={{ color: 'var(--text-primary)', letterSpacing: '-0.02em' }}>
        {prefix}{typeof value === 'number' ? value.toLocaleString('es-ES') : value}{suffix}
      </div>
      {change !== undefined && (
        <div className="flex items-center gap-1.5">
          <div
            className="flex items-center gap-0.5 px-1.5 py-0.5 rounded-full text-xs font-semibold"
            style={{
              background: isPositive ? 'rgba(16, 185, 129, 0.1)' : 'rgba(239, 68, 68, 0.1)',
              color: isPositive ? '#10b981' : '#ef4444',
            }}
          >
            {isPositive ? <ArrowUpRight size={12} /> : <ArrowDownRight size={12} />}
            {Math.abs(change)}%
          </div>
          <span className="text-xs" style={{ color: 'var(--text-tertiary)' }}>
            {changeLabel || 'vs mes anterior'}
          </span>
        </div>
      )}
    </div>
  );
}

// ─── Mini Vehicle Card ──────────────────────────────────────────

function VehicleStatusCard({ vehicle, index }: { vehicle: (typeof demoVehicles)[0]; index: number }) {
  const statusColors: Record<string, string> = {
    available: '#10b981',
    rented: '#6366f1',
    maintenance: '#f59e0b',
    cleaning: '#06b6d4',
    transit: '#a855f7',
  };
  const color = statusColors[vehicle.status] || '#71717a';

  return (
    <div
      className="glass-card p-4 animate-fade-in"
      style={{ animationDelay: `${index * 80}ms` }}
    >
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-3">
          <div
            className="w-10 h-10 rounded-lg flex items-center justify-center text-white font-bold text-sm"
            style={{
              background: `linear-gradient(135deg, ${color}cc, ${color})`,
            }}
          >
            <Truck size={18} />
          </div>
          <div>
            <div className="text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>
              {vehicle.brand} {vehicle.model}
            </div>
            <div className="text-xs" style={{ color: 'var(--text-tertiary)' }}>
              {vehicle.plate} · {vehicle.variant}
            </div>
          </div>
        </div>
        <div
          className="badge"
          style={{
            color,
            background: `${color}14`,
            borderColor: `${color}30`,
          }}
        >
          <span
            className="w-1.5 h-1.5 rounded-full"
            style={{ background: color }}
          />
          {getStatusLabel(vehicle.status)}
        </div>
      </div>

      {/* IoT Data Row */}
      {vehicle.iot && (
        <div
          className="flex items-center gap-4 pt-3"
          style={{ borderTop: '1px solid var(--border-subtle)' }}
        >
          <div className="flex items-center gap-1.5">
            <Fuel size={13} style={{ color: 'var(--text-tertiary)' }} />
            <span className="text-xs font-medium" style={{ color: 'var(--text-secondary)' }}>
              {vehicle.iot.fuelLevel_pct}%
            </span>
          </div>
          <div className="flex items-center gap-1.5">
            <Droplets size={13} style={{ color: 'var(--text-tertiary)' }} />
            <span className="text-xs font-medium" style={{ color: 'var(--text-secondary)' }}>
              {vehicle.iot.waterLevel_pct}%
            </span>
          </div>
          <div className="flex items-center gap-1.5">
            <Gauge size={13} style={{ color: 'var(--text-tertiary)' }} />
            <span className="text-xs font-medium" style={{ color: 'var(--text-secondary)' }}>
              {vehicle.iot.lastSpeed} km/h
            </span>
          </div>
          <div className="flex items-center gap-1.5">
            <Thermometer size={13} style={{ color: 'var(--text-tertiary)' }} />
            <span className="text-xs font-medium" style={{ color: 'var(--text-secondary)' }}>
              {vehicle.iot.engineTemp_c}°C
            </span>
          </div>
        </div>
      )}
    </div>
  );
}

// ─── Alert Row Component ────────────────────────────────────────

function AlertRow({ alert, index }: { alert: (typeof demoAlerts)[0]; index: number }) {
  const severityColors: Record<string, string> = {
    info: '#3b82f6',
    warning: '#f59e0b',
    critical: '#ef4444',
  };
  const color = severityColors[alert.severity] || '#71717a';

  return (
    <div
      className="flex items-center gap-3 p-3 rounded-lg animate-fade-in"
      style={{
        background: `${color}08`,
        border: `1px solid ${color}20`,
        animationDelay: `${index * 100}ms`,
      }}
    >
      <AlertTriangle size={16} style={{ color, flexShrink: 0 }} />
      <div className="flex-1 min-w-0">
        <div className="text-sm font-medium truncate" style={{ color: 'var(--text-primary)' }}>
          {alert.message}
        </div>
        <div className="text-xs" style={{ color: 'var(--text-tertiary)' }}>
          {formatDate(alert.createdAt, 'relative')}
        </div>
      </div>
      <button
        className="btn btn-sm btn-ghost"
        style={{ color: 'var(--text-tertiary)', flexShrink: 0, padding: '4px 8px' }}
      >
        <Eye size={14} />
      </button>
    </div>
  );
}

// ─── Revenue Chart (Simple CSS) ─────────────────────────────────

function RevenueChart() {
  const data = demoDashboardStats.revenueByMonth;
  const maxRevenue = Math.max(...data.map((d) => d.revenue));

  return (
    <div className="glass-card p-6 animate-fade-in" style={{ animationDelay: '200ms' }}>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-base font-semibold" style={{ color: 'var(--text-primary)' }}>
            Ingresos Mensuales
          </h3>
          <p className="text-sm mt-0.5" style={{ color: 'var(--text-tertiary)' }}>
            Evolución de ingresos por mes — {new Date().getFullYear()}
          </p>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1.5">
            <div className="w-2.5 h-2.5 rounded-full" style={{ background: 'var(--brand-500)' }} />
            <span className="text-xs" style={{ color: 'var(--text-tertiary)' }}>Ingresos</span>
          </div>
          <div className="flex items-center gap-1.5">
            <div className="w-2.5 h-2.5 rounded-full" style={{ background: '#10b981' }} />
            <span className="text-xs" style={{ color: 'var(--text-tertiary)' }}>Reservas</span>
          </div>
        </div>
      </div>

      <div className="flex items-end gap-2" style={{ height: 200 }}>
        {data.map((item, i) => {
          const height = (item.revenue / maxRevenue) * 100;
          const isCurrentMonth = i === new Date().getMonth();
          return (
            <div key={item.month} className="flex-1 flex flex-col items-center gap-2">
              <div className="text-xs font-semibold" style={{ color: 'var(--text-secondary)' }}>
                {formatCurrency(item.revenue / 1000, 'EUR').replace('€', '')}k
              </div>
              <div className="w-full relative" style={{ height: '160px' }}>
                <div
                  className="absolute bottom-0 left-1/2 -translate-x-1/2 rounded-t-md"
                  style={{
                    width: '70%',
                    height: `${height}%`,
                    background: isCurrentMonth
                      ? 'linear-gradient(to top, var(--brand-600), var(--brand-400))'
                      : 'linear-gradient(to top, var(--surface-4), var(--surface-5))',
                    transition: 'height 0.6s cubic-bezier(0.34, 1.56, 0.64, 1)',
                    transitionDelay: `${i * 50}ms`,
                    boxShadow: isCurrentMonth ? 'var(--glow-brand)' : 'none',
                  }}
                />
              </div>
              <span
                className="text-xs font-medium"
                style={{ color: isCurrentMonth ? 'var(--brand-400)' : 'var(--text-tertiary)' }}
              >
                {item.month}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ─── Occupancy by Location ──────────────────────────────────────

function OccupancyByLocation() {
  const data = demoDashboardStats.occupancyByLocation;

  return (
    <div className="glass-card p-6 animate-fade-in" style={{ animationDelay: '300ms' }}>
      <h3 className="text-base font-semibold mb-1" style={{ color: 'var(--text-primary)' }}>
        Ocupación por Sede
      </h3>
      <p className="text-sm mb-6" style={{ color: 'var(--text-tertiary)' }}>
        Tasa de ocupación actual de cada sede
      </p>

      <div className="space-y-5">
        {data.map((loc, i) => {
          const colorMap: Record<string, string> = {
            Madrid: '#6366f1',
            Barcelona: '#10b981',
            Málaga: '#f59e0b',
          };
          const color = colorMap[loc.name] || '#6366f1';

          return (
            <div key={loc.name} className="animate-fade-in" style={{ animationDelay: `${400 + i * 100}ms` }}>
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <MapPin size={14} style={{ color }} />
                  <span className="text-sm font-medium" style={{ color: 'var(--text-primary)' }}>
                    {loc.name}
                  </span>
                </div>
                <span className="text-sm font-bold" style={{ color }}>
                  {loc.value}%
                </span>
              </div>
              <div
                className="w-full rounded-full overflow-hidden"
                style={{ height: 8, background: 'var(--surface-3)' }}
              >
                <div
                  className="h-full rounded-full"
                  style={{
                    width: `${loc.value}%`,
                    background: `linear-gradient(90deg, ${color}88, ${color})`,
                    transition: 'width 1s cubic-bezier(0.34, 1.56, 0.64, 1)',
                    transitionDelay: `${500 + i * 150}ms`,
                    boxShadow: `0 0 8px ${color}40`,
                  }}
                />
              </div>
            </div>
          );
        })}
      </div>

      {/* Summary Stats */}
      <div
        className="mt-6 pt-4 grid grid-cols-3 gap-3"
        style={{ borderTop: '1px solid var(--border-subtle)' }}
      >
        <div className="text-center">
          <div className="text-lg font-bold" style={{ color: 'var(--text-primary)' }}>12</div>
          <div className="text-xs" style={{ color: 'var(--text-tertiary)' }}>Vehículos</div>
        </div>
        <div className="text-center">
          <div className="text-lg font-bold" style={{ color: 'var(--text-primary)' }}>3</div>
          <div className="text-xs" style={{ color: 'var(--text-tertiary)' }}>Sedes</div>
        </div>
        <div className="text-center">
          <div className="text-lg font-bold" style={{ color: 'var(--brand-400)' }}>73.5%</div>
          <div className="text-xs" style={{ color: 'var(--text-tertiary)' }}>Media</div>
        </div>
      </div>
    </div>
  );
}

// ─── Activity Feed ──────────────────────────────────────────────

function ActivityFeed() {
  const activities = demoDashboardStats.recentActivity;
  const iconMap: Record<string, React.ElementType> = {
    calendar: Calendar,
    check: CheckCircle2,
    alert: AlertTriangle,
    dollar: DollarSign,
    wrench: Wrench,
  };
  const colorMap: Record<string, string> = {
    booking: '#6366f1',
    checkin: '#10b981',
    alert: '#f59e0b',
    payment: '#10b981',
    maintenance: '#f59e0b',
  };

  return (
    <div className="glass-card p-6 animate-fade-in" style={{ animationDelay: '400ms' }}>
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-base font-semibold" style={{ color: 'var(--text-primary)' }}>
          Actividad Reciente
        </h3>
        <button className="btn btn-sm btn-ghost" style={{ color: 'var(--text-tertiary)' }}>
          Ver todo
        </button>
      </div>

      <div className="space-y-1">
        {activities.map((activity, i) => {
          const Icon = iconMap[activity.icon] || Activity;
          const color = colorMap[activity.type] || '#71717a';

          return (
            <div
              key={activity.id}
              className="flex items-center gap-3 p-2.5 rounded-lg animate-fade-in"
              style={{
                animationDelay: `${500 + i * 80}ms`,
                transition: 'background var(--transition-fast)',
              }}
              onMouseEnter={(e) => (e.currentTarget.style.background = 'var(--surface-3)')}
              onMouseLeave={(e) => (e.currentTarget.style.background = 'transparent')}
            >
              <div
                className="flex items-center justify-center shrink-0"
                style={{
                  width: 32,
                  height: 32,
                  borderRadius: 'var(--radius-sm)',
                  background: `${color}14`,
                  color,
                }}
              >
                <Icon size={15} />
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-sm truncate" style={{ color: 'var(--text-primary)' }}>
                  {activity.message}
                </div>
              </div>
              <span className="text-xs whitespace-nowrap" style={{ color: 'var(--text-tertiary)' }}>
                {activity.time}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ─── Main Dashboard Page ────────────────────────────────────────

export default function AdminDashboard() {
  const stats = demoDashboardStats;

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between animate-fade-in">
        <div>
          <h1 className="text-2xl font-bold" style={{ color: 'var(--text-primary)' }}>
            Dashboard
          </h1>
          <p className="text-sm mt-1" style={{ color: 'var(--text-tertiary)' }}>
            Bienvenido, Carlos. Resumen de VanLovers — {formatDate(new Date(), 'long')}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button className="btn btn-secondary btn-sm">
            <Calendar size={14} />
            Últimos 30 días
          </button>
          <button className="btn btn-primary btn-sm">
            <TrendingUp size={14} />
            Exportar
          </button>
        </div>
      </div>

      {/* KPI Stats Grid */}
      <div className="grid-stats stagger-children">
        <StatCard
          title="Ingresos Totales"
          value={formatCurrency(stats.totalRevenue)}
          change={stats.revenueChange}
          icon={DollarSign}
          iconColor="#10b981"
          delay={0}
        />
        <StatCard
          title="Reservas"
          value={stats.totalBookings}
          change={stats.bookingsChange}
          icon={Calendar}
          iconColor="#6366f1"
          delay={60}
        />
        <StatCard
          title="Ocupación de Flota"
          value={formatPercent(stats.fleetOccupancy)}
          change={stats.occupancyChange}
          icon={Truck}
          iconColor="#f59e0b"
          delay={120}
        />
        <StatCard
          title="Ticket Medio"
          value={formatCurrency(stats.avgBookingValue)}
          change={stats.avgValueChange}
          icon={Target}
          iconColor="#a855f7"
          delay={180}
        />
        <StatCard
          title="Satisfacción"
          value={stats.clientSatisfaction}
          suffix="/5"
          icon={Star}
          iconColor="#eab308"
          delay={240}
        />
      </div>

      {/* Quick Actions */}
      <div
        className="flex items-center gap-3 p-4 rounded-xl animate-fade-in"
        style={{
          background: 'linear-gradient(135deg, rgba(99, 102, 241, 0.05), rgba(168, 85, 247, 0.05))',
          border: '1px solid rgba(99, 102, 241, 0.15)',
          animationDelay: '300ms',
        }}
      >
        <Zap size={18} style={{ color: 'var(--brand-400)' }} />
        <span className="text-sm font-medium" style={{ color: 'var(--text-secondary)' }}>
          Acciones rápidas:
        </span>
        <div className="flex items-center gap-2 flex-wrap">
          <button className="btn btn-sm btn-secondary">
            <Clock size={12} />
            {stats.pendingCheckIns} Check-ins pendientes
          </button>
          <button className="btn btn-sm btn-secondary">
            <CheckCircle2 size={12} />
            {stats.pendingCheckOuts} Check-outs pendientes
          </button>
          <button className="btn btn-sm" style={{
            background: 'rgba(245, 158, 11, 0.1)',
            border: '1px solid rgba(245, 158, 11, 0.2)',
            color: '#f59e0b',
          }}>
            <AlertTriangle size={12} />
            {stats.maintenanceAlerts} Alertas
          </button>
        </div>
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <RevenueChart />
        </div>
        <OccupancyByLocation />
      </div>

      {/* Fleet Status + Alerts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Fleet Status */}
        <div>
          <h3 className="text-base font-semibold mb-4" style={{ color: 'var(--text-primary)' }}>
            Estado de la Flota
          </h3>
          <div className="space-y-3">
            {demoVehicles.map((vehicle, i) => (
              <VehicleStatusCard key={vehicle.id} vehicle={vehicle} index={i} />
            ))}
          </div>
        </div>

        {/* Alerts + Activity */}
        <div className="space-y-6">
          {/* Alerts */}
          <div>
            <h3 className="text-base font-semibold mb-4" style={{ color: 'var(--text-primary)' }}>
              Alertas Activas
            </h3>
            <div className="space-y-2">
              {demoAlerts.map((alert, i) => (
                <AlertRow key={alert.id} alert={alert} index={i} />
              ))}
            </div>
          </div>

          {/* Activity Feed */}
          <ActivityFeed />
        </div>
      </div>
    </div>
  );
}
