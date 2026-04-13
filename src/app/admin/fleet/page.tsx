'use client';

import { useState } from 'react';
import {
  Truck,
  Search,
  Plus,
  Filter,
  MapPin,
  Fuel,
  Droplets,
  Gauge,
  Thermometer,
  Battery,
  Eye,
  Settings,
  MoreHorizontal,
  Grid3X3,
  List,
  Wifi,
  WifiOff,
  Shield,
  Calendar,
  TrendingUp,
  AlertTriangle,
} from 'lucide-react';
import { demoVehicles, demoLocations } from '@/lib/demo-data';
import {
  formatCurrency,
  formatPercent,
  formatKm,
  getStatusLabel,
} from '@/lib/utils/format';

type ViewMode = 'grid' | 'table';
type StatusFilter = 'all' | 'available' | 'rented' | 'maintenance' | 'cleaning' | 'transit';

const statusColors: Record<string, string> = {
  available: '#10b981',
  rented: '#6366f1',
  maintenance: '#f59e0b',
  cleaning: '#06b6d4',
  transit: '#a855f7',
};

// ─── Vehicle Grid Card ────────────────────────────────────────

function VehicleCard({ vehicle, index }: { vehicle: (typeof demoVehicles)[0]; index: number }) {
  const color = statusColors[vehicle.status] || '#71717a';
  const hasIoT = !!vehicle.iot;

  return (
    <div
      className="glass-card overflow-hidden animate-fade-in group"
      style={{ animationDelay: `${index * 60}ms` }}
    >
      {/* Header with status gradient */}
      <div
        className="px-5 py-4 flex items-center justify-between"
        style={{
          background: `linear-gradient(135deg, ${color}08, ${color}04)`,
          borderBottom: `1px solid ${color}20`,
        }}
      >
        <div className="flex items-center gap-3">
          <div
            className="w-11 h-11 rounded-xl flex items-center justify-center"
            style={{
              background: `linear-gradient(135deg, ${color}30, ${color}10)`,
              border: `1px solid ${color}30`,
            }}
          >
            <Truck size={20} style={{ color }} />
          </div>
          <div>
            <h3 className="text-sm font-bold" style={{ color: 'var(--text-primary)' }}>
              {vehicle.brand} {vehicle.model}
            </h3>
            <div className="flex items-center gap-2 mt-0.5">
              <span className="text-xs font-mono" style={{ color: 'var(--text-tertiary)' }}>
                {vehicle.plate}
              </span>
              {vehicle.variant && (
                <span className="text-xs" style={{ color: 'var(--text-tertiary)' }}>
                  · {vehicle.variant}
                </span>
              )}
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <div
            className="badge"
            style={{
              color,
              background: `${color}14`,
              borderColor: `${color}30`,
            }}
          >
            <span className="w-1.5 h-1.5 rounded-full" style={{ background: color }} />
            {getStatusLabel(vehicle.status)}
          </div>
        </div>
      </div>

      {/* Body */}
      <div className="p-5">
        {/* Vehicle info */}
        <div className="grid grid-cols-3 gap-3 mb-4">
          <div>
            <div className="text-xs" style={{ color: 'var(--text-tertiary)' }}>Año</div>
            <div className="text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>
              {vehicle.year}
            </div>
          </div>
          <div>
            <div className="text-xs" style={{ color: 'var(--text-tertiary)' }}>Plazas</div>
            <div className="text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>
              {vehicle.seats} + {vehicle.berths} camas
            </div>
          </div>
          <div>
            <div className="text-xs" style={{ color: 'var(--text-tertiary)' }}>Kilómetros</div>
            <div className="text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>
              {formatKm(vehicle.km)}
            </div>
          </div>
        </div>

        {/* IoT Data */}
        {hasIoT && vehicle.iot ? (
          <div
            className="p-3 rounded-lg mb-4"
            style={{
              background: 'var(--surface-2)',
              border: '1px solid var(--border-subtle)',
            }}
          >
            <div className="flex items-center gap-1.5 mb-2.5">
              <Wifi size={12} style={{ color: 'var(--status-success)' }} />
              <span className="text-xs font-semibold" style={{ color: 'var(--status-success)' }}>
                IoT Conectado
              </span>
            </div>
            <div className="grid grid-cols-4 gap-2">
              <div className="text-center">
                <Fuel size={14} className="mx-auto mb-1" style={{ color: 'var(--text-tertiary)' }} />
                <div className="text-xs font-bold" style={{ color: 'var(--text-primary)' }}>
                  {vehicle.iot.fuelLevel_pct}%
                </div>
                <div className="text-xs" style={{ color: 'var(--text-tertiary)', fontSize: '0.65rem' }}>
                  Combustible
                </div>
              </div>
              <div className="text-center">
                <Droplets size={14} className="mx-auto mb-1" style={{ color: 'var(--text-tertiary)' }} />
                <div className="text-xs font-bold" style={{ color: 'var(--text-primary)' }}>
                  {vehicle.iot.waterLevel_pct}%
                </div>
                <div className="text-xs" style={{ color: 'var(--text-tertiary)', fontSize: '0.65rem' }}>
                  Agua
                </div>
              </div>
              <div className="text-center">
                <Battery size={14} className="mx-auto mb-1" style={{ color: 'var(--text-tertiary)' }} />
                <div className="text-xs font-bold" style={{ color: 'var(--text-primary)' }}>
                  {vehicle.iot.mainBattery_v}V
                </div>
                <div className="text-xs" style={{ color: 'var(--text-tertiary)', fontSize: '0.65rem' }}>
                  Batería
                </div>
              </div>
              <div className="text-center">
                <Gauge size={14} className="mx-auto mb-1" style={{ color: 'var(--text-tertiary)' }} />
                <div className="text-xs font-bold" style={{ color: 'var(--text-primary)' }}>
                  {vehicle.iot.lastSpeed}
                </div>
                <div className="text-xs" style={{ color: 'var(--text-tertiary)', fontSize: '0.65rem' }}>
                  km/h
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div
            className="p-3 rounded-lg mb-4 flex items-center gap-2"
            style={{
              background: 'var(--surface-2)',
              border: '1px solid var(--border-subtle)',
            }}
          >
            <WifiOff size={14} style={{ color: 'var(--text-tertiary)' }} />
            <span className="text-xs" style={{ color: 'var(--text-tertiary)' }}>
              IoT no conectado
            </span>
          </div>
        )}

        {/* Financial / Performance */}
        <div className="grid grid-cols-3 gap-3 mb-4">
          <div
            className="p-2.5 rounded-lg text-center"
            style={{ background: 'var(--surface-2)' }}
          >
            <div className="text-xs" style={{ color: 'var(--text-tertiary)' }}>Ingresos</div>
            <div className="text-sm font-bold" style={{ color: '#10b981' }}>
              {formatCurrency(vehicle.totalRevenue)}
            </div>
          </div>
          <div
            className="p-2.5 rounded-lg text-center"
            style={{ background: 'var(--surface-2)' }}
          >
            <div className="text-xs" style={{ color: 'var(--text-tertiary)' }}>Reservas</div>
            <div className="text-sm font-bold" style={{ color: 'var(--text-primary)' }}>
              {vehicle.totalBookings}
            </div>
          </div>
          <div
            className="p-2.5 rounded-lg text-center"
            style={{ background: 'var(--surface-2)' }}
          >
            <div className="text-xs" style={{ color: 'var(--text-tertiary)' }}>Ocupación</div>
            <div className="text-sm font-bold" style={{ color: 'var(--brand-400)' }}>
              {formatPercent(vehicle.avgOccupancyRate)}
            </div>
          </div>
        </div>

        {/* Location + Price */}
        <div
          className="flex items-center justify-between pt-3"
          style={{ borderTop: '1px solid var(--border-subtle)' }}
        >
          <div className="flex items-center gap-1.5">
            <MapPin size={12} style={{ color: 'var(--text-tertiary)' }} />
            <span className="text-xs" style={{ color: 'var(--text-secondary)' }}>
              {demoLocations.find((l) => l.id === vehicle.locationId)?.name || 'Sin sede'}
            </span>
          </div>
          <div className="text-sm font-bold" style={{ color: 'var(--text-primary)' }}>
            {formatCurrency(vehicle.pricing.basePrice_day)}/día
          </div>
        </div>
      </div>

      {/* Footer Actions */}
      <div
        className="px-5 py-3 flex items-center gap-2"
        style={{
          borderTop: '1px solid var(--border-subtle)',
          background: 'var(--surface-1)',
        }}
      >
        <button className="btn btn-sm btn-primary flex-1">
          <Eye size={13} />
          Ver Detalles
        </button>
        <button className="btn btn-sm btn-secondary">
          <Calendar size={13} />
        </button>
        <button className="btn btn-sm btn-secondary">
          <Settings size={13} />
        </button>
      </div>
    </div>
  );
}

