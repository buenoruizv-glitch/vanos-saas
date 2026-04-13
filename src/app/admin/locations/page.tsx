'use client';

import { MapPin, Phone, Mail, Clock, Plus, Settings, Users, Truck, TrendingUp, MoreHorizontal } from 'lucide-react';
import { demoLocations, demoVehicles } from '@/lib/demo-data';

export default function LocationsPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between animate-fade-in">
        <div>
          <h1 className="text-2xl font-bold" style={{ color: 'var(--text-primary)' }}>Sedes</h1>
          <p className="text-sm mt-1" style={{ color: 'var(--text-tertiary)' }}>
            {demoLocations.length} sedes activas
          </p>
        </div>
        <button className="btn btn-primary"><Plus size={16} />Nueva Sede</button>
      </div>

      <div className="grid-cards stagger-children">
        {demoLocations.map((location, i) => {
          const vehicles = demoVehicles.filter((v) => v.locationId === location.id);
          const rented = vehicles.filter((v) => v.status === 'rented').length;

          return (
            <div key={location.id} className="glass-card overflow-hidden" style={{ animationDelay: `${i * 80}ms` }}>
              {/* Map placeholder */}
              <div
                className="h-40 flex items-center justify-center"
                style={{
                  background: 'linear-gradient(135deg, var(--surface-2), var(--surface-3))',
                  borderBottom: '1px solid var(--border-subtle)',
                }}
              >
                <div className="text-center">
                  <MapPin size={32} style={{ color: 'var(--brand-400)', margin: '0 auto' }} />
                  <div className="text-xs mt-2 font-mono" style={{ color: 'var(--text-tertiary)' }}>
                    {location.coordinates.lat.toFixed(4)}, {location.coordinates.lng.toFixed(4)}
                  </div>
                </div>
              </div>

              <div className="p-5">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-base font-bold" style={{ color: 'var(--text-primary)' }}>{location.name}</h3>
                  <div className="badge badge-success">
                    <span className="w-1.5 h-1.5 rounded-full" style={{ background: '#10b981' }} />
                    Activa
                  </div>
                </div>

                <p className="text-sm mb-4" style={{ color: 'var(--text-secondary)' }}>{location.address}</p>

                <div className="grid grid-cols-3 gap-3 mb-4">
                  <div className="p-2.5 rounded-lg text-center" style={{ background: 'var(--surface-2)' }}>
                    <Truck size={14} className="mx-auto mb-1" style={{ color: 'var(--text-tertiary)' }} />
                    <div className="text-sm font-bold" style={{ color: 'var(--text-primary)' }}>{vehicles.length}</div>
                    <div className="text-xs" style={{ color: 'var(--text-tertiary)', fontSize: '0.65rem' }}>Vehículos</div>
                  </div>
                  <div className="p-2.5 rounded-lg text-center" style={{ background: 'var(--surface-2)' }}>
                    <TrendingUp size={14} className="mx-auto mb-1" style={{ color: 'var(--text-tertiary)' }} />
                    <div className="text-sm font-bold" style={{ color: '#6366f1' }}>{rented}</div>
                    <div className="text-xs" style={{ color: 'var(--text-tertiary)', fontSize: '0.65rem' }}>Alquilados</div>
                  </div>
                  <div className="p-2.5 rounded-lg text-center" style={{ background: 'var(--surface-2)' }}>
                    <Users size={14} className="mx-auto mb-1" style={{ color: 'var(--text-tertiary)' }} />
                    <div className="text-sm font-bold" style={{ color: 'var(--text-primary)' }}>3</div>
                    <div className="text-xs" style={{ color: 'var(--text-tertiary)', fontSize: '0.65rem' }}>Personal</div>
                  </div>
                </div>

                <div className="space-y-2" style={{ borderTop: '1px solid var(--border-subtle)', paddingTop: 12 }}>
                  {location.phone && (
                    <div className="flex items-center gap-2">
                      <Phone size={13} style={{ color: 'var(--text-tertiary)' }} />
                      <span className="text-xs" style={{ color: 'var(--text-secondary)' }}>{location.phone}</span>
                    </div>
                  )}
                  {location.email && (
                    <div className="flex items-center gap-2">
                      <Mail size={13} style={{ color: 'var(--text-tertiary)' }} />
                      <span className="text-xs" style={{ color: 'var(--text-secondary)' }}>{location.email}</span>
                    </div>
                  )}
                  <div className="flex items-center gap-2">
                    <Clock size={13} style={{ color: 'var(--text-tertiary)' }} />
                    <span className="text-xs" style={{ color: 'var(--text-secondary)' }}>
                      08:00 - 20:00 (L-V) · 09:00 - 14:00 (S-D)
                    </span>
                  </div>
                </div>
              </div>

              <div className="px-5 py-3 flex gap-2" style={{ background: 'var(--surface-1)', borderTop: '1px solid var(--border-subtle)' }}>
                <button className="btn btn-sm btn-primary flex-1"><Settings size={13} />Gestionar</button>
                <button className="btn btn-sm btn-secondary"><MoreHorizontal size={13} /></button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
