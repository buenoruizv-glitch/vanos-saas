'use client';

import {
  Settings, Building, CreditCard, Users, Shield, Bell, Globe, Palette,
  ChevronRight, CheckCircle2, AlertTriangle, Zap
} from 'lucide-react';

const settingsSections = [
  {
    title: 'Organización',
    items: [
      { icon: Building, label: 'Datos de la empresa', desc: 'Nombre, CIF, dirección fiscal', badge: null },
      { icon: Palette, label: 'Branding', desc: 'Logo, colores, personalización del portal', badge: null },
      { icon: Globe, label: 'Idiomas y moneda', desc: 'Configuración regional de la plataforma', badge: null },
    ],
  },
  {
    title: 'Pagos y Facturación',
    items: [
      { icon: CreditCard, label: 'Stripe Connect', desc: 'Pasarela de pagos y cobro automático', badge: 'Preparado' },
      { icon: CreditCard, label: 'Facturación', desc: 'Plantillas de factura y datos fiscales', badge: null },
    ],
  },
  {
    title: 'Equipo',
    items: [
      { icon: Users, label: 'Usuarios y roles', desc: 'Gestión de acceso del equipo', badge: '5 usuarios' },
      { icon: Shield, label: 'Permisos', desc: 'Configuración granular de permisos por rol', badge: null },
    ],
  },
  {
    title: 'Notificaciones',
    items: [
      { icon: Bell, label: 'Alertas', desc: 'Configurar alertas de IoT, reservas y pagos', badge: null },
      { icon: Zap, label: 'Automatizaciones', desc: 'Workflows automáticos y triggers', badge: '3 activas' },
    ],
  },
];

export default function SettingsPage() {
  return (
    <div className="space-y-6" style={{ maxWidth: 800 }}>
      <div className="animate-fade-in">
        <h1 className="text-2xl font-bold" style={{ color: 'var(--text-primary)' }}>Configuración</h1>
        <p className="text-sm mt-1" style={{ color: 'var(--text-tertiary)' }}>
          Ajustes generales de la plataforma VanOS
        </p>
      </div>

      {/* Plan banner */}
      <div
        className="p-5 rounded-xl animate-fade-in flex items-center justify-between"
        style={{
          background: 'linear-gradient(135deg, rgba(99, 102, 241, 0.08), rgba(168, 85, 247, 0.06))',
          border: '1px solid rgba(99, 102, 241, 0.2)',
        }}
      >
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-sm font-bold" style={{ color: 'var(--text-primary)' }}>Plan Business</span>
            <div className="badge badge-info"><Zap size={9} />Activo</div>
          </div>
          <div className="text-xs" style={{ color: 'var(--text-tertiary)' }}>
            12/50 vehículos · 3 sedes · IoT, Revenue Mgmt, LegalTech incluidos
          </div>
        </div>
        
        <button 
          onClick={async (e) => {
             const btn = e.currentTarget;
             const originalText = btn.innerHTML;
             btn.innerHTML = 'Redirigiendo...';
             btn.disabled = true;
             try {
                const res = await fetch('/api/payments/checkout', {
                   method: 'POST',
                   body: JSON.stringify({ amount: 9900, description: 'Suscripción Premium VanOS' })
                });
                const data = await res.json();
                if (data.url) {
                  window.location.href = data.url;
                } else if (data.warning) {
                   alert(data.warning);
                } else {
                   alert(data.error || 'Error contactando pasarela de pagos');
                }
             } catch(err) {
                 alert('Error de conectividad de red');
             } finally {
                 btn.innerHTML = originalText;
                 btn.disabled = false;
             }
          }}
          className="btn btn-sm btn-primary"
        >
          Pagar Suscripción
        </button>
      </div>

      {settingsSections.map((section, si) => (
        <div key={section.title} className="animate-fade-in" style={{ animationDelay: `${si * 100}ms` }}>
          <h3 className="text-xs font-semibold uppercase mb-3" style={{ color: 'var(--text-tertiary)', letterSpacing: '0.08em' }}>
            {section.title}
          </h3>
          <div className="glass-card overflow-hidden">
            {section.items.map((item, i) => (
              <button
                key={item.label}
                className="w-full flex items-center gap-4 p-4 text-left transition-all"
                style={{
                  background: 'transparent',
                  border: 'none',
                  borderBottom: i < section.items.length - 1 ? '1px solid var(--border-subtle)' : 'none',
                  cursor: 'pointer',
                  transition: 'background var(--transition-fast)',
                }}
                onMouseEnter={(e) => (e.currentTarget.style.background = 'var(--surface-2)')}
                onMouseLeave={(e) => (e.currentTarget.style.background = 'transparent')}
              >
                <div
                  className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0"
                  style={{ background: 'var(--surface-3)' }}
                >
                  <item.icon size={16} style={{ color: 'var(--text-secondary)' }} />
                </div>
                <div className="flex-1">
                  <div className="text-sm font-medium" style={{ color: 'var(--text-primary)' }}>{item.label}</div>
                  <div className="text-xs" style={{ color: 'var(--text-tertiary)' }}>{item.desc}</div>
                </div>
                {item.badge && (
                  <span className="badge badge-neutral text-xs">{item.badge}</span>
                )}
                <ChevronRight size={16} style={{ color: 'var(--text-tertiary)' }} />
              </button>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