// ─── Fleet Page ────────────────────────────────────────────────

export default function FleetPage() {
  const [viewMode, setViewMode] = useState<ViewMode>('grid');
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredVehicles = demoVehicles.filter((v) => {
    const matchesStatus = statusFilter === 'all' || v.status === statusFilter;
    const matchesSearch =
      searchQuery === '' ||
      v.brand.toLowerCase().includes(searchQuery.toLowerCase()) ||
      v.model.toLowerCase().includes(searchQuery.toLowerCase()) ||
      v.plate.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  const statusCounts = {
    all: demoVehicles.length,
    available: demoVehicles.filter((v) => v.status === 'available').length,
    rented: demoVehicles.filter((v) => v.status === 'rented').length,
    maintenance: demoVehicles.filter((v) => v.status === 'maintenance').length,
    cleaning: demoVehicles.filter((v) => v.status === 'cleaning').length,
    transit: demoVehicles.filter((v) => v.status === 'transit').length,
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between animate-fade-in">
        <div>
          <h1 className="text-2xl font-bold" style={{ color: 'var(--text-primary)' }}>
            Gestión de Flota
          </h1>
          <p className="text-sm mt-1" style={{ color: 'var(--text-tertiary)' }}>
            {demoVehicles.length} vehículos en 3 sedes · {statusCounts.rented} en ruta
          </p>
        </div>
        <button className="btn btn-primary">
          <Plus size={16} />
          Añadir Vehículo
        </button>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-3 stagger-children">
        {(Object.entries(statusCounts) as [StatusFilter, number][]).map(([status, count]) => {
          const color = status === 'all' ? 'var(--text-primary)' : (statusColors[status] || '#71717a');
          const label = status === 'all' ? 'Todos' : getStatusLabel(status);
          const isActive = statusFilter === status;

          return (
            <button
              key={status}
              onClick={() => setStatusFilter(status)}
              className="p-3 rounded-xl text-left transition-all"
              style={{
                background: isActive ? `${typeof color === 'string' && color.startsWith('#') ? color : 'var(--brand-500)'}14` : 'var(--surface-2)',
                border: `1px solid ${isActive ? `${typeof color === 'string' && color.startsWith('#') ? color : 'var(--brand-500)'}40` : 'var(--border-subtle)'}`,
                cursor: 'pointer',
              }}
            >
              <div className="text-xl font-bold" style={{ color: isActive ? color : 'var(--text-primary)' }}>
                {count}
              </div>
              <div className="text-xs font-medium" style={{ color: 'var(--text-tertiary)' }}>
                {label}
              </div>
            </button>
          );
        })}
      </div>

      {/* Toolbar */}
      <div
        className="flex items-center justify-between p-3 rounded-xl animate-fade-in"
        style={{
          background: 'var(--surface-1)',
          border: '1px solid var(--border-subtle)',
        }}
      >
        <div className="flex items-center gap-3 flex-1">
          <div className="relative" style={{ width: 280 }}>
            <Search
              size={15}
              className="absolute left-3 top-1/2 -translate-y-1/2"
              style={{ color: 'var(--text-tertiary)' }}
            />
            <input
              type="text"
              placeholder="Buscar por marca, modelo, matrícula..."
              className="input"
              style={{ paddingLeft: 34, height: 36, fontSize: '0.8rem' }}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <button className="btn btn-sm btn-secondary">
            <Filter size={13} />
            Filtros
          </button>
        </div>

        <div className="flex items-center gap-1">
          <button
            onClick={() => setViewMode('grid')}
            className="btn btn-sm"
            style={{
              background: viewMode === 'grid' ? 'var(--surface-4)' : 'transparent',
              color: viewMode === 'grid' ? 'var(--text-primary)' : 'var(--text-tertiary)',
              border: 'none',
            }}
          >
            <Grid3X3 size={15} />
          </button>
          <button
            onClick={() => setViewMode('table')}
            className="btn btn-sm"
            style={{
              background: viewMode === 'table' ? 'var(--surface-4)' : 'transparent',
              color: viewMode === 'table' ? 'var(--text-primary)' : 'var(--text-tertiary)',
              border: 'none',
            }}
          >
            <List size={15} />
          </button>
        </div>
      </div>

      {/* Vehicle Grid */}
      {viewMode === 'grid' ? (
        <div className="grid-cards">
          {filteredVehicles.map((vehicle, i) => (
            <VehicleCard key={vehicle.id} vehicle={vehicle} index={i} />
          ))}
        </div>
      ) : (
        <div className="glass-card overflow-hidden">
          <table className="data-table">
            <thead>
              <tr>
                <th>Vehículo</th>
                <th>Matrícula</th>
                <th>Estado</th>
                <th>Sede</th>
                <th>Km</th>
                <th>Combustible</th>
                <th>Ocupación</th>
                <th>Precio/día</th>
                <th>Ingresos</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {filteredVehicles.map((vehicle, i) => {
                const color = statusColors[vehicle.status] || '#71717a';
                return (
                  <tr key={vehicle.id} className="animate-fade-in" style={{ animationDelay: `${i * 40}ms` }}>
                    <td>
                      <div className="flex items-center gap-2">
                        <div
                          className="w-8 h-8 rounded-lg flex items-center justify-center"
                          style={{ background: `${color}14`, color }}
                        >
                          <Truck size={14} />
                        </div>
                        <div>
                          <div className="text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>
                            {vehicle.brand} {vehicle.model}
                          </div>
                          <div className="text-xs" style={{ color: 'var(--text-tertiary)' }}>
                            {vehicle.variant} · {vehicle.year}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td>
                      <code className="text-xs font-mono" style={{ color: 'var(--text-secondary)' }}>
                        {vehicle.plate}
                      </code>
                    </td>
                    <td>
                      <div className="badge" style={{ color, background: `${color}14`, borderColor: `${color}30` }}>
                        <span className="w-1.5 h-1.5 rounded-full" style={{ background: color }} />
                        {getStatusLabel(vehicle.status)}
                      </div>
                    </td>
                    <td className="text-sm" style={{ color: 'var(--text-secondary)' }}>
                      {demoLocations.find((l) => l.id === vehicle.locationId)?.name?.split(' - ')[0]}
                    </td>
                    <td className="text-sm font-medium" style={{ color: 'var(--text-secondary)' }}>
                      {formatKm(vehicle.km)}
                    </td>
                    <td>
                      {vehicle.iot ? (
                        <div className="flex items-center gap-1">
                          <Fuel size={12} style={{ color: 'var(--text-tertiary)' }} />
                          <span className="text-sm" style={{ color: 'var(--text-secondary)' }}>
                            {vehicle.iot.fuelLevel_pct}%
                          </span>
                        </div>
                      ) : (
                        <span className="text-xs" style={{ color: 'var(--text-tertiary)' }}>—</span>
                      )}
                    </td>
                    <td className="text-sm font-semibold" style={{ color: 'var(--brand-400)' }}>
                      {formatPercent(vehicle.avgOccupancyRate)}
                    </td>
                    <td className="text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>
                      {formatCurrency(vehicle.pricing.basePrice_day)}
                    </td>
                    <td className="text-sm font-bold" style={{ color: '#10b981' }}>
                      {formatCurrency(vehicle.totalRevenue)}
                    </td>
                    <td>
                      <button className="btn btn-sm btn-ghost btn-icon" style={{ width: 28, height: 28 }}>
                        <MoreHorizontal size={14} style={{ color: 'var(--text-tertiary)' }} />
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
