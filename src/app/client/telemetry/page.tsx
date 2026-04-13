'use client';

import { useState, useEffect } from 'react';
import {
  Fuel, Droplets, Zap, Wind, Thermometer, Gauge, MapPin,
  Battery, Compass, Activity, ChevronRight, AlertTriangle
} from 'lucide-react';

interface TelemetryData {
  speed: number;
  engineRpm: number;
  fuelLevel: number;
  cleanWater: number;
  greyWater: number;
  batteryPrimary: number;
  batteryAux: number;
  temperatureInternal: number;
  temperatureExternal: number;
  gps: { lat: number; lng: number };
}

function GaugeCard({ icon: Icon, label, value, unit, percent, color, alert }: {
  icon: React.ElementType; label: string; value: string | number; unit: string; percent: number; color: string; alert?: boolean;
}) {
  return (
    <div
      className="p-4 rounded-xl"
      style={{
        background: alert ? `${color}08` : 'var(--surface-1)',
        border: `1px solid ${alert ? `${color}30` : 'var(--border-subtle)'}`,
      }}
    >
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <Icon size={16} style={{ color }} />
          <span className="text-xs font-medium" style={{ color: 'var(--text-secondary)' }}>{label}</span>
        </div>
        {alert && <AlertTriangle size={14} style={{ color }} />}
      </div>
      <div className="text-2xl font-bold mb-1" style={{ color }}>{value}<span className="text-sm font-normal ml-1">{unit}</span></div>
      <div className="w-full rounded-full overflow-hidden" style={{ height: 4, background: 'var(--surface-3)' }}>
        <div className="h-full rounded-full transition-all" style={{ width: `${percent}%`, background: color }} />
      </div>
    </div>
  );
}

export default function ClientTelemetryPage() {
  const [data, setData] = useState<TelemetryData | null>(null);

  useEffect(() => {
    const fetchTelemetry = async () => {
      try {
        const response = await fetch('/api/iot/telemetry');
        const json = await response.json();
        setData(json);
      } catch (e) {
        console.error('Failed to fetch telemetry', e);
      }
    };

    fetchTelemetry();
    const interval = setInterval(fetchTelemetry, 3000); // Poll every 3 seconds
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="space-y-5">
      <div className="animate-fade-in flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold" style={{ color: 'var(--text-primary)' }}>Telemetría en vivo</h1>
          <p className="text-sm flex items-center gap-2" style={{ color: 'var(--text-tertiary)' }}>
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
            VW Grand California · {data ? 'Conectado (OBDII)' : 'Conectando espere...'}
          </p>
        </div>
      </div>

      {/* Speed / Location */}
      <div
        className="p-5 rounded-2xl text-center animate-fade-in"
        style={{
          background: 'linear-gradient(135deg, rgba(245, 158, 11, 0.08), rgba(217, 119, 6, 0.04))',
          border: '1px solid rgba(245, 158, 11, 0.15)',
        }}
      >
        <div className="mb-2">
          <Gauge size={24} className="mx-auto" style={{ color: '#f59e0b' }} />
        </div>
        <div className="text-5xl font-bold" style={{ color: 'var(--text-primary)' }}>
          {data?.speed ?? '--'} <span className="text-lg font-normal" style={{ color: 'var(--text-tertiary)' }}>km/h</span>
        </div>
        <div className="flex items-center justify-center gap-1 mt-2">
          <Activity size={12} style={{ color: '#f59e0b' }} />
          <span className="text-sm" style={{ color: 'var(--text-secondary)' }}>
            RPM: {data?.engineRpm ?? '--'} 
          </span>
        </div>
        <div className="flex items-center justify-center gap-4 mt-3">
          <div className="text-center">
            <div className="text-sm font-bold" style={{ color: 'var(--text-primary)' }}>342 km</div>
            <div className="text-xs" style={{ color: 'var(--text-tertiary)' }}>Hoy</div>
          </div>
          <div style={{ width: 1, height: 20, background: 'var(--border-subtle)' }} />
          <div className="text-center">
            <div className="text-sm font-bold" style={{ color: 'var(--text-primary)' }}>1,250 km</div>
            <div className="text-xs" style={{ color: 'var(--text-tertiary)' }}>Total viaje</div>
          </div>
          <div style={{ width: 1, height: 20, background: 'var(--border-subtle)' }} />
          <div className="text-center">
            <div className="text-sm font-bold" style={{ color: 'var(--text-primary)' }}>4h 12m</div>
            <div className="text-xs" style={{ color: 'var(--text-tertiary)' }}>Conducción</div>
          </div>
        </div>
      </div>

      {/* Gauges Grid */}
      <div className="grid grid-cols-2 gap-3 stagger-children">
        <GaugeCard icon={Fuel} label="Combustible" value={data?.fuelLevel ?? '--'} unit="%" percent={data?.fuelLevel ?? 0} color="#10b981" />
        <GaugeCard icon={Droplets} label="Agua limpia" value={data?.cleanWater ?? '--'} unit="%" percent={data?.cleanWater ?? 0} color="#3b82f6" alert={(data?.cleanWater ?? 100) < 20} />
        <GaugeCard icon={Battery} label="Batería aux." value={data?.batteryAux ?? '--'} unit="%" percent={data?.batteryAux ?? 0} color="#f59e0b" />
        <GaugeCard icon={Wind} label="Carga principal" value={data?.batteryPrimary ?? '--'} unit="%" percent={data?.batteryPrimary ?? 0} color="#a855f7" />
        <GaugeCard icon={Thermometer} label="Temp. interior" value={data?.temperatureInternal ?? '--'} unit="°C" percent={75} color="#ec4899" />
        <GaugeCard icon={Droplets} label="Aguas grises" value={data?.greyWater ?? '--'} unit="%" percent={data?.greyWater ?? 0} color="#71717a" alert={(data?.greyWater ?? 0) > 80} />
      </div>

      {/* Map Placeholder */}
      <div
        className="rounded-xl flex items-center justify-center animate-fade-in"
        style={{
          height: 200,
          background: 'linear-gradient(135deg, var(--surface-2), var(--surface-3))',
          border: '1px solid var(--border-subtle)',
          animationDelay: '300ms',
        }}
      >
        <div className="text-center">
          <Compass size={32} style={{ color: 'var(--text-tertiary)', margin: '0 auto' }} />
          <p className="text-sm mt-2" style={{ color: 'var(--text-tertiary)' }}>Mapa en tiempo real</p>
          <p className="text-xs" style={{ color: 'var(--text-tertiary)' }}>AP-7 · {data ? `${data.gps.lat}°N, ${data.gps.lng}°E` : 'Buscando GPS...'}</p>
        </div>
      </div>
    </div>
  );
}
